const {request, call, followTheme} = window.paylinksBridge
const base = new URL(location.href).origin

const notify = message => Quasar.Notify.create({type: 'positive', message})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed.'
  })
const open = url => request({action: 'navigation.open_new_tab', url})
async function printPaymentCode(value) {
  const root = document.createElement('div')
  const image = document.createElement('img')
  try {
    Vue.render(
      Vue.h(QrcodeVue.QrcodeCanvas, {
        value,
        size: 640,
        margin: 4,
        level: 'Q',
        imageSettings: {src: printLogo, width: 72, height: 80, excavate: true}
      }),
      root
    )
    await root.querySelector('img').decode()
    image.src = root.querySelector('canvas').toDataURL('image/png')
  } finally {
    Vue.render(null, root)
  }
  image.alt = 'Payment QR'
  image.style.cssText =
    'width: 100%; max-width: 450px; height: auto; margin: auto'
  root.style.cssText = 'display: flex; height: 95vh; break-inside: avoid'
  root.append(image)
  return request({action: 'ui.print_document', html: root.outerHTML})
}

async function copy(value) {
  try {
    await Quasar.copyToClipboard(value)
    notify('Copied to clipboard!')
  } catch {
    Quasar.Dialog.create({
      title: 'Copy this value',
      prompt: {model: value, type: 'textarea', readonly: true}
    })
  }
}

const code = {
  render: codeView,
  props: {link: Object},
  computed: {
    value() {
      return this.tab === 'bech32'
        ? 'lightning:' + this.link.lnurl.toUpperCase()
        : this.link.url.replace(/^https?:/, 'lnurlp:')
    }
  },
  data: () => ({
    tab: 'bech32',
    preview: false,
    image: '',
    nfc: 'NDEFReader' in window
  }),
  methods: {
    copy,
    printCode() {
      return printPaymentCode(this.value)
    },
    saveImage() {
      const node = this.$el.querySelector('svg').cloneNode(true)
      node.removeAttribute('class')
      this.image =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(new XMLSerializer().serializeToString(node))
      this.preview = true
    },
    async writeTag() {
      try {
        await new NDEFReader().write({
          records: [{recordType: 'url', data: this.value, lang: 'en'}]
        })
        notify('NFC tag written.')
      } catch {
        Quasar.Dialog.create({
          title: 'NFC unavailable',
          message: 'Write this URL with your device’s NFC utility.',
          prompt: {model: this.value, type: 'textarea', readonly: true}
        })
      }
    }
  }
}

