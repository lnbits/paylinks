"""Pay real FakeWallet invoices and verify NIP-57 signatures and relay frames."""

import asyncio
import hashlib
import json
import secrets
import sys
from contextlib import asynccontextmanager
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch
from urllib.parse import urlsplit

import bolt11
import httpx
from lnbits.core.crud.extensions import get_installed_extension
from lnbits.core.crud.payments import get_standalone_payment
from lnbits.core.models.extensions import ExtensionPermission
from lnbits.core.services import lnurl as resolver
from lnbits.core.services.scheduler import scheduler
from lnbits.core.wasm_ext.api.host import ExtensionHostAPI
from lnbits.core.wasm_ext.api.permissions import validate_wasm_extension_permissions
from lnbits.core.wasm_ext.api.runtime import ExtensionAPIHost
from lnbits.core.wasm_ext.client import http as wasm_http
from lnbits.core.wasm_ext.storage import storage_get_paginated_rows
from lnbits.core.wasm_ext.wasm.events import dispatch_wasm_invoice_paid
from lnbits.core.wasm_ext.wasm.scheduler import dispatch_wasm_schedule
from lnbits.helpers import sha256s
from lnbits.settings import settings
from pynostr.event import Event
from pynostr.key import PrivateKey
from websockets.asyncio.client import connect
from websockets.asyncio.server import serve

EXT = "/api/v1/ext/paylinks"
SETTINGS = EXT + "/settings"
MANAGER = "/api/v1/extension/paylinks"
LINKS = EXT + "/links"
NAMESPACE = "extension:paylinks"
RELAY = "wss://relay.example.org"
HOOK = "https://hooks.example.org/paid"
HEADER = secrets.token_hex(18)
hooks = []
events = []


@asynccontextmanager
async def providers(port):
    """Keep the real host, replace HTTPS/WSS transports with local fixtures."""

    class Receiver(wasm_http.SafeHttpClient):
        pass

    @asynccontextmanager
    async def stream(self, method, url, *, headers, content):
        assert url == HOOK and method == "POST"
        assert headers["Authorization"] == HEADER and headers["Idempotency-Key"]
        hooks.append(json.loads(content))
        yield httpx.Response(200, content=b"ok")

    async def receiver(socket):
        frame = json.loads(await socket.recv())
        assert frame[0] == "EVENT" and Event.from_dict(frame[1]).verify()
        events.append(frame)
        await socket.send(json.dumps(["OK", "0" * 64, True, "wrong id"]))
        await socket.send(json.dumps(["OK", frame[1]["id"], True, ""]))
        await socket.wait_closed()

    @asynccontextmanager
    async def local_socket(url, **kwargs):
        assert url.rstrip("/") == RELAY
        async with connect(f"ws://127.0.0.1:{port}") as connection:
            yield connection

    Receiver.stream = stream
    with patch.object(wasm_http, "SafeHttpClient", Receiver), patch(
        "lnbits.core.wasm_ext.api.outbound_websockets.safe_websocket", local_socket
    ):
        async with serve(receiver, "127.0.0.1", port):
            yield


def accepted(r):
    if not r.is_success:
        raise AssertionError(f"{r.request.method} returned {r.status_code}")
    return r.json()


async def rows(table, owner=NAMESPACE, **filters):
    return (
        await storage_get_paginated_rows(
            "paylinks",
            table,
            filters,
            owner_id=owner,
            search=None,
            search_fields=[],
            sort_by=None,
            descending=False,
            limit=100,
            offset=0,
        )
    )["data"]


async def run(handler, owner=None):
    jobs = (await scheduler.list_paginated(NAMESPACE, user_id=owner)).data
    (job,) = [j for j in jobs if j.handler == handler]
    await dispatch_wasm_schedule(job)


def zap(provider, amount="21000", relay=RELAY):
    key = PrivateKey()
    tags = [
        ["p", key.public_key.hex()],
        ["P", provider],
        ["amount", amount],
        ["e", secrets.token_hex(32)],
        ["relays", relay],
    ]
    event = Event(kind=9734, content="Thanks!", tags=tags)
    event.sign(key.hex())
    return json.dumps(event.to_dict())


