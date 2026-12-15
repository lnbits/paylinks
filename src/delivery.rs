use crate::{
    Result,
    host::*,
    lnbits::extension::{host as wit, nostr, scheduler},
    model::*,
    zap,
};
use serde_json::{Value, json};

const SERVICE: &str = "provider";

pub fn provider(_: Value) -> Result {
    let profile = identity()?;
    Ok(json!({"nostr_public_key":profile["public_key"]}))
}
pub fn rotate(v: Value) -> Result {
    authorize()?;
    let private = required(&v, "nostr_private_key", 128)?;
    if !zap::hex(private, 64) && !private.starts_with("nsec1") {
        return Err("Invalid signing key.");
    }
    let public = nostr::get_public_key(&nostr::Secret {
        private_key: private.into(),
    })
    .public_key;
    enqueue("rotate", json!({"private_key":private,"public_key":public}))?;
    Ok(json!({"queued":true,"nostr_public_key":public}))
}
pub fn reset(_: Value) -> Result {
    authorize()?;
    let pair = nostr::generate_keypair();
    enqueue(
        "rotate",
        json!({"private_key":pair.private_key,"public_key":pair.public_key}),
    )?;
    Ok(json!({"queued":true,"nostr_public_key":pair.public_key}))
}
pub fn public_key() -> Result<String> {
    let row = public("provider", SERVICE)?.ok_or("Initialize the provider first.")?;
    Ok(required(&row, "public_key", 64)?.to_owned())
}
pub fn enqueue(operation: &str, payload: Value) -> Result<()> {
    let data = json!({"operation":operation,"payload":payload.to_string(),"state":"ready","created_at":now()});
    wit::storage_append_public(&wit::AppendRequest {
        table: "inbox".into(),
        source_id: SERVICE.into(),
        data_json: data.to_string(),
    });
    Ok(())
}
pub fn sign_receipts(_: Value) -> Result {
    let mut profile = identity()?;
    let mut processed = 0;
    for job in page("inbox", json!({"state":"ready"}), 4, 0)? {
        let id = required(&job, "id", 128)?;
        let payload = required(&job, "payload", 200000)?;
        if job["operation"] == "rotate" {
            let mut updated: Value =
                serde_json::from_str(payload).map_err(|_| "Invalid key update.")?;
            updated["id"] = json!(SERVICE);
            transaction(|tx| {
                set_in("provider", &updated, Some(tx))?;
                remove("inbox", id, Some(tx))
            })?;
            profile = updated;
            continue;
        }
        let session: Session = serde_json::from_str(payload).map_err(|_| "Invalid session.")?;
        let time = job["created_at"].as_u64().ok_or("Missing receipt time.")?;
        let result = if session.nostr.is_some() && profile["public_key"] == session.signer {
            zap::sign(&session, time, required(&profile, "private_key", 128)?).ok()
        } else {
            None
        };
        let (receipt, relays) = result.unwrap_or_default();
        let state = if session.nostr.is_some() && receipt.is_empty() {
            "unsigned"
        } else {
            "queued"
        };
        transaction(|tx| {
            if !exists_in("processed", &session.payment_hash, Some(tx)) {
                let already = json!({"id":session.payment_hash});
                set_in("processed", &already, Some(tx))?;
                if !session.hook.url.is_empty() {
                    let body = webhook(&session, &receipt);
                    let data =
                        json!({"url":session.hook.url,"headers":session.hook.headers,"body":body});
                    queue(tx, "hook", data, time)?;
                }
                for url in &relays {
                    queue(tx, "relay", json!({"url":url,"message":receipt}), time)?;
                }
            }
            if state == "unsigned" {
                let mut held = job.clone();
                held["state"] = json!("unsigned");
                set_in("inbox", &held, Some(tx))
            } else {
                remove("inbox", id, Some(tx))
            }
        })?;
        processed += 1;
        if relays.len() > 10 {
            break;
        }
    }
    Ok(json!({"processed":processed}))
}
pub fn webhook(session: &Session, receipt: &str) -> Value {
    json!({"payment_hash":session.payment_hash,"payment_request":session.bolt11,"amount":session.amount,
        "comment":session.comment,"webhook_data":session.webhook_data,"lnurlp":session.link_id,
        "body":session.hook.body,"zap_receipt":receipt})
}
pub fn send_hooks(_: Value) -> Result {
    let mut count = 0;
    for mut job in pending("hook")? {
        let data = reserve(&mut job)?;
        let mut headers: Headers =
            serde_json::from_value(data["headers"].clone()).map_err(|_| "Invalid headers.")?;
        headers.insert("Content-Type".into(), "application/json".into());
        headers.insert(
            "Idempotency-Key".into(),
            required(&job, "id", 128)?.to_owned(),
        );
        let res = wit::http_request(&wit::HttpRequestOptions {
            url: required(&data, "url", 2048)?.into(),
            method: "POST".into(),
            headers: headers.into_iter().collect(),
            body: Some(data["body"].to_string()),
        });
        job["state"] = json!(format!("http-{}", res.status_code));
        job["payload"] = json!("");
        set("deliveries", &job)?;
        count += 1
    }
    Ok(json!({"requests":count}))
}
pub fn send_receipts(_: Value) -> Result {
    // Release expired sockets. The stored reservation survives a host trap.
    for mut job in page("deliveries", json!({"state":"awaiting"}), 4, 0)? {
        if job["created_at"].as_u64().unwrap_or_default() + 60 <= now() {
            job["state"] = json!("timeout");
            set("deliveries", &job)?;
            wit::websocket_close(&wit::Connection {
                connection_id: required(&job, "connection", 128)?.into(),
            });
        }
    }
    let mut count = 0;
    for mut job in pending("relay")? {
        let data = reserve(&mut job)?;
        let url = required(&data, "url", 2048)?;
        validate_url(url, "wss")?;
        let conn = wit::websocket_open(&wit::OpenRequest {
            url: url.into(),
            name: None,
        });
        job["connection"] = json!(conn.connection_id);
        job["state"] = json!("awaiting");
        job["created_at"] = json!(now());
        set("deliveries", &job)?;
        wit::websocket_send(&wit::Frame {
            connection_id: conn.connection_id,
            text: required(&data, "message", 65000)?.into(),
        });
        count += 1
    }
    Ok(json!({"requests":count}))
}
pub fn relay_response(event: Value) -> Result {
    let id = required(&event, "connectionId", 128)?;
    let Some(mut job) = page(
        "deliveries",
        json!({"connection":id,"state":"awaiting"}),
        1,
        0,
    )?
    .pop() else {
        return Ok(json!({}));
    };
    let closed = event["type"] == "closed";
    let state = if closed {
        "closed"
    } else {
        let ack: Value =
            serde_json::from_str(event["text"].as_str().unwrap_or_default()).unwrap_or_default();
        let data: Value = serde_json::from_str(required(&job, "payload", 100000)?)
            .map_err(|_| "Missing delivery.")?;
        let sent: Value = serde_json::from_str(required(&data, "message", 65000)?)
            .map_err(|_| "Missing receipt.")?;
        if ack[0] != "OK" || ack[1] != sent[1]["id"] {
            return Ok(json!({}));
        }
        if ack[2] == true {
            "accepted"
        } else {
            "rejected"
        }
    };
    job["state"] = json!(state);
    job["payload"] = json!("");
    set("deliveries", &job)?;
    if !closed {
        wit::websocket_close(&wit::Connection {
            connection_id: id.into(),
        });
    }
    Ok(json!({"state":state}))
}