// Pay Links interface and language strings adapted from LNURLp, © 2023 LNbits.
const locales = {}
locales.en = {
  lnurlp: {
    new_pay_link: 'New pay link',
    pay_links: 'Pay links',
    shareable_page: 'Shareable Page',
    view_link: 'View Link',
    wallet_col: 'Wallet',
    username: 'Username',
    no_username: 'None',
    extension_title: 'LNURL-pay extension',
    api_info: 'API info',
    swagger_api: 'Swagger API',
    list_pay_links: 'List pay links',
    get_pay_link: 'Get a pay link',
    create_a_pay_link: 'Create a pay link',
    update_a_pay_link: 'Update a pay link',
    delete_a_pay_link: 'Delete a pay link',
    powered_by_lnurl: 'Powered by LNURL',
    https_warning: 'WARNING: LNURL must be used over https or TOR',
    lnurl_description:
      'LNURL is a range of lightning-network standards that allow us to use lightning-network differently. An LNURL-pay is a link that wallets use to fetch an invoice from a server on-demand. The link or QR code is fixed, but each time it is read by a compatible wallet a new QR code is issued by the service. It can be used to activate machines without them having to maintain an electronic screen to generate and show invoices locally, or to sell any predefined good or service automatically.',
    lnurl_exploring:
      'Exploring LNURL and finding use cases, is really helping inform lightning protocol development, rather than the protocol dictating how lightning-network should be engaged with.',
    lnurl_more_info: 'Check {link} for further information.',
    lnbits_pay_link: 'LNbits LNURL-pay link',
    pay_with_wallet: 'Use an LNURL compatible bitcoin wallet to pay.',
    webhook_to: 'Webhook to',
    on_success_message: "On success, show message '{message}'",
    on_success_and_url: "and URL '{url}'",
    comment_chars_allowed: '{chars}-char comment allowed',
    wallet_label: 'Wallet *',
    item_description: 'Item description *',
    lightning_address: 'Lightning Address',
    amount_label: 'Amount *',
    min_label: 'Min *',
    max_label: 'Max *',
    approx_sats: 'approx. {sats} sat',
    fixed_amount: 'Fixed amount',
    currency_hint: 'Converted to satoshis at each payment.',
    currency_rate: 'Currently 1 {currency} = {rate} sat',
    advanced_options: 'Advanced options',
    lud11_title: 'LUD-11: Disposable and storeable payRequests.',
    disposable_label: 'If enabled, the LNURL will not be stored (default).',
    lnurl_section: 'LNURL',
    comment_chars_label: 'Comment maximum characters',
    comment_chars_hint: 'Allow the payer to attach a comment.',
    webhook_url_label: 'Webhook URL (optional)',
    webhook_url_hint:
      'A URL to be called whenever this link receives a payment.',
    webhook_headers_label: 'Webhook headers (optional)',
    webhook_headers_hint:
      'Custom data as JSON string, send headers along with the webhook.',
    webhook_body_label: 'Webhook custom data (optional)',
    webhook_body_hint:
      "Custom data as JSON string, will get posted along with webhook 'body' field.",
    success_text_label: 'Success message (optional)',
    success_text_hint:
      'Will be shown to the user in his wallet after a successful payment.',
    success_url_label: 'Success URL (optional)',
    success_url_hint:
      'Link will be shown to the sender after a successful payment.',
    nostr_section: 'Nostr',
    enable_zaps: 'Enable nostr zaps',
    update_pay_link: 'Update pay link',
    create_pay_link: 'Create pay link',
    id_label: 'ID:',
    amount_label_colon: 'Amount:',
    currency_price: '{currency} price:',
    loading: 'Loading...',
    accepts_comments: 'Accepts comments:',
    dispatches_webhook: 'Dispatches webhook to:',
    on_success_label: 'On success:',
    lightning_address_label: 'Lightning Address:',
    copy_link: 'Copy sharable link',
    delete_confirm: 'Are you sure you want to delete this pay link?',
    characters: '{count} characters',
    no_comments: 'no',
    webhook_nowhere: 'nowhere',
    success_display: 'Display message "{text}"',
    success_and_url: ' and URL "{url}"',
    do_nothing: 'do nothing'
  }
}
locales.es = {
  lnurlp: {
    new_pay_link: 'Nuevo enlace de pago',
    pay_links: 'Enlaces de pago',
    shareable_page: 'Página compartible',
    view_link: 'Ver enlace',
    wallet_col: 'Cartera',
    username: 'Nombre de usuario',
    no_username: 'Ninguno',
    extension_title: 'Extensión LNURL-Pay',
    api_info: 'Info de API',
    swagger_api: 'Swagger API',
    list_pay_links: 'Listar enlaces de pago',
    get_pay_link: 'Obtener enlace de pago',
    create_a_pay_link: 'Crear enlace de pago',
    update_a_pay_link: 'Actualizar enlace de pago',
    delete_a_pay_link: 'Eliminar enlace de pago',
    powered_by_lnurl: 'Desarrollado con LNURL',
    https_warning: 'ADVERTENCIA: LNURL debe usarse sobre HTTPS o TOR',
    lnurl_description:
      'LNURL es un conjunto de estándares de la red Lightning que nos permite usar la red Lightning de diferentes maneras. Un LNURL-Pay es un enlace que las carteras usan para obtener una factura del servidor bajo demanda. El enlace o código QR es fijo, pero cada vez que lo lee una cartera compatible, el servicio emite un nuevo código QR. Puede utilizarse para activar máquinas sin necesidad de mantener una pantalla electrónica para generar facturas localmente, o para vender bienes o servicios predefinidos de forma automática.',
    lnurl_exploring:
      'Explorar LNURL y encontrar casos de uso está ayudando a informar el desarrollo del protocolo Lightning, en lugar de que el protocolo dicte cómo interactuar con la red Lightning.',
    lnurl_more_info: 'Consulte {link} para obtener más información.',
    lnbits_pay_link: 'Enlace LNURL-Pay de LNbits',
    pay_with_wallet: 'Use una cartera bitcoin compatible con LNURL para pagar.',
    webhook_to: 'Webhook a',
    on_success_message: "Al completar, mostrar mensaje '{message}'",
    on_success_and_url: "y URL '{url}'",
    comment_chars_allowed: 'Comentario de {chars} caracteres permitido',
    wallet_label: 'Cartera *',
    item_description: 'Descripción del artículo *',
    lightning_address: 'Dirección Lightning',
    amount_label: 'Monto *',
    min_label: 'Mín *',
    max_label: 'Máx *',
    approx_sats: 'aprox. {sats} sat',
    fixed_amount: 'Monto fijo',
    currency_hint: 'Convertido a satoshis en cada pago.',
    currency_rate: 'Actualmente 1 {currency} = {rate} sat',
    advanced_options: 'Opciones avanzadas',
    lud11_title: 'LUD-11: Solicitudes de pago desechables y almacenables.',
    disposable_label:
      'Si está activado, la LNURL no se almacenará (predeterminado).',
    lnurl_section: 'LNURL',
    comment_chars_label: 'Máximo de caracteres para comentario',
    comment_chars_hint: 'Permite al pagador adjuntar un comentario.',
    webhook_url_label: 'URL del Webhook (opcional)',
    webhook_url_hint:
      'Una URL que se llamará cada vez que este enlace reciba un pago.',
    webhook_headers_label: 'Encabezados del Webhook (opcional)',
    webhook_headers_hint:
      'Datos personalizados en formato JSON, se envían junto con el webhook.',
    webhook_body_label: 'Datos personalizados del Webhook (opcional)',
    webhook_body_hint:
      "Datos personalizados en formato JSON, se enviarán junto con el campo 'body' del webhook.",
    success_text_label: 'Mensaje de éxito (opcional)',
    success_text_hint:
      'Se mostrará al usuario en su cartera tras un pago exitoso.',
    success_url_label: 'URL de éxito (opcional)',
    success_url_hint:
      'El enlace se mostrará al remitente tras un pago exitoso.',
    nostr_section: 'Nostr',
    enable_zaps: 'Activar zaps de Nostr',
    update_pay_link: 'Actualizar enlace de pago',
    create_pay_link: 'Crear enlace de pago',
    id_label: 'ID:',
    amount_label_colon: 'Monto:',
    currency_price: 'Precio en {currency}:',
    loading: 'Cargando...',
    accepts_comments: 'Acepta comentarios:',
    dispatches_webhook: 'Envía webhook a:',
    on_success_label: 'Al completar:',
    lightning_address_label: 'Dirección Lightning:',
    copy_link: 'Copiar enlace compartible',
    delete_confirm: '¿Está seguro de que desea eliminar este enlace de pago?',
    characters: '{count} caracteres',
    no_comments: 'no',
    webhook_nowhere: 'ninguna parte',
    success_display: 'Mostrar mensaje "{text}"',
    success_and_url: ' y URL "{url}"',
    do_nothing: 'no hacer nada'
  }
}
locales.de = {
  lnurlp: {
    new_pay_link: 'Neuer Zahlungslink',
    pay_links: 'Zahlungslinks',
    shareable_page: 'Teilbare Seite',
    view_link: 'Link anzeigen',
    wallet_col: 'Wallet',
    username: 'Benutzername',
    no_username: 'Keiner',
    extension_title: 'LNURL-Pay Erweiterung',
    api_info: 'API-Info',
    swagger_api: 'Swagger API',
    list_pay_links: 'Zahlungslinks auflisten',
    get_pay_link: 'Zahlungslink abrufen',
    create_a_pay_link: 'Zahlungslink erstellen',
    update_a_pay_link: 'Zahlungslink aktualisieren',
    delete_a_pay_link: 'Zahlungslink löschen',
    powered_by_lnurl: 'Unterstützt von LNURL',
    https_warning: 'WARNUNG: LNURL muss über HTTPS oder TOR verwendet werden',
    lnurl_description:
      'LNURL ist eine Reihe von Lightning-Network-Standards, die es uns ermöglichen, das Lightning-Netzwerk auf neue Weise zu nutzen. Ein LNURL-Pay ist ein Link, den Wallets verwenden, um bei Bedarf eine Rechnung vom Server abzurufen. Der Link oder QR-Code ist fest, aber jedes Mal, wenn er von einer kompatiblen Wallet gelesen wird, gibt der Dienst einen neuen QR-Code aus. Er kann verwendet werden, um Maschinen zu aktivieren, ohne dass diese einen elektronischen Bildschirm zur lokalen Rechnungserstellung benötigen, oder um vordefinierten Waren oder Dienstleistungen automatisch zu verkaufen.',
    lnurl_exploring:
      'Das Erkunden von LNURL und das Finden von Anwendungsfällen hilft dabei, die Entwicklung des Lightning-Protokolls zu informieren, anstatt dass das Protokoll vorschreibt, wie mit dem Lightning-Netzwerk interagiert werden soll.',
    lnurl_more_info: 'Weitere Informationen finden Sie unter {link}.',
    lnbits_pay_link: 'LNbits LNURL-Pay Link',
    pay_with_wallet:
      'Verwenden Sie eine LNURL-kompatible Bitcoin-Wallet zum Bezahlen.',
    webhook_to: 'Webhook an',
    on_success_message: "Bei Erfolg, Nachricht anzeigen '{message}'",
    on_success_and_url: "und URL '{url}'",
    comment_chars_allowed: '{chars}-Zeichen Kommentar erlaubt',
    wallet_label: 'Wallet *',
    item_description: 'Artikelbeschreibung *',
    lightning_address: 'Lightning-Adresse',
    amount_label: 'Betrag *',
    min_label: 'Min *',
    max_label: 'Max *',
    approx_sats: 'ca. {sats} sat',
    fixed_amount: 'Fester Betrag',
    currency_hint: 'Bei jeder Zahlung in Satoshis umgerechnet.',
    currency_rate: 'Aktuell 1 {currency} = {rate} sat',
    advanced_options: 'Erweiterte Optionen',
    lud11_title: 'LUD-11: Einmalige und speicherbare Zahlungsanfragen.',
    disposable_label:
      'Falls aktiviert, wird die LNURL nicht gespeichert (Standard).',
    lnurl_section: 'LNURL',
    comment_chars_label: 'Maximale Kommentarzeichen',
    comment_chars_hint: 'Erlaubt dem Zahler, einen Kommentar anzuhängen.',
    webhook_url_label: 'Webhook-URL (optional)',
    webhook_url_hint:
      'Eine URL, die bei jeder Zahlung über diesen Link aufgerufen wird.',
    webhook_headers_label: 'Webhook-Header (optional)',
    webhook_headers_hint:
      'Benutzerdefinierte Daten als JSON-String, werden zusammen mit dem Webhook gesendet.',
    webhook_body_label: 'Webhook benutzerdefinierte Daten (optional)',
    webhook_body_hint:
      "Benutzerdefinierte Daten als JSON-String, werden zusammen mit dem 'body'-Feld des Webhooks gesendet.",
    success_text_label: 'Erfolgsmeldung (optional)',
    success_text_hint:
      'Wird dem Nutzer in seiner Wallet nach einer erfolgreichen Zahlung angezeigt.',
    success_url_label: 'Erfolgs-URL (optional)',
    success_url_hint:
      'Link wird dem Absender nach einer erfolgreichen Zahlung angezeigt.',
    nostr_section: 'Nostr',
    enable_zaps: 'Nostr-Zaps aktivieren',
    update_pay_link: 'Zahlungslink aktualisieren',
    create_pay_link: 'Zahlungslink erstellen',
    id_label: 'ID:',
    amount_label_colon: 'Betrag:',
    currency_price: '{currency}-Preis:',
    loading: 'Laden...',
    accepts_comments: 'Kommentare akzeptiert:',
    dispatches_webhook: 'Webhook gesendet an:',
    on_success_label: 'Bei Erfolg:',
    lightning_address_label: 'Lightning-Adresse:',
    copy_link: 'Teilbaren Link kopieren',
    delete_confirm: 'Möchten Sie diesen Zahlungslink wirklich löschen?',
    characters: '{count} Zeichen',
    no_comments: 'nein',
    webhook_nowhere: 'nirgendwo',
    success_display: 'Nachricht anzeigen: "{text}"',
    success_and_url: ' und URL "{url}"',
    do_nothing: 'nichts tun'
  }
}

