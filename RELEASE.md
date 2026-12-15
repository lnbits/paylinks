# Pay Links 0.1.0 development build

Local migration of [LNbits LNURLp](https://github.com/lnbits/lnurlp/tree/25b9ee9455bc635ba642bd40f6e9a4b01c9c3217). Includes reusable LNURL-pay, variable and fiat pricing, Lightning addresses through a dedicated reverse proxy, scoped public HTTPS webhooks and signed NIP-57 receipts over public WSS.

Requires [LNbits dev e3a66e8035a8708cae1614312dadfe57cd26d21e](https://github.com/lnbits/lnbits/tree/e3a66e8035a8708cae1614312dadfe57cd26d21e). Released 1.7.1 lacks required APIs. Fresh installation only. No Python data import.

Publication is on hold for merchant self-enablement with relay access, exact private webhook destinations and same-instance well-known dispatch. Individual merchant grants, external nginx routing and direct local LNURL requests have been tested. See HOST.md for the current boundaries.
