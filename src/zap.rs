use crate::{
    Result,
    lnbits::extension::nostr,
    model::{API, Link, Session, validate_url},
};
use serde::Deserialize;
use serde_json::{Value, json};
use sha2::{Digest, Sha256};
use std::collections::HashSet;

#[derive(Deserialize)]
pub struct Request {
    pub id: String,
    pub pubkey: String,
    pub sig: String,
    pub kind: u32,
    pub content: String,
    pub created_at: u64,
    pub tags: Vec<Vec<String>>,
}

impl Request {
    pub fn parse(raw: &str, amount: u64, provider: &str) -> Result<Self> {
        if raw.len() > 16384 {
            return Err("Zap request too long.");
        }
        let event: Self = serde_json::from_str(raw).map_err(|_| "Invalid zap request.")?;
        if event.kind != 9734
            || event.tags.is_empty()
            || event.tags.len() > 128
            || event.created_at > i64::MAX as u64
            || event.content.contains('\0')
            || !hex(&event.pubkey, 64)
            || !hex(&event.id, 64)
            || !hex(&event.sig, 128)
        {
            return Err("Invalid zap event.");
        }
        let mut names = HashSet::new();
        for tag in &event.tags {
            if tag.len() < 2 || tag.iter().any(|v| v.len() > 2048 || v.contains('\0')) {
                return Err("Invalid zap tag.");
            }
            let name = tag[0].as_str();
            let value = &tag[1];
            if matches!(name, "p" | "P" | "e" | "a" | "amount" | "relays" | "lnurl")
                && !names.insert(name)
            {
                return Err("Repeated zap tag.");
            }
            match name {
                "p" | "e" if !hex(value, 64) => return Err("Invalid zap target."),
                "P" if value != provider => return Err("Wrong zap provider."),
                "amount" if value != &amount.to_string() => return Err("Wrong zap amount."),
                "a" => {
                    let parts: Vec<_> = value.splitn(3, ':').collect();
                    if parts.len() != 3 || parts[0].parse::<u16>().is_err() || !hex(parts[1], 64) {
                        return Err("Invalid zap coordinate.");
                    }
                }
                "relays" => {
                    if tag.len() > 51 {
                        return Err("Too many relays.");
                    }
                    for relay in &tag[1..] {
                        validate_url(relay, "wss")?;
                    }
                }
                _ => {}
            }
        }
        if !names.contains("p") || !names.contains("relays") {
            return Err("Missing recipient or relay.");
        }
        Ok(event)
    }
    pub fn verify(raw: &str, amount: u64, provider: &str) -> Result<Self> {
        let event = Self::parse(raw, amount, provider)?;
        if !nostr::verify_event(&nostr::Event {
            event_json: raw.into(),
        })
        .valid
        {
            return Err("Invalid zap signature.");
        }
        Ok(event)
    }
    pub fn check_link(&self, link: &Link) -> Result<()> {
        let Some(tag) = self.tags.iter().find(|t| t[0] == "lnurl") else {
            return Ok(());
        };
        let (prefix, bytes) = bech32::decode(&tag[1]).map_err(|_| "Invalid zap LNURL.")?;
        let url = std::str::from_utf8(&bytes).map_err(|_| "Invalid zap LNURL.")?;
        if prefix.as_str().eq_ignore_ascii_case("lnurl")
            && [link.external_origin(), link.origin.clone()]
                .iter()
                .any(|origin| {
                    url == format!("{origin}{API}/lnurl/{}", link.id)
                        || url == format!("{origin}{API}/{}", link.id)
                        || !link.username.is_empty()
                            && url == format!("{origin}/.well-known/lnurlp/{}", link.username)
                })
        {
            Ok(())
        } else {
            Err("Wrong zap LNURL.")
        }
    }
    pub fn receipt(&self, bolt11: &str, raw: &str, time: u64) -> Value {
        let mut tags: Vec<_> = self
            .tags
            .iter()
            .filter(|t| matches!(t[0].as_str(), "p" | "e" | "a"))
            .map(|t| json!([t[0], t[1]]))
            .collect();
        tags.extend([
            json!(["P", self.pubkey]),
            json!(["bolt11", bolt11]),
            json!(["description", raw]),
        ]);
        json!({"kind":9735,"tags":tags,"created_at":time,"content":""})
    }
    pub fn relays(&self) -> Vec<String> {
        let mut urls: Vec<_> = self
            .tags
            .iter()
            .filter(|t| t[0] == "relays")
            .flat_map(|t| t[1..].iter().cloned())
            .collect();
        urls.sort();
        urls.dedup();
        urls
    }
}
pub fn sign(session: &Session, time: u64, secret: &str) -> Result<(String, Vec<String>)> {
    let raw = session.nostr.as_deref().ok_or("Missing zap.")?;
    if raw != session.description || !matches_description(&session.bolt11, raw) {
        return Err("Invalid zap commitment.");
    }
    let zap = Request::verify(raw, session.amount, &session.signer)?;
    let unsigned = zap.receipt(&session.bolt11, raw, time);
    let signed = nostr::sign_event(&nostr::SignedInput {
        event_json: unsigned.to_string(),
        private_key: secret.into(),
    });
    if !nostr::verify_event(&signed).valid {
        return Err("Invalid signed receipt.");
    }
    let event: Value = serde_json::from_str(&signed.event_json).map_err(|_| "Invalid receipt.")?;
    if event["pubkey"] != session.signer || event["tags"] != unsigned["tags"] {
        return Err("Invalid zap signer.");
    }
    Ok((json!(["EVENT", event]).to_string(), zap.relays()))
}
pub fn digest(text: &str) -> String {
    format!("{:x}", Sha256::digest(text.as_bytes()))
}
pub fn hex(s: &str, n: usize) -> bool {
    s.len() == n
        && s.bytes()
            .all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase())
}

// Core validates the BOLT11 signature, amount and hash. Decode the h field
// separately because the WIT invoice result does not expose it.
pub fn matches_description(invoice: &str, expected: &str) -> bool {
    let Some((_, data)) = invoice.rsplit_once('1') else {
        return false;
    };
    if data.len() < 117 {
        return false;
    }
    let Some(words) = data
        .bytes()
        .map(|b| {
            b"qpzry9x8gf2tvdw0s3jn54khce6mua7l"
                .iter()
                .position(|&x| x == b.to_ascii_lowercase())
                .map(|i| i as u8)
        })
        .collect::<Option<Vec<_>>>()
    else {
        return false;
    };
    let mut fields = &words[7..words.len() - 110];
    let mut found = false;
    while !fields.is_empty() {
        if fields.len() < 3 {
            return false;
        }
        let size = fields[1] as usize * 32 + fields[2] as usize;
        if fields.len() < size + 3 {
            return false;
        }
        if fields[0] == 23 {
            if found || size != 52 {
                return false;
            }
            let mut hash = Vec::new();
            let mut bits = 0_u8;
            let mut acc = 0_u16;
            for word in &fields[3..size + 3] {
                acc = (acc << 5) | *word as u16;
                bits += 5;
                if bits >= 8 {
                    bits -= 8;
                    hash.push((acc >> bits) as u8);
                }
            }
            if acc & 15 != 0 || hash.as_slice() != Sha256::digest(expected.as_bytes()).as_slice() {
                return false;
            }
            found = true
        }
        fields = &fields[size + 3..];
    }
    found
}