def address_response(direct):
    # Core serializes defaults for optional LUD fields on the standard route.
    return {
        "payerData": None,
        "commentAllowed": None,
        "allowsNostr": None,
        "nostrPubkey": None,
        **direct,
    }


async def local_address(owner, base):
    """Prove the in-process well-known routing boundary with only the WASM ZIP installed."""
    wallet = accepted(await owner.get("/api/v1/auth"))["wallets"][0]
    spec = {
        "wallet": wallet["id"],
        "description": "Local route check",
        "base_url": base,
        "min": 5,
        "max": 5,
        "username": "paylinkscheck",
    }
    link = accepted(await owner.post(LINKS, json=spec))
    try:
        direct = await resolver.request_lnurl_json(
            base + EXT + "/well-known/paylinkscheck"
        )
        standard = base + "/.well-known/lnurlp/paylinkscheck"
        external = accepted(await owner.get(standard))
        assert direct["callback"] == f"{base}{EXT}/lnurl/cb/{link['id']}"
        assert external == address_response(direct)
        internal = await resolver.request_lnurl_json(standard)
        assert internal == external
        assert json.loads(internal["metadata"])[1][1] == (
            "paylinkscheck@" + base.split("//")[1]
        )
        print(
            "PASS native external and same-instance Lightning address resolution",
            flush=True,
        )
    finally:
        accepted(await owner.delete(LINKS + "/" + link["id"]))


