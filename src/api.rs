pub use crate::delivery::{
    provider, relay_response, reset, rotate, send_hooks, send_receipts, sign_receipts,
};
use crate::{
    Result, delivery,
    host::*,
    lnbits::extension::{host as wit, utils_currencies as fiat, utils_lightning as lightning},
    model::*,
    zap,
};
use serde_json::{Value, json};

pub fn options(_: Value) -> Result {
    Ok(json!({"wallets":wallets(),"currencies":fiat::list_currencies().currencies}))
}
pub fn rate(v: Value) -> Result {
    let code = required(&v, "currency", 8)?;
    currency(code)?;
    Ok(json!({"rate":price(code)}))
}
pub fn links(v: Value) -> Result {
    let filters = if let Some(wallet) = v["wallet"].as_str()
        && v["allWallets"] != "true"
    {
        json!({"wallet":wallet})
    } else {
        json!({})
    };
    let rows: Vec<Value> = list("links", filters)?;
    let mut output = Vec::new();
    for row in rows {
        let link: Link = parsed(&row)?;
        output.push(link.project(false)?);
    }
    Ok(json!(output))
}
pub fn read_link(v: Value) -> Result {
    link(&v)?.project(false)
}
pub fn display(v: Value) -> Result {
    link(&v)?.project(true)
}
pub fn create_link(v: Value) -> Result {
    save(v, None)
}
pub fn update_link(v: Value) -> Result {
    let old = link(&v)?;
    save(v, Some(old))
}
pub fn delete_link(v: Value) -> Result {
    let l = link(&v)?;
    transaction(|tx| {
        if !l.username.is_empty() {
            remove("aliases", &l.username, Some(tx))?;
        }
        remove("links", &l.id, Some(tx))
    })?;
    Ok(json!({"success":true,"message":"Deleted Pay link"}))
}
pub fn address(mut v: Value) -> Result {
    let name = required(&v, "address_name", 210)?;
    let alias: Value = get("aliases", name)?;
    v["link_id"] = alias["link_id"].clone();
    pay_info(v)
}
pub fn short_link(v: Value) -> Result {
    pay_info(v)
}
pub fn pay_info(v: Value) -> Result {
    let mut l = link(&v)?;
    let (low, high) = l.bounds(price(&l.currency))?;
    let mut url = url::Url::parse(&format!("{}{API}/lnurl/cb/{}", l.origin, l.id))
        .map_err(|_| "Invalid callback.")?;
    if let Some(data) = webhook_data(&v)? {
        url.query_pairs_mut().append_pair("webhook_data", &data);
    }
    let mut out = json!({"tag":"payRequest","callback":url.as_str(),"metadata":l.metadata(),"minSendable":low,"maxSendable":high});
    if l.comment_chars > 0 {
        out["commentAllowed"] = json!(l.comment_chars);
    }
    if l.zaps {
        out["allowsNostr"] = json!(true);
        out["nostrPubkey"] = json!(delivery::public_key()?);
    }
    if l.served_meta == 0 {
        l.served_meta = 1;
        set("links", &l.row())?;
    }
    Ok(out)
}
pub fn pay_callback(v: Value) -> Result {
    let mut l = link(&v)?;
    let raw = required(&v, "amount", 20)?;
    if !raw.bytes().all(|b| b.is_ascii_digit()) {
        return Err("Invalid amount.");
    }
    let amount = raw.parse::<u64>().map_err(|_| "Invalid amount.")?;
    l.check_amount(amount, price(&l.currency))?;
    let comment = v["comment"].as_str().map(str::to_owned);
    if comment.as_deref().unwrap_or_default().chars().count() as u64 > l.comment_chars {
        return Err("Comment too long.");
    }
    let nostr = v["nostr"]
        .as_str()
        .filter(|s| !s.is_empty())
        .map(str::to_owned);
    let mut signer = String::new();
    let mut id = secret();
    if let Some(raw) = nostr.as_ref() {
        if !l.zaps {
            return Err("Zap is not enabled.");
        }
        signer = delivery::public_key()?;
        let zap = zap::Request::verify(raw, amount, &signer)?;
        zap.check_link(&l)?;
        id = zap::digest(&format!("{}:{}", l.id, zap.id));
        if exists_in("sessions", &id, None) {
            return Err("This zap was already requested.");
        }
    }
    let mut session = Session {
        id: id.clone(),
        link_id: l.id.clone(),
        wallet: l.wallet.clone(),
        amount,
        created_at: now(),
        state: "reserved".into(),
        comment,
        webhook_data: webhook_data(&v)?,
        hook: l.hook.clone(),
        description: nostr.clone().unwrap_or_else(|| l.metadata()),
        nostr,
        signer,
        payment_hash: String::new(),
        bolt11: String::new(),
        expires_at: 0,
    };
    set("sessions", &session.row())?;
    let mut extra = vec![
        ("link".to_string(), l.id.clone()),
        ("extra".into(), amount.to_string()),
    ];
    if let Some(identifier) = l.identifier() {
        extra.push(("lnaddress".into(), identifier));
    }
    let invoice = wit::create_invoice_public(&wit::InvoicePublicRequest {
        source_id: id,
        amount: (amount / 1000) as f64,
        currency: "sat".into(),
        memo: l.description.clone(),
        extra,
        description_hash: Some(zap::digest(&session.description)),
        unhashed_description: None,
    });
    let decoded = lightning::decode_invoice(&lightning::Bolt11Request {
        bolt11: invoice.payment_request.clone(),
    });
    if decoded.payment_hash.as_deref() != Some(&invoice.payment_hash)
        || decoded.amount_msat != Some(amount)
        || decoded.expires_at.is_none_or(|t| t <= now())
        || !zap::matches_description(&invoice.payment_request, &session.description)
    {
        return Err("Invoice amount, hash or metadata mismatch.");
    }
    session.bolt11 = invoice.payment_request;
    session.payment_hash = invoice.payment_hash;
    session.expires_at = decoded.expires_at.unwrap_or_default();
    session.state = "pending".into();
    l.served_pr = 1;
    transaction(|tx| {
        set_in("sessions", &session.row(), Some(tx))?;
        set_in("links", &l.row(), Some(tx))
    })?;
    Ok(l.success(session.bolt11))
}
pub fn record_payment(event: Value) -> Result {
    let id = required(&event["extra"], "source_id", 128)?;
    let row: Value = get("sessions", id)?;
    let mut session: Session = parsed(&row)?;
    session.verify(&event)?;
    Ok(json!({"processed":settle(&mut session)?}))
}
pub fn reconcile(_: Value) -> Result {
    let mut processed = 0;
    let time = now();
    for mut row in page("sessions", json!({"state":"pending"}), 15, 0)? {
        // A missing invoice or a full queue must not indefinitely block
        // later sessions. Move each check to the back before calling the host.
        row["checked_at"] = json!(time);
        set("sessions", &row)?;
        let mut session: Session = parsed(&row)?;
        if settle(&mut session)? {
            processed += 1;
        }
    }
    Ok(json!({"processed":processed}))
}

