mod api;
mod delivery;
mod host;
mod model;
mod zap;

use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/paylinks.wit", world: "paylinks", generate_all });
struct Extension;
type Result<T = Value> = std::result::Result<T, &'static str>;

fn run(input: String, name: &str, handler: fn(Value) -> Result) -> String {
    let output = serde_json::from_str(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(handler);
    if matches!(
        name,
        "record_payment"
            | "reconcile"
            | "sign_receipts"
            | "send_receipts"
            | "send_hooks"
            | "relay_response"
    ) {
        return match output {
            Ok(data) => json!({"ok":true,"data":data}),
            Err(error) => json!({"ok":false,"error":error}),
        }
        .to_string();
    }
    let (status, body) = match output {
        Ok(data) => (if name == "create_link" { 201 } else { 200 }, data),
        Err(reason) if matches!(name, "pay_info" | "pay_callback" | "address" | "short_link") => {
            (200, json!({"status":"ERROR","reason":reason}))
        }
        Err(reason) if reason == "Username already taken." => (409, json!({"detail":reason})),
        Err(reason) => (
            if reason == "Record not found." {
                404
            } else {
                400
            },
            json!({"detail":reason}),
        ),
    };
    json!({"status":status,"body":body,"headers":{"cache-control":"private, no-store"}}).to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,stringify!($name),api::$name) })*
    }};
}
routes!(
    options,
    rate,
    provider,
    rotate,
    reset,
    links,
    create_link,
    display,
    read_link,
    update_link,
    delete_link,
    pay_callback,
    pay_info,
    address,
    short_link,
    record_payment,
    reconcile,
    sign_receipts,
    send_receipts,
    send_hooks,
    relay_response
);
export!(Extension);
#[cfg(test)]
mod tests;
