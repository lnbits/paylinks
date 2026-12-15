use crate::Result;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::BTreeMap;
use url::{Host, Url};

pub const API: &str = "/api/v1/ext/paylinks";
pub const MAX_SAT: u64 = 2_100_000_000_000_000;
pub type Headers = BTreeMap<String, String>;

#[derive(Debug, Clone, Default, Deserialize, Serialize)]
#[serde(default)]
pub struct Hook {
    pub url: String,
    pub headers: Headers,
    pub body: Value,
}
#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Link {
    pub id: String,
    pub wallet: String,
    pub description: String,
    pub username: String,
    pub domain: String,
    pub origin: String,
    pub min: u64,
    pub max: u64,
    pub multiplier: u64,
    pub currency: String,
    pub comment_chars: u64,
    pub disposable: bool,
    pub zaps: bool,
    pub success_text: String,
    pub success_url: String,
    pub hook: Hook,
    pub created_at: u64,
    pub updated_at: u64,
    pub served_meta: u32,
    pub served_pr: u32,
}
#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Session {
    pub id: String,
    pub link_id: String,
    pub wallet: String,
    pub amount: u64,
    pub created_at: u64,
    pub state: String,
    pub comment: Option<String>,
    pub webhook_data: Option<String>,
    pub hook: Hook,
    pub nostr: Option<String>,
    pub signer: String,
    pub description: String,
    pub payment_hash: String,
    pub bolt11: String,
    pub expires_at: u64,
}

