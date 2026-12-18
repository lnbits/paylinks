# Host parity report

Tested [LNbits 8cb59c1d92a57280687e5729b7a15babe443eef2](https://github.com/lnbits/lnbits/tree/8cb59c1d92a57280687e5729b7a15babe443eef2) and [Python LNURLp 25b9ee9455bc635ba642bd40f6e9a4b01c9c3217](https://github.com/lnbits/lnurlp/tree/25b9ee9455bc635ba642bd40f6e9a4b01c9c3217). The [integration tests](dev/integration.py) reproduce these results with the development setup in the README and `make test-integration`. Each check uses fresh LNbits storage, synthetic identities and isolated loopback transports.

## Blocked merchant self-enablement with relay publication

- The source manifest allows ordinary users. In `boundaries`, an ordinary account enabled LNURLp and created a link. The same account could only access Pay Links after an administrator granted it access. Revocation denied access again. This restriction applies even to merchants who use no zaps.
- With `is_admin_only=False`, the pinned host rejected the `websocket.connect` grant with “WebSocket connections require an admin-only extension.” [Permission validation](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/api/permissions.py#L92-L96) and [outbound socket authorization](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/api/outbound_websockets.py#L238-L269) enforce this. Compare `tests/unit/test_wasm_outbound_websockets.py`. Payment-event `websocket.open` was independently denied by `api/websocket_api.py::_require_extension_socket_owner`.
- With the required grant, a shared extension job signed a paid kind 9735 event and sent it via the real host to a simulated relay. The WebSocket callback ignored an unrelated acknowledgement and accepted the matching event ID. A separate merchant reconciliation job recovered a missed payment event. No payment authority or spending grant was required.
- The current implementation uses outbound WebSockets to process relay acknowledgements. Native Nostr publication is a separate API and is not exercised by these tests.

Instance authority remains separate from delegated access. The [admin route guard](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/routes/security.py#L25-L37) admits delegated merchants for admin-only extensions. It is used here to read a public identity. Signing-key changes run through user routes and explicitly request the shared signing schedule. [Scheduler authorization](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/api/scheduler.py#L142-L166) checks the authenticated account's server administrator role. There is no equivalent direct role field in the pinned WIT or public settings. The delegated account's PUT and DELETE both failed, leaving the signing inbox and public key unchanged. Administrator PUT and the shared worker changed the signing key successfully.

## Blocked exact private callback exception

- With a literal loopback origin configured in `lnbits_callback_url_rules`, the original merchant created a matching link. The original `helpers.create_webhook_client` POST to an isolated local receiver returned HTTP 204.
- Under the same setting, `boundaries` tried HTTP and HTTPS loopback origins with `validate_wasm_extension_permissions(..., allow_admin_policy_overrides=True)`. Both failed the requirement for a public HTTPS origin. Real event and shared schedule contexts also denied both destinations using `ExtensionAPIHost.invoke("http.request", ...)`.
- [Grant validation](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/api/permissions.py#L245-L265) and [the HTTP client](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/client/http.py#L42-L62) enforce distinct WASM rules. Core tests in `test_wasm_extension_http.py` and `test_wasm_extension_permissions.py` cover origin checks and nonpublic addresses. Unrestricted public HTTPS permission would still reject private destinations. The component requests only scoped grants.
- One authorized public HTTPS webhook was recorded with the original payload fields and custom headers. Duplicate events produced no additional request. A paid invoice with an unapproved origin triggered no transport access, and a second job did not resend it.
- A minimal host addition would allow a separate extension-specific approval of an exact administrator-configured private endpoint, backed by the existing `SafeHttpClient(private_endpoint=...)` safeguards with no redirects. A general private-network exception would be unsafe.

## Native Lightning addresses

The manifest declares the public lookup route as a Lightning address handler. After administrator selection, `local_address` verifies that the standard HTTP well-known URL and the same-instance resolver return matching LNURL-pay data. Direct LNURL links remain available independently.

## Other limitations

Public WSS is the supported relay transport. Cleartext WS and private relays are excluded. Core stores the payment extension binding separately from merchant webhook state. Integrators using Python-specific payment extras must adapt. Signing timestamps use the verified settlement observation time. No production service, remote TLS session, physical printer or NFC device was tested. The browser test substitutes an NDEF writer and verifies the URL record. A real mobile browser may prohibit NFC writes in a sandboxed iframe. The pinned bridge offers no NFC action.