fn authorize() -> Result<()> {
    // auth:admin routes include delegated merchants. A user-scoped request to
    // manage the extension schedule separately requires an actual server admin.
    let response = scheduler::list_schedules(&scheduler::ListRequest {
        scope: "extension".into(),
        limit: 100,
        offset: 0,
    });
    let jobs: Vec<Value> =
        serde_json::from_str(&response.schedules_json).map_err(|_| "Missing signing scheduler.")?;
    if !jobs
        .iter()
        .any(|j| j["handler"] == "sign-receipts" && j["enabled"] == true)
    {
        return Err("Enable the signing schedule first.");
    }
    Ok(())
}
fn identity() -> Result {
    if !exists_in("provider", SERVICE, None) {
        let key = nostr::generate_keypair();
        set(
            "provider",
            &json!({"id":SERVICE,"public_key":key.public_key,"private_key":key.private_key}),
        )?;
    }
    get("provider", SERVICE)
}
fn queue(tx: &str, kind: &str, data: Value, time: u64) -> Result<()> {
    set_in(
        "deliveries",
        &json!({"id":secret(),"kind":kind,"payload":data.to_string(),"state":"ready","created_at":time,"connection":""}),
        Some(tx),
    )
}
fn pending(kind: &str) -> Result<Vec<Value>> {
    page("deliveries", json!({"kind":kind,"state":"ready"}), 3, 0)
}
fn reserve(job: &mut Value) -> Result {
    let data =
        serde_json::from_str(required(job, "payload", 200000)?).map_err(|_| "Invalid job.")?;
    job["state"] = json!("uncertain");
    set("deliveries", job)?;
    Ok(data)
}
