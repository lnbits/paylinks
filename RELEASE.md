# Pay Links 0.1.0 development build

Rust WASM migration of [LNbits LNURLp](https://github.com/lnbits/lnurlp/tree/25b9ee9455bc635ba642bd40f6e9a4b01c9c3217). Includes reusable LNURL-pay, variable and fiat pricing, Lightning addresses through native LNbits routing, scoped public HTTPS webhooks and signed NIP-57 receipts over public WSS.

Requires [LNbits dev 8cb59c1d92a57280687e5729b7a15babe443eef2](https://github.com/lnbits/lnbits/tree/8cb59c1d92a57280687e5729b7a15babe443eef2). Released 1.7.1 lacks required APIs. Fresh installation only. No Python data import.

Select Pay Links as the instance handler to enable external and same-instance Lightning addresses. See HOST.md for permissions and limitations.