async def exercise(owner, base, original):
    config = json.loads((Path(__file__).parent.parent / "config.json").read_text())
    try:
        validate_wasm_extension_permissions(
            SimpleNamespace(id="paylinks", is_admin_only=False),
            ExtensionPermission.list_from_config(config),
            config,
        )
        raise AssertionError("Regular extension gained WebSocket permission")
    except ValueError as exc:
        assert "WebSocket connections require an admin-only extension" in str(exc)
    me = accepted(await owner.get("/api/v1/auth"))
    wallet = me["wallets"][0]
    credentials = {"username": "shopper", "password": secrets.token_hex(18)}
    accepted(
        await owner.post(
            "/users/api/v1/user",
            json=dict(credentials, password_repeat=credentials["password"]),
        )
    )
    async with httpx.AsyncClient(
        base_url=base, timeout=60, trust_env=False
    ) as guest, httpx.AsyncClient(base_url=base, timeout=60, trust_env=False) as public:
        token = accepted(await guest.post("/api/v1/auth", json=credentials))[
            "access_token"
        ]
        guest.headers["Authorization"] = "Bearer " + token
        user = accepted(await guest.get("/api/v1/auth"))
        player = user["wallets"][0]
        accepted(
            await owner.put(
                "/users/api/v1/balance", json={"id": player["id"], "amount": 50000}
            )
        )
        assert (await public.get(LINKS)).status_code in (401, 403)
        assert not (await guest.get(LINKS)).is_success
        assert not (await guest.put(MANAGER + "/enable")).is_success
        await boundaries(base, config, original, guest, player, user["id"])
        accepted(await owner.put(MANAGER + "/allowed-users", json={"user": "shopper"}))
        assert accepted(await guest.get(LINKS)) == []
        assert (
            accepted(await guest.get(EXT + "/options"))["wallets"][0]["value"]
            == player["id"]
        )
        profile = accepted(await owner.get(SETTINGS))
        assert set(profile) == {"nostr_public_key"}
        key = PrivateKey()
        update = {"nostr_private_key": key.hex()}
        for operation in (guest.put(SETTINGS, json=update), guest.delete(SETTINGS)):
            denied = await operation
            assert not denied.is_success and key.hex() not in denied.text
        assert not await rows("inbox")
        assert accepted(await owner.get(SETTINGS)) == profile
        queued = accepted(await owner.put(SETTINGS, json=update))
        provider = key.public_key.hex()
        assert queued == {"queued": True, "nostr_public_key": provider}
        await run("sign-receipts")
        assert accepted(await owner.get(SETTINGS)) == {"nostr_public_key": provider}
        print(
            "PASS mandatory grants and instance-only signing key rotation", flush=True
        )
        accepted(
            await owner.put(
                "/users/api/v1/balance", json={"id": wallet["id"], "amount": 50000}
            )
        )
        spec = {
            "wallet": player["id"],
            "description": "Coffee",
            "base_url": base,
            "min": 10,
            "max": 100,
            "comment_chars": 16,
            "disposable": False,
            "username": "coffee",
            "zaps": True,
            "webhook_url": HOOK,
            "webhook_headers": json.dumps({"Authorization": HEADER}),
            "webhook_body": json.dumps({"order": 17}),
            "success_text": "Thank you!",
        }
        assert (await owner.post(LINKS, json=spec)).status_code == 400
        assert (
            await guest.post(LINKS, json=dict(spec, webhook_url="https://127.0.0.1"))
        ).status_code == 400
        link = accepted(await guest.post(LINKS, json=spec))
        assert HEADER not in str(link) and HOOK not in str(link)
        path = LINKS + "/" + link["id"]
        assert accepted(await owner.get(LINKS)) == []
        for req in (owner.get(path), owner.put(path, json=spec), owner.delete(path)):
            assert (await req).status_code == 404
        assert (
            await owner.post(LINKS, json=dict(spec, wallet=wallet["id"]))
        ).status_code == 409
        displayed = accepted(await public.get(LINKS + "/public/" + link["id"]))
        assert not set(displayed).intersection(
            {
                "wallet",
                "hook",
                "webhook_url",
                "webhook_body",
                "webhook_headers",
                "private_key",
            }
        )
        info = accepted(await public.get("/.well-known/lnurlp/coffee"))
        direct = accepted(await public.get(link["url"]))
        assert info == address_response(direct)
        assert info == accepted(
            await public.get(
                "/.well-known/lnurlp/coffee?username=spoof&address_name=other"
            )
        )
        assert direct == await resolver.request_lnurl_json(link["url"])
        assert direct == accepted(await public.get(EXT + "/" + link["id"]))
        assert info["allowsNostr"] and info["nostrPubkey"] == provider
        assert info["minSendable"] == 10000 and info["maxSendable"] == 100000
        assert json.loads(info["metadata"])[1][1] == "coffee@" + base.split("//")[1]
        print(
            "PASS delegated merchant isolation, local LNURL and native address",
            flush=True,
        )
        callback = info["callback"]
        raw = zap(provider)
        for args in (
            {"amount": 9000},
            {"amount": 10001},
            {"amount": 101000},
            {"comment": "x" * 17},
            {"nostr": zap(provider, "22000")},
            {"nostr": zap(provider, relay="wss://127.0.0.1")},
            {"nostr": raw.replace("Thanks!", "forged!")},
            {"nostr": zap(PrivateKey().public_key.hex())},
        ):
            assert (
                accepted(
                    await public.get(callback, params=dict({"amount": 21000}, **args))
                )["status"]
                == "ERROR"
            )
        normal = await resolver.request_lnurl_json(callback + "?amount=10000")
        assert (
            normal["successAction"]["message"] == "Thank you!"
            and not normal["disposable"]
        )
        assert (
            bolt11.decode(normal["pr"]).description_hash
            == hashlib.sha256(info["metadata"].encode()).hexdigest()
        )
        assert (await resolver.request_lnurl_json(callback + "?amount=10000"))[
            "pr"
        ] != normal["pr"]
        args = {
            "amount": 21000,
            "nostr": raw,
            "comment": "Tip ☕",
            "webhook_data": "order 17",
        }
        pair = await asyncio.gather(
            *(public.get(callback, params=args) for _ in range(2))
        )
        assert sum(accepted(r).get("status") == "ERROR" for r in pair) == 1
        pr = next(accepted(r)["pr"] for r in pair if "pr" in accepted(r))
        bill = bolt11.decode(pr)
        assert bill.description_hash == hashlib.sha256(raw.encode()).hexdigest()
        assert bill.amount_msat == 21000
        assert not events and not hooks
        print(
            "PASS reusable metadata commitment, comments and concurrent zap replay",
            flush=True,
        )
        accepted(
            await public.post(
                "/api/v1/payments",
                headers={"X-Api-Key": wallet["adminkey"]},
                json={"out": True, "bolt11": pr},
            )
        )
        payment = await get_standalone_payment(bill.payment_hash, incoming=True)
        assert payment.success and payment.wallet_id == player["id"]
        await asyncio.gather(
            dispatch_wasm_invoice_paid(payment), dispatch_wasm_invoice_paid(payment)
        )
        await run("reconcile", user["id"])
        assert len(await rows("sessions", sha256s(user["id"]), state="paid")) == 1
        await run("sign-receipts")
        await run("send-hooks")
        await run("send-receipts")
        async with asyncio.timeout(10):
            while not await rows("deliveries", state="accepted"):
                await asyncio.sleep(0.1)
        await dispatch_wasm_invoice_paid(payment)
        for handler in ("sign-receipts", "send-hooks", "send-receipts"):
            await run(handler)
        (frame,) = events
        (hook,) = hooks
        assert (
            hook["comment"] == args["comment"]
            and hook["webhook_data"] == args["webhook_data"]
        )
        assert (
            hook["lnurlp"] == link["id"]
            and hook["amount"] == 21000
            and hook["body"] == {"order": 17}
        )
        assert (
            hook["payment_hash"] == bill.payment_hash and hook["payment_request"] == pr
        )
        assert json.loads(hook["zap_receipt"]) == frame
        receipt = frame[1]
        assert receipt["kind"] == 9735 and receipt["pubkey"] == provider
        assert ["bolt11", pr] in receipt["tags"] and ["description", raw] in receipt[
            "tags"
        ]
        assert ["P", json.loads(raw)["pubkey"]] in receipt["tags"]
        print(
            "PASS real paid zap, NIP-57 signature, relay ACK, scoped webhook, duplicate event",
            flush=True,
        )
        await recover(owner, guest, public, wallet, user, path, spec)
        accepted(await guest.delete(path))
        reference = accepted(await owner.get(MANAGER + "/allowed-users"))[0][
            "reference"
        ]
        accepted(await owner.delete(MANAGER + "/allowed-users/" + reference))
        assert not (await guest.get(LINKS)).is_success
        demo = {
            "description": "Coffee",
            "min": 250,
            "max": 250,
            "comment_chars": 100,
            "wallet": wallet["id"],
            "domain": "pay.example",
            "disposable": False,
        }
        sample = accepted(await owner.post(LINKS, json=dict(demo, base_url=base)))
        views = {"NEW_ID": sample["id"], "NEW_CODE": sample["lnurl"]}
        if original:
            data = accepted(
                await owner.post(
                    "/lnurlp/api/v1/links",
                    headers={"X-Api-Key": wallet["adminkey"]},
                    json=demo,
                )
            )
            views["OLD_ID"] = data["id"]
        return views


