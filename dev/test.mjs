import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const {
  BASE_URL: base,
  ADMIN_TOKEN: owner,
  LNBITS_CORE_PATH: core,
  LNURLP_SOURCE: original
} = process.env
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(base))
const require = createRequire(core + '/package.json')
const {chromium} = require('playwright')
const zx = require('zxing-wasm/reader')
zx.setZXingModuleOverrides({
  wasmBinary: readFileSync(
    require.resolve('zxing-wasm/reader/zxing_reader.wasm')
  )
})
async function decode(image) {
  const [qr] = await zx.readBarcodesFromImageFile(
    new Blob([image], {type: 'image/png'})
  )
  assert.ok(qr?.text, 'QR unreadable')
  return qr.text
}
const browser = await chromium.launch()
try {
  for (const [width, height] of [
    [1440, 960],
    [390, 844]
  ]) {
    for (const dark of [false, true]) {
      for (const legacy of original ? [true, false] : [false]) {
        const context = await browser.newContext({
          viewport: {width, height},
          timezoneId: 'UTC'
        })
        const page = await context.newPage()
        const name =
          (legacy ? 'lnurlp' : 'paylinks') +
          '-' +
          width +
          (dark ? '-dark' : '-light')
        let step = 'setup'
        const errors = []
        page.on('pageerror', e => errors.push(e.name))
        page.on('console', m => {
          if (m.type() === 'error' || /content security policy/i.test(m.text()))
            errors.push(
              m
                .text()
                .split('?')[0]
                .replace(/[a-z0-9_=-]{16,}/gi, '[redacted]')
                .slice(0, 120)
            )
        })
        page.setDefaultTimeout(18000)
        const ui = legacy
          ? page
          : page.frameLocator('iframe.wasm-extension-frame')
        const button = (name, root = ui) =>
          root.getByRole('button', {name, exact: true})
        async function shot(label, selectors) {
          await page.waitForTimeout(380)
          await page.screenshot({
            path: 'dist/' + name + '-' + label + '.png',
            fullPage: true,
            mask: selectors ? [ui.locator(selectors)] : [],
            maskColor: '#787680'
          })
        }
        try {
          await page.addInitScript(() => {
            if (window === window.top && location.protocol === 'http:')
              localStorage.setItem('lnbits.disclaimerShown', 'true')
          })
          if (!legacy && width === 390 && dark)
            await page.addInitScript(() => {
              window.NDEFReader = class {
                async write({records}) {
                  window.testTag = records
                }
              }
            })
          await context.addCookies([
            {name: 'cookie_access_token', value: owner, url: base},
            {name: 'is_lnbits_user_authorized', value: 'true', url: base}
          ])
          step = 'admin'
          await page.goto(
            base + (legacy ? '/lnurlp/' : '/ext/paylinks') + '?dark=' + dark
          )
          await ui.getByText('Coffee', {exact: true}).first().waitFor()
          await ui
            .locator(dark ? 'body.body--dark' : 'body.body--light')
            .waitFor()

          await shot('admin')
          if (!legacy) {
            step = 'inspect link'
            await button('View Link').first().click()
            await ui.locator('.q-dialog .qrcode__wrapper svg').waitFor()
            await button('Close').click()
          }
          step = 'form'
          await button('New pay link').click()
          await ui.getByText('Wallet *', {exact: true}).waitFor()
          await shot('form')
          if (!legacy) {
            const form = ui.locator('.q-dialog')
            await form.locator('.q-select').first().click()
            await ui
              .locator('.q-item')
              .filter({hasText: /^LNbits wallet$/})
              .first()
              .click()
            await form.locator('input[type="text"]').first().fill('Cake')
            await form.locator('input[type="number"]').first().fill('75')
            await button('Create pay link', form).click()
            step = 'edit'
            const row = ui.locator('tbody tr').filter({hasText: 'Cake'})
            await button('Update', row).click()
            await form.locator('input[type="text"]').first().fill('Tea')
            await button('Update pay link', form).click()
            const updated = ui.locator('tbody tr').filter({hasText: 'Tea'})
            await button('Delete', updated).click()
            await button('OK').click()
            await updated.waitFor({state: 'hidden'})
            await button('Settings').click()
            assert.equal(
              await form.locator('input[type=password]').inputValue(),
              ''
            )
            await button('Cancel').click()
            assert.deepEqual(errors, [])
          }
          await page.goto('about:blank')
          await context.clearCookies()
          step = 'public'
          const url = legacy
            ? base + '/lnurlp/link/' + process.env.OLD_ID
            : base + '/ext/paylinks/link/' + process.env.NEW_ID
          await page.goto(url + '?dark=' + dark)
          const qr = ui.locator('.qrcode__wrapper svg').first()
          await qr.waitFor()
          await shot('public')
          if (!legacy) {
            const payload = 'lightning:' + process.env.NEW_CODE.toUpperCase()
            assert.ok((await decode(await qr.screenshot())) === payload)
            await ui.getByRole('tab', {name: /lud17/i}).click()
            assert.ok(
              (await decode(await qr.screenshot())) ===
                'lnurlp://pay.example/api/v1/ext/paylinks/lnurl/' +
                  process.env.NEW_ID
            )
            await ui.getByRole('tab', {name: /bech32/i}).click()
            if (width === 390 && dark) {
              await button('Write NFC tag').click()
              assert.ok(
                await qr.evaluate(
                  (_, value) =>
                    window.testTag?.[0]?.recordType === 'url' &&
                    window.testTag?.[0]?.data === value,
                  payload
                )
              )
            }
            await button('Save SVG').click()
            await ui.locator('img[alt="Payment QR"]').waitFor()
            await button('Close').click()
            if (width === 1440 && !dark) {
              await page.goto(url.replace('/link/', '/print/'))
              step = 'print'
              await button('Print QR').click()
              await page.getByText('Print QR labels (1)?').waitFor()
              await button('OK', page).click()
              const preview = page.frameLocator(
                'iframe[title="QR label print preview"]'
              )
              await preview.locator('svg').waitFor()
              const printed = await preview
                .locator('svg')
                .evaluate(node => new XMLSerializer().serializeToString(node))
              const proof = await context.newPage()
              const source =
                'data:image/svg+xml;base64,' +
                Buffer.from(printed).toString('base64')
              await proof.setContent(
                '<img width="720" height="720" src="' + source + '">'
              )
              assert.ok(
                (await decode(await proof.locator('img').screenshot())) ===
                  payload
              )
              await proof.close()
            }
            assert.deepEqual(errors, [])
          }
          console.log('PASS', name)
        } catch (e) {
          console.warn(
            'action',
            e.message
              .split('\n')
              .slice(0, 3)
              .join(' ')
              .split('?')[0]
              .replace(/[a-z0-9_=-]{16,}/gi, '[redacted]')
              .slice(0, 180)
          )
          throw new Error(
            name + ' ' + step + ' ' + e.name + ' ' + errors.join(',')
          )
        } finally {
          await context.close()
        }
      }
    }
  }
} finally {
  await browser.close()
}