fn settle(s: &mut Session) -> Result<bool> {
    if !matches!(s.state.as_str(), "pending" | "expired") {
        return Ok(false);
    }
    let invoice = status(&s.payment_hash, &s.id);
    if invoice.amount_msat <= 0 || invoice.amount_msat as u64 != s.amount {
        return Err("Inconsistent invoice.");
    }
    if !invoice.paid || invoice.pending || invoice.failed {
        if invoice.failed || now() > s.expires_at.saturating_add(3600) {
            s.state = "expired".into();
            set("sessions", &s.row())?;
        }
        return Ok(false);
    }
    if s.nostr.is_some() || !s.hook.url.is_empty() {
        // Append and mark are in different owner partitions. The shared consumer
        // deduplicates on payment hash in the same transaction as its outbox.
        delivery::enqueue("payment", json!(s))?;
    }
    s.state = "paid".into();
    s.hook = Hook::default();
    set("sessions", &s.row())?;
    Ok(true)
}
fn save(mut v: Value, old: Option<Link>) -> Result {
    if let Some(previous) = &old {
        if v["wallet"].is_null() {
            v["wallet"] = json!(previous.wallet);
        }
        if v["base_url"].is_null() {
            v["base_url"] = json!(previous.origin);
        }
    }
    let id = old.as_ref().map_or_else(secret, |l| l.id.clone());
    let l = Link::parse(&v, old.as_ref(), id, now())?;
    if !wallets().iter().any(|w| w["value"] == l.wallet) {
        return Err("Choose an owned receiving wallet.");
    }
    currency(&l.currency)?;
    l.bounds(price(&l.currency))?;
    if l.zaps || !l.hook.url.is_empty() {
        delivery::public_key()?;
    }
    let previous = old.as_ref().map_or("", |o| o.username.as_str());
    if !l.username.is_empty() && l.username != previous && public("aliases", &l.username)?.is_some()
    {
        return Err("Username already taken.");
    }
    ensure_job()?;
    transaction(|tx| {
        if l.username != previous {
            if !previous.is_empty() {
                remove("aliases", previous, Some(tx))?;
            }
            if !l.username.is_empty() {
                set_in(
                    "aliases",
                    &json!({"id":l.username,"link_id":l.id}),
                    Some(tx),
                )?;
            }
        }
        set_in("links", &l.row(), Some(tx))
    })?;
    l.project(false)
}
fn currency(code: &str) -> Result<()> {
    if !code.is_empty() && !fiat::list_currencies().currencies.iter().any(|c| c == code) {
        return Err("Unsupported currency.");
    }
    Ok(())
}
fn price(code: &str) -> f64 {
    if code.is_empty() {
        1.0
    } else {
        fiat::rate(&fiat::Code {
            currency: code.into(),
        })
        .rate
    }
}
fn link(v: &Value) -> Result<Link> {
    parsed(&get("links", required(v, "link_id", 128)?)?)
}
fn webhook_data(v: &Value) -> Result<Option<String>> {
    let data = text(v, "webhookData", 1024)?;
    Ok((!data.is_empty()).then_some(data))
}