async def boundaries(base, config, original, guest, player, guest_id):
    port = urlsplit(base).port + 2
    private = f"http://127.0.0.1:{port}"
    installed = await get_installed_extension("paylinks")

    def runtime(context, owner):
        return ExtensionAPIHost(
            ExtensionHostAPI(
                "paylinks", installed.permissions, context=context, owner_id=owner
            )
        )

    event = runtime("event", sha256s(guest_id))
    try:
        await event.invoke("websocket.open", {"url": RELAY})
        raise AssertionError("Owner-scoped identity opened an event socket")
    except PermissionError as exc:
        assert "authorized extension owner" in str(exc)

    # Check the documented alternative to direct WSS. Scheduled execution
    # carries no interactive bearer token with which to call an extension.
    from lnbits.core.wasm_ext.api.models import ExtensionApiRequest
    from lnbits.core.wasm_ext.client.extensions import send_extension_api_request

    try:
        await send_extension_api_request(
            "paylinks",
            [{"id": "multirelay", "access": ["read"]}],
            None,
            None,
            ExtensionApiRequest(extension_id="multirelay", path="/api/v1/status"),
        )
        raise AssertionError("A shared job performed an interactive request")
    except PermissionError as exc:
        assert "authentication" in str(exc)

    async def sink(reader, writer):
        head = await reader.readuntil(b"\r\n\r\n")
        assert head.startswith(b"POST /paid ")
        writer.write(b"HTTP/1.1 204 No Content\r\nConnection: close\r\n\r\n")
        await writer.drain()
        writer.close()
        await writer.wait_closed()

    with patch.object(settings, "lnbits_callback_url_rules", [private]):
        if original:
            accepted(await guest.put("/api/v1/extension/lnurlp/enable"))
            auth = {"X-Api-Key": player["adminkey"]}
            ordinary = accepted(
                await guest.post(
                    "/lnurlp/api/v1/links",
                    headers=auth,
                    json={
                        "description": "Regular merchant",
                        "domain": "pay.example",
                        "min": 1,
                        "max": 1,
                        "webhook_url": private + "/paid",
                    },
                )
            )
            assert ordinary["wallet"] == player["id"]
            original_helpers = next(
                m for k, m in tuple(sys.modules.items()) if k.endswith("lnurlp.helpers")
            )
            receiver = await asyncio.start_server(sink, "127.0.0.1", port)
            url = httpx.URL(private + "/paid")
            async with receiver, original_helpers.create_webhook_client(
                url
            ) as incoming:
                assert (await incoming.post(url, json={})).status_code == 204
            print(
                "PASS original merchant self-service, exact private callback delivered locally",
                flush=True,
            )
        for origin in [private, private.replace("http:", "https:")]:
            permissions = ExtensionPermission.list_from_config(config)
            grant = next(p for p in permissions if p.id == "http.request")
            grant.policies = [{"host": origin}]
            try:
                validate_wasm_extension_permissions(
                    installed, permissions, config, allow_admin_policy_overrides=True
                )
                raise AssertionError("Manager accepted a private origin")
            except (ValueError, PermissionError) as exc:
                assert "HTTPS origin" in str(exc)
            for api in (event, runtime("schedule", NAMESPACE)):
                try:
                    await api.invoke(
                        "http.request", {"method": "POST", "url": origin + "/paid"}
                    )
                    raise AssertionError("Private callback escaped host policy")
                except PermissionError as exc:
                    assert "https URLs" in str(exc) or "not allowed" in str(exc)
        print(
            "PASS host declines private HTTP/S grants, event sockets and private callback requests",
            flush=True,
        )