const empty = () => ({
  show: false,
  fixedAmount: true,
  data: {disposable: true, zaps: false, clearHook: false}
})
const admin = {
  render: adminView,
  computed: {
    payLinksColumns() {
      return [
        {
          name: 'created_at',
          label: this.$t('created_at'),
          align: 'left',
          field: 'created_at',
          sortable: true
        },
        {
          name: 'wallet_name',
          label: this.$t('lnurlp.wallet_col'),
          align: 'left',
          field: 'wallet_name',
          sortable: true
        },
        {
          name: 'description',
          label: this.$t('description'),
          align: 'left',
          field: 'description',
          sortable: true
        },
        {
          name: 'amount',
          label: this.$t('amount'),
          align: 'left',
          field: 'min',
          sortable: true,
          format: (_, row) => {
            const min = row.min
            const max = row.max
            if (min === max) return `${min}`
            return `${min} - ${max}`
          }
        },
        {
          name: 'currency',
          label: this.$t('currency'),
          align: 'left',
          field: 'currency',
          sortable: true,
          format: val => val ?? 'sat'
        },
        {
          name: 'username',
          label: this.$t('lnurlp.username'),
          align: 'left',
          field: 'username',
          sortable: true,
          format: val => val ?? this.$t('lnurlp.no_username'),
          classes: val => (val ? 'text-normal' : 'text-grey')
        }
      ]
    }
  },

  data: () => ({
    payLinks: [],
    wallets: [],
    currencies: [],
    payLinksFilter: '',
    fiatRates: {},
    domain: new URL(location.href).host,
    payLinksTable: {pagination: {rowsPerPage: 10}},
    formDialog: empty(),
    qrCodeDialog: {show: false, data: null},
    settingsOpen: false,
    newKey: '',
    publicKey: '',
    saving: false,
    apiRoutes: [
      'GET /api/v1/ext/paylinks/links',
      'POST /api/v1/ext/paylinks/links',
      'GET /api/v1/ext/paylinks/links/{id}',
      'PUT /api/v1/ext/paylinks/links/{id}',
      'DELETE /api/v1/ext/paylinks/links/{id}'
    ]
  }),
  methods: {
    copy,
    open,
    docs() {
      return open(base + '/docs#/paylinks')
    },
    lnaddress(link) {
      return link.username + '@' + (link.domain || this.domain)
    },
    mapPayLink(link) {
      const wallet = this.wallets.find(w => w.value === link.wallet)
      return {
        ...link,
        created_at: new Date(link.created_at * 1000)
          .toISOString()
          .slice(0, 16)
          .replace('T', ' '),
        wallet_name: wallet?.label || 'Unavailable',
        min: link.min / link.fiat_base_multiplier,
        max: link.max / link.fiat_base_multiplier,
        pay_url: base + '/ext/paylinks/link/' + link.id
      }
    },
    async getPayLinks() {
      this.payLinks = (await call('/links?all_wallets=true')).map(
        this.mapPayLink
      )
    },
    closeFormDialog() {
      this.formDialog = empty()
    },
    openQrCodeDialog(linkId) {
      var link = this.payLinks.find(l => l.id === linkId)
      if (link.currency) this.updateFiatRate(link.currency)

      this.qrCodeDialog.data = {
        id: link.id,
        amount:
          (link.min === link.max ? link.min : `${link.min} - ${link.max}`) +
          ' ' +
          (link.currency || 'sat'),
        currency: link.currency,
        comments: link.comment_chars
          ? this.$t('lnurlp.characters', {count: link.comment_chars})
          : this.$t('lnurlp.no_comments'),
        webhook: link.webhook_configured
          ? 'Configured'
          : this.$t('lnurlp.webhook_nowhere'),
        success:
          link.success_text || link.success_url
            ? this.$t('lnurlp.success_display', {text: link.success_text}) +
              (link.success_url
                ? this.$t('lnurlp.success_and_url', {url: link.success_url})
                : '')
            : this.$t('lnurlp.do_nothing'),
        lnurl: link.lnurl,
        url: link.url,
        domain: link.domain,
        pay_url: link.pay_url,
        print_url: link.print_url,
        username: link.username
      }

      this.qrCodeDialog.show = true
    },
    openUpdateDialog(linkId) {
      const link = this.payLinks.find(l => l.id === linkId)
      if (link.currency) this.updateFiatRate(link.currency)

      this.formDialog.data = {...link, clearHook: false}
      this.formDialog.show = true
      this.formDialog.fixedAmount =
        this.formDialog.data.min === this.formDialog.data.max
    },
    async sendFormData() {
      if (this.saving) return
      this.saving = true
      try {
        const data = {...this.formDialog.data, base_url: base}
        if (this.formDialog.fixedAmount) data.max = data.min
        if (!data.currency || data.currency === 'satoshis') data.currency = null
        if (data.currency && !data.fiat_base_multiplier)
          data.fiat_base_multiplier = 100
        if (!data.comment_chars) data.comment_chars = 0
        if (data.clearHook) data.webhook_url = ''
        else if (!data.webhook_url) delete data.webhook_url
        await call(
          '/links' + (data.id ? '/' + data.id : ''),
          data.id ? 'PUT' : 'POST',
          data
        )
        this.formDialog.show = false
        await this.getPayLinks()
      } finally {
        this.saving = false
      }
    },
    deletePayLink(id) {
      Quasar.Dialog.create({
        message: this.$t('lnurlp.delete_confirm'),
        cancel: true
      }).onOk(async () => {
        try {
          await call('/links/' + id, 'DELETE')
          await this.getPayLinks()
        } catch (e) {
          error(e)
        }
      })
    },
    async updateFiatRate(code) {
      if (code && code !== 'satoshis')
        this.fiatRates[code] = (await call('/rate/' + code)).rate
    },
    async showSettings() {
      this.publicKey = (await call('/settings')).nostr_public_key
      this.settingsOpen = true
    },
    async rotate(reset) {
      const action = async () => {
        try {
          await call(
            '/settings',
            reset ? 'DELETE' : 'PUT',
            reset ? null : {nostr_private_key: this.newKey}
          )
          this.settingsOpen = false
          notify('Key rotation queued.')
        } catch {
          error(
            new Error(
              'Only server administrators may rotate a valid signing key.'
            )
          )
        } finally {
          this.newKey = ''
        }
      }
      Quasar.Dialog.create({
        message:
          'Replace the Nostr signing key? Pending zaps for the current identity may remain unsigned.',
        cancel: true
      }).onOk(action)
    }
  },
  async created() {
    const options = await call('/options')
    this.wallets = options.wallets
    this.currencies = ['satoshis', ...options.currencies]
    await call('/settings')
    await this.getPayLinks()
  }
}
function publicPage(context) {
  return {
    render: publicView,
    data: () => ({link: null, error: ''}),
    async created() {
      try {
        this.link = await call(
          '/links/public/' + encodeURIComponent(context.routeParams.link_id)
        )
      } catch {
        this.error = 'Pay link unavailable.'
      }
    }
  }
}
function translate(key, args = {}) {
  const lang = (navigator.language || 'en').split('-')[0]
  const shared = {
    search: 'Search',
    amount: 'Amount',
    created_at: 'Created At',
    currency: 'Currency',
    description: 'Description',
    update: 'Update',
    delete: 'Delete',
    close: 'Close',
    cancel: 'Cancel'
  }
  const field = key.split('.')[1]
  const label =
    shared[key] ||
    locales[lang]?.lnurlp?.[field] ||
    locales.en.lnurlp[field] ||
    key
  return label.replace(/\{(\w+)\}/g, (_, name) => args[name] ?? '')
}
async function start() {
  const context = await request({action: 'context'})
  const app = Vue.createApp(context.public ? publicPage(context) : admin)
  app.use(Quasar, {plugins: {Notify: Quasar.Notify, Dialog: Quasar.Dialog}})
  app.component('qrcode-vue', QrcodeVue.default)
  app.component('pay-code', code)
  app.config.globalProperties.$t = translate
  app.config.errorHandler = error
  await followTheme()
  app.mount('#paylinks')
}
start().catch(e => {
  document.querySelector('#paylinks').textContent = e.message
})
