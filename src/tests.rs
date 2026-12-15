use crate::{model::*, zap};
use serde_json::{Value, json};
fn data() -> Value {
    json!({"base_url":"https://pay.example","description":"Coffee","wallet":"w","min":10,"max":100})
}
fn parse(v: Value) -> crate::Result<Link> {
    Link::parse(&v, None, "link".into(), 1)
}
#[test]
fn whole_sats() {
    let l = parse(data()).unwrap();
    assert_eq!(l.bounds(1.0).unwrap(), (10_000, 100_000));
    for n in [0, 9999, 10001, 100001, 101000, u64::MAX] {
        assert!(l.check_amount(n, 1.0).is_err());
    }
    for n in [10000, 100000] {
        l.check_amount(n, 1.).unwrap();
    }
    let mut d = data();
    d["min"] = json!(1.5);
    assert!(parse(d).is_err())
}
#[test]
fn fiat() {
    let mut d = data();
    d["currency"] = json!("USD");
    d["min"] = json!(0.29);
    d["max"] = json!(1.25);
    let l = parse(d.clone()).unwrap();
    assert_eq!(l.min, 29);
    assert_eq!(l.max, 125);
    assert_eq!(l.bounds(1000.).unwrap(), (290000, 1250000));
    for n in [289000, 290000, 1250000, 1262000] {
        l.check_amount(n, 1000.).unwrap()
    }
    for n in [288000, 1263000, 289001] {
        assert!(l.check_amount(n, 1000.).is_err())
    }
    assert!(l.bounds(0.).is_err());
    assert!(l.bounds(f64::INFINITY).is_err());
    d["min"] = json!(0.291);
    assert!(parse(d).is_err())
}
#[test]
fn urls_and_projection() {
    for url in [
        "http://hooks.example",
        "https://127.0.0.1",
        "https://[::1]",
        "https://localhost",
        "https://name:pass@test.example",
        "https://test.example#x",
        "https://a.example\\@b.example",
    ] {
        assert!(validate_url(url, "https").is_err());
    }
    let mut d = data();
    d["webhook_url"] = json!("https://hooks.example/private");
    d["webhook_headers"] = json!("{\"Authorization\":\"private\"}");
    let l = parse(d.clone()).unwrap();
    for public in [false, true] {
        let view = l.project(public).unwrap();
        assert!(!view.to_string().contains("private"));
        if public {
            assert!(view["wallet"].is_null())
        }
    }
    d["webhook_headers"] = json!("{\"Host\":\"example.com\"}");
    assert!(parse(d).is_err())
}
#[test]
fn metadata_and_success_actions() {
    let mut d = data();
    d["username"] = json!("test");
    d["domain"] = json!("address.example");
    d["success_url"] = json!("https://shop.example/thanks");
    let l = parse(d).unwrap();
    assert_eq!(l.identifier().unwrap(), "test@address.example");
    let (_, bytes) = bech32::decode(&l.lnurl().unwrap()).unwrap();
    assert_eq!(String::from_utf8(bytes).unwrap(), l.url());
    assert_eq!(l.success("pr".into())["successAction"]["tag"], "url");
    assert_eq!(
        serde_json::from_str::<Value>(&l.metadata()).unwrap()[1][1],
        "test@address.example"
    );
}
fn zapdata() -> Value {
    json!({"kind":9734,"content":"","created_at":100,"id":"a".repeat(64),"pubkey":"b".repeat(64),"sig":"c".repeat(128),
        "tags":[["p","1".repeat(64)],["amount","21000"],["relays","wss://relay.example"]]})
}
#[test]
fn zap_scope() {
    let raw = zapdata().to_string();
    let request = zap::Request::parse(&raw, 21000, "provider").unwrap();
    let event = request.receipt("bolt11", &raw, 555);
    assert_eq!(event["kind"], 9735);
    assert_eq!(event["tags"][3][1], raw);
    assert!(zap::Request::parse(&raw, 20000, "provider").is_err());
    for tag in [
        json!(["p", "a".repeat(64)]),
        json!(["P", "spoof"]),
        json!(["a", "invalid"]),
        json!(["amount", "21000"]),
    ] {
        let mut event = zapdata();
        event["tags"].as_array_mut().unwrap().push(tag);
        assert!(zap::Request::parse(&event.to_string(), 21000, "provider").is_err());
    }
    for relay in [
        "ws://relay.example",
        "wss://127.0.0.1",
        "wss://user@relay.example",
    ] {
        let mut e = zapdata();
        e["tags"][2][1] = json!(relay);
        assert!(zap::Request::parse(&e.to_string(), 21000, "provider").is_err());
    }
}
#[test]
fn invalid_invoices() {
    for invoice in [
        "",
        "lnbc1bad",
        "1",
        "1qqqqq",
        &format!("lnbc1{}", "x".repeat(200)),
    ] {
        assert!(!zap::matches_description(invoice, "meta"));
    }
}
