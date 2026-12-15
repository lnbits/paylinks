# Pay Links for LNbits

A Rust WASM migration of **[LNURLp by LNbits](https://github.com/lnbits/lnurlp/tree/25b9ee9455bc635ba642bd40f6e9a4b01c9c3217)**. A reusable Lightning QR can receive a fixed amount or a range, with fiat conversion, payer comments, success messages and URLs, payment webhooks, Lightning addresses and NIP-57 zap receipts.

**Unreleased development preview.** Requires [LNbits dev a77b1dcedbff4c97b641d0af1b3d13457e35d28a](https://github.com/lnbits/lnbits/tree/a77b1dcedbff4c97b641d0af1b3d13457e35d28a). The numeric manifest value reflects the development tree's version. Released LNbits 1.7.1 lacks storage transactions and `wallet.invoice_status`. No released minimum has been verified.

## Missing features

- **Merchant self-service.** Regular merchants cannot enable Pay Links on their own. Outbound WebSockets for zap receipts require an admin-only extension, even for merchants who disable zaps. An administrator can grant individual accounts access without giving them server administrator privileges.
- **Private webhooks.** The WASM host rejects HTTP, LAN and loopback destinations even with a core callback exception. Use an explicitly approved public HTTPS origin. Tests verified delivery to a simulated receiver and rejection of an unapproved origin.
- **Lightning address lookup on the same LNbits instance.** Its internal resolver skips nginx and cannot route `/.well-known/lnurlp/{name}` to Pay Links. Use a direct LNURL locally. External wallets can use Lightning addresses through the tested [nginx rule](deploy/paylinks.conf) on a dedicated domain.

See [host limitations and reproductions](HOST.md) for the test results. Zap delivery requires public WSS relays. Tests simulated the relay and NFC writer. Physical NFC access remains unverified.

## Screenshots

![Merchant pay links](screenshots/paylinks-1440-light-admin.png)

| Create a link | Public mobile view |
| --- | --- |
| ![New link dialog](screenshots/paylinks-1440-dark-form.png) | ![Mobile QR](screenshots/paylinks-390-light-public.png) |

These are synthetic fixtures. The QR points to a reserved example domain.

## Install on an isolated development server

1. Build the runtime ZIP with the commands below. Serve the ZIP and its manifest from a controlled development registry, with archive hash from `dist/SHA256SUMS`. Select **Pay Links** in the LNbits extension manager, review permissions, activate it, and enable it for your account. The test target performs these steps automatically against ephemeral local registry fixtures. This is a fresh installation with an empty database. It imports no Python-extension data.
2. **Grant merchant access individually.** The current host requires an admin-only extension for outbound WebSockets. The administrator can grant regular accounts access in extension management. This adds a step to the original merchant workflow. It does not grant those accounts LNbits administrator privileges. Each merchant manages only their own links and receiving wallets.
3. For each webhook receiver, add the exact public HTTPS origin, including any nondefault port, under **Extension Permissions**. Keep the unrestricted option disabled. Each origin grant covers all paths on that origin. The default list grants no destinations. Use only a receiver approved for every authorized merchant. LAN, HTTP and loopback callbacks are blocked even with an explicit core callback exception.
4. Keep all three one-minute extension schedules running. Open **Pay Links** to initialize the extension signing identity, or allow the signing schedule to initialize it. For a custom identity use **Settings** as an instance administrator. The key input accepts hex or nsec. Read operations expose only the public key. Rotation and reset apply when the signing worker runs. Wait for unpaid zap invoices to expire and delivery queues to drain before changing keys. Receipts for an old identity remain unsigned if the key changes first.
5. For Lightning addresses, use a dedicated HTTPS domain reserved for this extension. Include [deploy/paylinks.conf](deploy/paylinks.conf) in that nginx server with a normal LNbits upstream location. Forward the original host and HTTPS scheme and redact query strings in access logs. The rule takes over matching lowercase addresses on that domain. Do not overlay a host serving unrelated wallet addresses. The proxy handles external clients. The same-instance LNbits resolver skips nginx and cannot currently dispatch the standard well-known path to this WASM extension. Direct LNURL links work locally.
6. Choose **New pay link**, an owned Lightning wallet, a description and a price. Uncheck **Fixed amount** for a range. Add a lowercase username and optionally your domain. Enable comments, storeability, a webhook, a success action or Nostr zaps in **Advanced options**. Leave the webhook URL blank when editing to keep the existing configuration. Re-entering the URL replaces its headers and body. Use the removal checkbox to clear it.
7. Open the eye icon to inspect the QR. Switch between bech32 and LUD-17, copy it, save the SVG from its preview or confirm printing in the LNbits dialog. Pay Links embeds the selected code and Lightning logo in a single PNG inside a self-contained HTML document. LNbits sanitizes it before printing. **Shareable Page** opens the payer view. On NFC-capable devices the write button requests a URL record. A browser that denies the write shows the URL for a separate NFC utility. Physical NFC access in the sandbox is unverified.

## API and payment handling

Use the prefix `/api/v1/ext/paylinks`. Merchant requests use an LNbits account session or account bearer token. Integrators must update the Python routes and wallet-key authentication. Calls never need access to another merchant's wallet keys. The UI uses only the parent bridge.

| Paths | Behavior |
| --- | --- |
| `GET /options`, `GET /rate/{currency}` | Available receiving wallets, currencies and current sats rate. |
| `GET`, `POST /links` and `GET`, `PUT`, `DELETE /links/{link_id}` | Manage owned links. Filter by wallet or request all wallets. The API returns a webhook configuration flag and omits the private URL, headers and body. |
| `GET`, `PUT`, `DELETE /settings` | Read public identity, queue replacement or reset. Only a verified server administrator can change the identity. |
| `GET /links/public/{link_id}` | Public display fields only. |
| `GET /lnurl/{link_id}`, `GET /{link_id}`, `GET /well-known/{username}` | LNURL metadata and callback, amount range in msat, comment policy, optional public zap key. |
| `GET /lnurl/cb/{link_id}` | Supply `amount` in msat and optional `comment`, `webhook_data` and signed `nostr` JSON. Returns the invoice and optional success action. |

Create a link with `wallet`, `description`, `min`, `max` and `base_url` set to the canonical LNbits origin. The UI supplies this origin. Optional fields include `domain`, `username`, `currency`, `fiat_base_multiplier` (default 100), `disposable`, `zaps`, `comment_chars`, `success_text`, `success_url`, `webhook_url` and JSON strings `webhook_headers` and `webhook_body`. Fiat writes use major units and reads return scaled integers. Fiat bounds convert at request time with nearest-even rounding to whole sats. The callback tolerates 0.5% below and 1% above the current converted range. Fractional sats are rejected to prevent truncation. Disposable is a wallet storage preference. Scans can still create fresh invoices.

The session freezes the wallet, price, metadata, comments, webhook configuration and signing identity before invoice creation. The BOLT11 amount, expiry, payment hash and description hash must match. Ordinary payments commit to the exact UTF-8 bytes of the returned metadata string. Zaps commit to the exact signed kind 9734 JSON. Signature, provider, amount, target tags and requested public WSS relays are validated. A repeated zap ID on the same link cannot issue a second invoice.

Only a matching confirmed incoming invoice can trigger delivery. The merchant scheduler recovers missed events from known hashes. An interrupted creation without a verified invoice stays reserved. Cross-owner forwarding may enqueue duplicate work after interruption. The shared worker deduplicates by payment hash inside the transaction that creates the outbound jobs. It signs kind 9735 and verifies the result before delivery. Relay acknowledgements must match the event ID. The webhook carries `payment_hash`, `payment_request`, `amount` in msat, `comment`, `webhook_data`, `lnurlp`, `body` and `zap_receipt` with an idempotency header. Provider credentials and response bodies are omitted from user-facing data. The delivery state lives in extension storage. Ambiguous submissions are held for reconciliation with the receiver and never automatically resent. Protect extension storage and backups, which contain signing keys and merchant configuration.

## Permissions

| Grant | Purpose |
| --- | --- |
| `ext.storage.read`, `ext.storage.write`, `ext.storage.transaction` | Isolate merchant state and atomically update addresses, invoice records and delivery claims. |
| `ext.storage.read_public` | Check alias occupancy and read the shared signing public key. |
| `ext.storage.append_public` | Append confirmed delivery requests and authorized key updates to the provider inbox. |
| `utils.basic` | Secure IDs, currency conversion and invoice decoding. |
| `wallet.list`, `wallet.create_invoice_public`, `wallet.invoice_status` | Select an owned wallet, issue invoices from the bound session and verify incoming payment status. There is no payout permission. |
| `scheduler.user`, `scheduler.extension` | Reconcile pending payments per merchant, sign receipts and dispatch webhooks and relay frames. |
| `http.request` | POST to explicitly granted public HTTPS origins. |
| `websocket.connect` | Publish signed zap receipts to requested public WSS relays and process acknowledgements. |

## Development and verification

Use Node 24, Rust 1.96.1, Python 3.12 with uv, nginx and four available loopback ports starting at `PAYLINKS_PORT` (default 18260). Python is needed only for packaging and tests.

```sh
export RUSTUP_TOOLCHAIN=1.96.1
rustup toolchain install 1.96.1 --profile minimal --component rustfmt,clippy --target wasm32-wasip2
export LNBITS_CORE_PATH="$PWD/.ci/core"
export LNBITS_REGISTRY_PATH="$PWD/.ci/registry"
export LNURLP_SOURCE="$PWD/.ci/lnurlp"
git clone https://github.com/lnbits/lnbits "$LNBITS_CORE_PATH"
git -C "$LNBITS_CORE_PATH" checkout a77b1dcedbff4c97b641d0af1b3d13457e35d28a
git clone https://github.com/lnbits/lnbits-extensions-wasm "$LNBITS_REGISTRY_PATH"
git -C "$LNBITS_REGISTRY_PATH" checkout f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687
git clone https://github.com/lnbits/lnurlp "$LNURLP_SOURCE"
git -C "$LNURLP_SOURCE" checkout 25b9ee9455bc635ba642bd40f6e9a4b01c9c3217
(cd "$LNBITS_CORE_PATH" && uv sync --frozen --python 3.12 && npm ci && npx playwright install chromium)
export PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
npm ci --ignore-scripts
make check
make build
make package
make test-integration
```

| Feature checklist | Verification |
| --- | --- |
| Pricing, metadata, signatures and settlement inputs, URL and secret validation | `make check` runs format checks, native and WASM Clippy with warnings denied, locked Rust tests and a doc test. |
| Component, WIT, archive and installer | `dev/package.py` validates the runtime-only ZIP. `dev/host.py` exercises the component exports, fresh manager installation, permissions, schema setup, deactivation and reactivation. |
| Address routing, access grants, two owners, private destination limits, FakeWallet settlement, missed events, duplicate zaps, relay and webhook state | `dev/integration.py` and `dev/proxy.py` with a loopback nginx proxy, simulated price and HTTPS provider and a real local WebSocket transport substituting for WSS. |
| Merchant list, create/edit/delete, public page, readable QR codes and print preview, SVG, simulated NFC, console and CSP | `dev/test.mjs` runs Playwright and decodes the on-screen codes and the embedded print preview PNG with ZXing. The integration target runs API and browser tests together. |

Compare the 24 synthetic screenshots under `dist/` for the Python source and migration at 1440 × 960 and 390 × 844 in light and dark modes. The iframe confines the dialog overlay and keeps the LNbits shell and footer outside it. The new path and longer identifier make the QR denser. The original settings key is intentionally hidden. No live funds, remote relays, commercial webhook receivers, physical printers or NFC tags were used.

## Release procedure

Releases are on hold while the [host limitations](HOST.md) remain. After feature parity and main CI pass, tag the exact verified commit with the manifest version prefixed by `v`. The tag workflow verifies the same ZIP in the manager and browser, transfers it with `SHA256SUMS` to the release job, checks the digest and publishes the files. Verify a fresh anonymous download against that digest. Only register a release once its minimum core version can be represented accurately.

## Attribution

The original contributors are listed in [config.json](config.json). Merchant templates, language strings and icon are adapted from LNURLp under the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_LICENSE) for the bridge, WIT and QR assets.