async def recover(owner, guest, public, wallet, user, path, spec):
    update = dict(
        spec,
        username="tea",
        zaps=False,
        min=1.25,
        max=1.25,
        currency="USD",
        webhook_url="https://unapproved.example.org/private",
        success_url="https://shop.example/thanks",
    )
    accepted(await guest.put(path, json=update))
    retired = accepted(await public.get("/.well-known/lnurlp/coffee"))
    assert retired.get("status") == "ERROR" and "callback" not in retired
    # Core dispatches the username only. Pass optional order data through the
    # direct Pay Links endpoint, never through an untrusted alias override.
    native = accepted(await public.get("/.well-known/lnurlp/tea"))
    assert native["minSendable"] == native["maxSendable"] == 1250000
    info = accepted(
        await public.get(EXT + "/well-known/tea", params={"webhook_data": "order 18"})
    )
    assert info["minSendable"] == info["maxSendable"] == 1250000
    assert "webhook_data=order" in info["callback"]
    for amount in (1243000, 1263000):
        assert (
            accepted(await public.get(info["callback"] + "&amount=" + str(amount)))[
                "status"
            ]
            == "ERROR"
        )
    action = accepted(await public.get(info["callback"] + "&amount=1250000"))
    assert action["successAction"]["url"] == update["success_url"]
    missed = AsyncMock()
    with patch("lnbits.app.dispatch_wasm_invoice_paid", missed):
        accepted(
            await public.post(
                "/api/v1/payments",
                headers={"X-Api-Key": wallet["adminkey"]},
                json={"out": True, "bolt11": action["pr"]},
            )
        )
        async with asyncio.timeout(10):
            while not missed.await_count:
                await asyncio.sleep(0.05)
    await run("reconcile", user["id"])
    assert len(await rows("sessions", sha256s(user["id"]), state="paid")) == 2
    await run("sign-receipts")
    try:
        await run("send-hooks")
    except (PermissionError, ValueError):
        pass
    assert len(await rows("deliveries", state="uncertain", kind="hook")) == 1
    await run("send-hooks")
    assert len(events) == len(hooks) == 1
    print(
        "PASS fiat tolerance, changed address, recovered missed event, blocked unapproved webhook",
        flush=True,
    )