impl Link {
    pub fn parse(v: &Value, old: Option<&Self>, id: String, now: u64) -> Result<Self> {
        let description = required(v, "description", 512)?.to_owned();
        let wallet = required(v, "wallet", 128)?.to_owned();
        let origin = required(v, "base_url", 255)?
            .trim_end_matches('/')
            .to_owned();
        let domain = text(v, "domain", 253)?;
        validate_origin(&origin)?;
        if !domain.is_empty() {
            if domain.contains(['/', ':', '?', '#', '@']) || domain != domain.to_ascii_lowercase() {
                return Err("Invalid domain.");
            }
            validate_url(&format!("https://{domain}"), "https")?;
        }
        let username = text(v, "username", 210)?;
        if matches!(username.as_str(), "." | "..")
            || !username
                .bytes()
                .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b"-_.".contains(&b))
        {
            return Err("Invalid username.");
        }
        let currency = text(v, "currency", 8)?.to_ascii_uppercase();
        let multiplier = if currency.is_empty() {
            1
        } else {
            integer(v, "fiat_base_multiplier", 100)?
        };
        if multiplier == 0 || multiplier > 1_000_000 {
            return Err("Invalid fiat multiplier.");
        }
        let min = units(&v["min"], multiplier)?;
        let max = units(&v["max"], multiplier)?;
        if min > max {
            return Err("Min is greater than max.");
        }
        let comment_chars = integer(v, "comment_chars", 0)?;
        if comment_chars > 799 {
            return Err("Comment limit is 799 characters.");
        }
        let success_text = text(v, "success_text", 576)?;
        let success_url = text(v, "success_url", 2048)?;
        if !success_url.is_empty() {
            validate_url(&success_url, "https")?;
        }
        if success_text.chars().count() > 144
            || (success_text.is_empty()
                && !success_url.is_empty()
                && success_url.chars().count() + 8 > 144)
        {
            return Err("A success description must fit 144 characters.");
        }
        let hook = Hook::parse(v, old.map(|l| &l.hook))?;
        let link = Self {
            id,
            wallet,
            description,
            username,
            domain,
            origin,
            min,
            max,
            multiplier,
            currency,
            comment_chars,
            disposable: flag(v, "disposable", true)?,
            zaps: flag(v, "zaps", false)?,
            success_text,
            success_url,
            hook,
            created_at: old.map_or(now, |l| l.created_at),
            updated_at: now,
            served_meta: old.map_or(0, |l| l.served_meta),
            served_pr: old.map_or(0, |l| l.served_pr),
        };
        link.lnurl()?;
        Ok(link)
    }
    pub fn external_origin(&self) -> String {
        if self.domain.is_empty() {
            self.origin.clone()
        } else {
            format!("https://{}", self.domain)
        }
    }
    pub fn url(&self) -> String {
        format!("{}{API}/lnurl/{}", self.external_origin(), self.id)
    }
    pub fn lnurl(&self) -> Result<String> {
        bech32::encode::<bech32::Bech32>(
            bech32::Hrp::parse("lnurl").map_err(|_| "Invalid HRP.")?,
            self.url().as_bytes(),
        )
        .map_err(|_| "LNURL too long.")
    }
    pub fn identifier(&self) -> Option<String> {
        (!self.username.is_empty()).then(|| {
            format!(
                "{}@{}",
                self.username,
                if self.domain.is_empty() {
                    self.origin.split_once("://").map_or("", |(_, h)| h)
                } else {
                    &self.domain
                }
            )
        })
    }
    pub fn metadata(&self) -> String {
        match self.identifier() {
            None => json!([["text/plain", self.description]]),
            Some(name) => json!([
                ["text/plain", format!("Payment to {}", self.username)],
                ["text/identifier", name]
            ]),
        }
        .to_string()
    }
    pub fn bounds(&self, rate: f64) -> Result<(u64, u64)> {
        if !rate.is_finite() || rate <= 0.0 {
            return Err("Invalid exchange rate.");
        }
        let convert = |units: u64| -> Result<u64> {
            let sats = (units as f64 / self.multiplier as f64 * rate).round_ties_even();
            if !(1.0..=MAX_SAT as f64).contains(&sats) {
                return Err("Converted amount outside usable range.");
            }
            Ok(sats as u64 * 1000)
        };
        Ok((convert(self.min)?, convert(self.max)?))
    }
    pub fn check_amount(&self, amount: u64, rate: f64) -> Result<()> {
        if amount == 0 || !amount.is_multiple_of(1000) || amount > MAX_SAT * 1000 {
            return Err("Use whole satoshis.");
        }
        let (mut low, mut high) = self.bounds(rate)?;
        if !self.currency.is_empty() {
            low = low.min((self.min as f64 / self.multiplier as f64 * rate * 995.0).ceil() as u64);
            high =
                high.max((self.max as f64 / self.multiplier as f64 * rate * 1010.0).floor() as u64);
        }
        if !(low..=high).contains(&amount) {
            return Err("Amount outside the allowed range.");
        }
        Ok(())
    }
    pub fn success(&self, invoice: String) -> Value {
        let mut response = json!({"pr":invoice,"routes":[],"disposable":self.disposable});
        if !self.success_url.is_empty() {
            let description = if self.success_text.is_empty() {
                format!("Link to {}", self.success_url)
            } else {
                self.success_text.clone()
            };
            response["successAction"] =
                json!({"tag":"url","url":self.success_url,"description":description});
        } else if !self.success_text.is_empty() {
            response["successAction"] = json!({"tag":"message","message":self.success_text});
        }
        response
    }
    pub fn project(&self, public: bool) -> Result {
        let mut data = json!({"id":self.id,"description":self.description,"username":optional(&self.username),
            "min":self.min,"max":self.max,"domain":optional(&self.domain),"currency":optional(&self.currency),
            "fiat_base_multiplier":self.multiplier,"lnurl":self.lnurl()?,"url":self.url()});
        if !public {
            data.as_object_mut().ok_or("Invalid link.")?.extend(json!({"wallet":self.wallet,"base_url":self.origin,"comment_chars":self.comment_chars,
                "disposable":self.disposable,"zaps":self.zaps,"success_text":self.success_text,"success_url":self.success_url,
                "webhook_configured":!self.hook.url.is_empty(),"served_meta":self.served_meta,"served_pr":self.served_pr,
                "created_at":self.created_at,"updated_at":self.updated_at}).as_object().cloned().unwrap_or_default());
        }
        Ok(data)
    }
    pub fn row(&self) -> Value {
        json!({"id":self.id,"wallet":self.wallet,"data":json!(self).to_string(),"served_meta":self.served_meta,
        "served_pr":self.served_pr,"created_at":self.created_at,"updated_at":self.updated_at})
    }
}
impl Session {
    pub fn row(&self) -> Value {
        json!({"id":self.id,"wallet":self.wallet,"link_id":self.link_id,"data":json!(self).to_string(),
        "state":self.state,"created_at":self.created_at,"checked_at":self.created_at})
    }
    pub fn verify(&self, event: &Value) -> Result<()> {
        if self.payment_hash.is_empty()
            || event["extension"] != "paylinks"
            || event["extra"]["source_id"] != self.id
            || event["walletId"] != self.wallet
            || event["paymentHash"] != self.payment_hash
            || event["amount"] != self.amount
            || event["status"] != "success"
            || event["pending"] != false
            || event["bolt11"] != self.bolt11
            || self.amount == 0
        {
            return Err("Settlement mismatch.");
        }
        Ok(())
    }
}
impl Hook {
    pub fn parse(v: &Value, old: Option<&Hook>) -> Result<Self> {
        if v.get("webhook_url").is_none() {
            return Ok(old.cloned().unwrap_or_default());
        }
        let url = text(v, "webhook_url", 2048)?;
        if url.is_empty() {
            return Ok(Self::default());
        }
        validate_url(&url, "https")?;
        let raw = text(v, "webhook_headers", 4096)?;
        let headers: Headers = if raw.is_empty() {
            Headers::new()
        } else {
            serde_json::from_str(&raw).map_err(|_| "Invalid webhook headers.")?
        };
        for (k, v) in &headers {
            if k.is_empty()
                || k.len() > 100
                || !k.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
                || v.chars().any(char::is_control)
                || matches!(
                    k.to_ascii_lowercase().as_str(),
                    "cookie"
                        | "connection"
                        | "host"
                        | "proxy-authorization"
                        | "content-length"
                        | "transfer-encoding"
                        | "idempotency-key"
                        | "content-type"
                )
            {
                return Err("Invalid webhook header.");
            }
        }
        let text = text(v, "webhook_body", 4096)?;
        let body = if text.is_empty() {
            json!("")
        } else {
            serde_json::from_str(&text).map_err(|_| "Invalid webhook JSON.")?
        };
        Ok(Self { url, headers, body })
    }
}
pub fn validate_url(raw: &str, scheme: &str) -> Result<Url> {
    let url = Url::parse(raw).map_err(|_| "Invalid URL.")?;
    if raw.chars().any(|c| c.is_control() || c.is_whitespace())
        || raw.contains('\\')
        || !raw.starts_with(&format!("{scheme}://"))
        || url.scheme() != scheme
        || !url.username().is_empty()
        || url.password().is_some()
        || url.fragment().is_some()
        || url.port() == Some(0)
    {
        return Err("Invalid URL.");
    }
    let Some(Host::Domain(host)) = url.host() else {
        return Err("Use a public hostname.");
    };
    if !host.contains('.')
        || host.ends_with(".local")
        || host.ends_with(".localhost")
        || host.split('.').any(|p| {
            p.is_empty()
                || p.len() > 63
                || p.starts_with('-')
                || p.ends_with('-')
                || !p.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
        })
    {
        return Err("Invalid hostname.");
    }
    Ok(url)
}
pub fn required<'a>(v: &'a Value, k: &str, max: usize) -> Result<&'a str> {
    v[k].as_str()
        .filter(|s| !s.trim().is_empty() && s.len() <= max && !s.contains('\0'))
        .ok_or("Invalid or missing value.")
}
pub fn text(v: &Value, k: &str, max: usize) -> Result<String> {
    if v[k].is_null() || v[k] == "" {
        return Ok(String::new());
    }
    Ok(required(v, k, max)?.to_owned())
}
pub fn parsed<T: serde::de::DeserializeOwned>(row: &Value) -> Result<T> {
    serde_json::from_str(row["data"].as_str().unwrap_or_default())
        .map_err(|_| "Invalid stored record.")
}
fn validate_origin(origin: &str) -> Result<()> {
    let url = Url::parse(origin).map_err(|_| "Invalid origin.")?;
    let host = url.host_str().unwrap_or("");
    if url.scheme() == "http"
        && (host == "127.0.0.1" || host == "localhost" || host.ends_with(".onion"))
    {
        if !url.username().is_empty() || url.password().is_some() {
            return Err("Invalid origin.");
        }
    } else {
        validate_url(origin, "https")?;
    }
    if origin != url.origin().ascii_serialization() {
        return Err("Use the LNbits origin.");
    }
    Ok(())
}
fn optional(s: &str) -> Option<&str> {
    (!s.is_empty()).then_some(s)
}
fn flag(v: &Value, k: &str, default: bool) -> Result<bool> {
    if v[k].is_null() {
        Ok(default)
    } else {
        v[k].as_bool().ok_or("Invalid flag.")
    }
}
fn integer(v: &Value, k: &str, default: u64) -> Result<u64> {
    if v[k].is_null() {
        Ok(default)
    } else {
        v[k].as_u64().ok_or("Expected a whole number.")
    }
}
fn units(n: &Value, m: u64) -> Result<u64> {
    let raw = n
        .as_f64()
        .filter(|n| *n >= 0.01)
        .ok_or("Amount must be positive.")?;
    let scaled = raw * m as f64;
    let value = scaled.round();
    if !(1.0..=MAX_SAT as f64).contains(&value) || (scaled - value).abs() > 1e-7 {
        return Err("Invalid amount precision.");
    }
    Ok(value as u64)
}
