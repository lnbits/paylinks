const printLogo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALkAAADNCAYAAADkHtGLAAABhGlDQ1BJQ0MgcHJvZmlsZQAAKJF9kT1Iw0AcxV9TpX60ONhBpEOG6mRBVMRRq1CECqFWaNXB5NIvaNKQpLg4Cq4FBz8Wqw4uzro6uAqC4AeIu+Ck6CIl/i8ptIj14Lgf7+497t4BQr3MNKtrHNB020wl4mImuyoGXuFHP3oRQUhmljEnSUl0HF/38PH1LsazOp/7c4TUnMUAn0g8ywzTJt4gnt60Dc77xGFWlFXic+Ixky5I/Mh1xeM3zgWXBZ4ZNtOpeeIwsVhoY6WNWdHUiKeIo6qmU76Q8VjlvMVZK1dZ8578hcGcvrLMdZoRJLCIJUgQoaCKEsqwEaNVJ8VCivbjHfzDrl8il0KuEhg5FlCBBtn1g//B726t/OSElxSMA90vjvMxAgR2gUbNcb6PHadxAvifgSu95a/UgZlP0mstLXoEDGwDF9ctTdkDLneAoSdDNmVX8tMU8nng/Yy+KQsM3gJ9a15vzX2cPgBp6ip5AxwcAqMFyl7v8O6e9t7+PdPs7wcWuHKCu7dJRwAAAAZiS0dEAP8A/wD/oL2nkwAAAAlwSFlzAAAuIwAALiMBeKU/dgAAAAd0SU1FB+kDCwkdBwPn3wsAAAAZdEVYdENvbW1lbnQAQ3JlYXRlZCB3aXRoIEdJTVBXgQ4XAAAEA0lEQVR42u3dTWtTXRiG0b1bRQpyxIGNDhz4S/zxTh0UBBEVnTnQiYojwTwOKhJjcj6Sk6bZz1oT2/gSjbnO3Z1IfUsBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgWM34oD89/xrn385KiZUbY+3Hvo83fT50+6Geqdrz+aaPt9329+MopZby82JZnr542EQfd1Je2st6HWP0BL5r5IcIvc5wn7FyP7Xn58v1n00rgaeNvC5LKcsJK74t3BgZ177LHTvGHwNfqzeFH6UsrrqmvsInXfIy7ahyjCNKjLgAYubFH7ooRH6ikc+53nG4RqIv7m2B157HkOjVWN7jyj4vMMfGvO/C17UPoyf+ocBXP+9Z/MWrroq8BTEx7L6o48C/z4ELYD3+GAq87wvcRTT5dOc9roxY8LpP0HP1Uifcf/03+sHg137uycsHVeTNRF63nsknh33o8YsJ8ceE4NcCj3vR7NPtuFKu//5jyovL2Y8eY5Z76P7qhOA3rPvjqwdV5A1GXsdEGDNHvO/91B2iXw9+bd0Xb7qm32tJ++5KHXj35KhHlKm/9oijy3+31+3v2Ii8wePKwY4oc630zEeX1dvirsjbjXyuY8qcF8NcF0GMCP7P7YvXXRV5liU/1hn8EEeVnqhvxZFL5EeIJW5p1HMcVXrW/fJ9V0WeLfZTCXvXo8rKfxPnltxx5RgXVb254BdvuyrybAseNxDxMS+ClbN5nOV6unMfV/YNM478e6273cfiXVdFnvm4ckpn9B2iv/zQpfu+Xkt+amHv+6IzIWfyUw97QvBRRU60/bgWCY8qlrz1uFcfYuLji78MSiLripdSypnAE0j+IjRl5DVyPd7LxCuee8kROY2s+MeuihyBixxEDiK/dRK8u+KoYskROVZc5CByrLjIEbjIQeQgckcVRI7IseIiB5FjxUUOIseKi1zgiByRg8hxVBE5iBwrLnIQOVZc5CByK55Xyj+4z8++h6c+z0VlyXFcAZHjqCJyOC7/H88b8OjXj73v48v5fStuyUHkJFxxkdN84CLHcQUrLnIQOVZc5CByrLjIEbjIcVzBioscgYscRI4VFzmI3KJ5zLtL+51Bh3jS/VMXlhwrbslbdVPfnylwS47IcUwROYgcKy5yEDlWXOQIXOQgcisuchA5VlzkIHKsuMgRuMhB5FYckQtc5CByrLjIQeRYcZGDyK04IgeRW3GRI3CRg8ix4iIHkVtxRC5wRI7IseIiB5FjxUUOIseKi1zgiBxEbsVFjsBFDiLHioscRG7FETmI3IojcoGLHESOFRc5iNyKI3IQuRVH5AJH5IgcKy5yEDlWXOQg8tNUrbjIHVMAAAAAAAAAAAAAAAAAAABowW+LETPnOSWEZQAAAABJRU5ErkJggg=='
const adminView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-7 q-gutter-y-md" }
const _hoisted_3 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_4 = { class: "col" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = { class: "col q-ml-lg" }
const _hoisted_7 = ["textContent"]
const _hoisted_8 = ["textContent"]
const _hoisted_9 = ["textContent"]
const _hoisted_10 = ["textContent"]
const _hoisted_11 = ["textContent"]
const _hoisted_12 = ["textContent"]
const _hoisted_13 = ["textContent"]
const _hoisted_14 = ["textContent"]
const _hoisted_15 = ["textContent"]
const _hoisted_16 = { class: "col-12 col-md-5 q-gutter-y-md" }
const _hoisted_17 = ["textContent"]
const _hoisted_18 = ["textContent"]
const _hoisted_19 = ["textContent"]
const _hoisted_20 = ["textContent"]
const _hoisted_21 = { class: "q-gutter-md" }
const _hoisted_22 = { class: "row" }
const _hoisted_23 = { class: "col" }
const _hoisted_24 = { class: "col" }
const _hoisted_25 = { class: "row q-col-gutter-sm q-mx-sm" }
const _hoisted_26 = { class: "row q-col-gutter-sm" }
const _hoisted_27 = { class: "col" }
const _hoisted_28 = { class: "col" }
const _hoisted_29 = ["textContent"]
const _hoisted_30 = { class: "row" }
const _hoisted_31 = { class: "col-12" }
const _hoisted_32 = ["textContent"]
const _hoisted_33 = { class: "row" }
const _hoisted_34 = { class: "col-12" }
const _hoisted_35 = { class: "row" }
const _hoisted_36 = { class: "col-12" }
const _hoisted_37 = {
  key: 1,
  class: "text-caption"
}
const _hoisted_38 = {
  key: 2,
  class: "row"
}
const _hoisted_39 = { class: "col-12" }
const _hoisted_40 = { class: "col-12" }
const _hoisted_41 = { class: "row" }
const _hoisted_42 = { class: "col-12" }
const _hoisted_43 = { class: "row" }
const _hoisted_44 = { class: "col-12" }
const _hoisted_45 = ["textContent"]
const _hoisted_46 = { class: "row" }
const _hoisted_47 = { class: "col-12" }
const _hoisted_48 = { class: "row q-mt-lg" }
const _hoisted_49 = { style: {"word-break":"break-all"} }
const _hoisted_50 = ["textContent"]
const _hoisted_51 = ["textContent"]
const _hoisted_52 = ["textContent"]
const _hoisted_53 = ["textContent"]
const _hoisted_54 = { key: 0 }
const _hoisted_55 = ["textContent"]
const _hoisted_56 = ["textContent"]
const _hoisted_57 = ["textContent"]
const _hoisted_58 = ["textContent"]
const _hoisted_59 = ["textContent"]
const _hoisted_60 = ["textContent"]
const _hoisted_61 = ["textContent"]
const _hoisted_62 = ["textContent"]
const _hoisted_63 = ["textContent"]
const _hoisted_64 = { key: 1 }
const _hoisted_65 = ["textContent"]
const _hoisted_66 = ["textContent"]
const _hoisted_67 = { class: "row q-mt-lg q-gutter-sm" }
const _hoisted_68 = ["textContent"]
const _hoisted_69 = { class: "row q-gutter-x-sm" }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_pay_code = _resolveComponent("pay-code")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_popup_proxy = _resolveComponent("q-popup-proxy")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                label: _ctx.$t('lnurlp.new_pay_link'),
                onClick: $event => (_ctx.formDialog.show = true)
              }, null, 8 /* PROPS */, ["label", "onClick"]),
              _createVNode(_component_q_btn, {
                unelevated: "",
                class: "float-right",
                color: "primary",
                icon: "settings",
                "aria-label": "Settings",
                onClick: _ctx.showSettings
              }, null, 8 /* PROPS */, ["onClick"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                _createElementVNode("div", _hoisted_4, [
                  _createElementVNode("h5", {
                    class: "text-subtitle1 q-my-none",
                    textContent: _toDisplayString(_ctx.$t('lnurlp.pay_links'))
                  }, null, 8 /* PROPS */, _hoisted_5)
                ]),
                _createElementVNode("div", _hoisted_6, [
                  _createVNode(_component_q_input, {
                    borderless: "",
                    dense: "",
                    debounce: "300",
                    modelValue: _ctx.payLinksFilter,
                    "onUpdate:modelValue": $event => ((_ctx.payLinksFilter) = $event),
                    placeholder: _ctx.$t('search')
                  }, {
                    append: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "search" })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ])
              ]),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.payLinks,
                columns: _ctx.payLinksColumns,
                "row-key": "id",
                filter: _ctx.payLinksFilter,
                pagination: _ctx.payLinksTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.payLinksTable.pagination) = $event)
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, {
                    class: "text-left",
                    props: props
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString(col.label)
                            }, null, 8 /* PROPS */, _hoisted_7)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */)),
                      _createVNode(_component_q_th, { "auto-width": "" })
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "launch",
                            color: _ctx.$q.dark.isActive ? 'grey-7' : 'grey-5',
                            "aria-label": "Shareable Page",
                            onClick: $event => (_ctx.open(props.row.pay_url)),
                            class: "q-ml-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.$t('lnurlp.shareable_page'))
                                  }, null, 8 /* PROPS */, _hoisted_8)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["color", "onClick"]),
                          _createVNode(_component_q_btn, {
                            dense: "",
                            size: "xs",
                            "aria-label": "View Link",
                            icon: "visibility",
                            color: _ctx.$q.dark.isActive ? 'grey-7' : 'grey-5',
                            class: "q-ml-sm",
                            onClick: $event => (_ctx.openQrCodeDialog(props.row.id))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.$t('lnurlp.view_link'))
                                  }, null, 8 /* PROPS */, _hoisted_9)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["color", "onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.openUpdateDialog(props.row.id)),
                            "aria-label": "Update",
                            icon: "edit",
                            color: "light-blue",
                            class: "q-ml-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.$t('update'))
                                  }, null, 8 /* PROPS */, _hoisted_10)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deletePayLink(props.row.id)),
                            "aria-label": "Delete",
                            icon: "cancel",
                            color: "pink",
                            class: "q-ml-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.$t('delete'))
                                  }, null, 8 /* PROPS */, _hoisted_11)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props,
                          textContent: _toDisplayString(col.value)
                        }, null, 8 /* PROPS */, ["props", "textContent"]))
                      }), 128 /* KEYED_FRAGMENT */)),
                      _createVNode(_component_q_td, null, {
                        default: _withCtx(() => [
                          (props.row.webhook_configured)
                            ? (_openBlock(), _createBlock(_component_q_icon, {
                                key: 0,
                                size: "14px",
                                name: "http"
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_tooltip, null, {
                                    default: _withCtx(() => [
                                      _createElementVNode("span", {
                                        textContent: _toDisplayString(_ctx.$t('lnurlp.webhook_to'))
                                      }, null, 8 /* PROPS */, _hoisted_12),
                                      _cache[0] || (_cache[0] = _createElementVNode("span", null, "Configured", -1 /* CACHED */))
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              }))
                            : _createCommentVNode("v-if", true),
                          (props.row.success_text || props.row.success_url)
                            ? (_openBlock(), _createBlock(_component_q_icon, {
                                key: 1,
                                size: "14px",
                                name: "call_to_action"
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_tooltip, null, {
                                    default: _withCtx(() => [
                                      _createElementVNode("span", {
                                        textContent: _toDisplayString(
                          _ctx.$t('lnurlp.on_success_message', {
                            message: props.row.success_text
                          })
                        )
                                      }, null, 8 /* PROPS */, _hoisted_13),
                                      (props.row.success_url)
                                        ? (_openBlock(), _createElementBlock("span", {
                                            key: 0,
                                            textContent: _toDisplayString(
                          _ctx.$t('lnurlp.on_success_and_url', {
                            url: props.row.success_url
                          })
                        )
                                          }, null, 8 /* PROPS */, _hoisted_14))
                                        : _createCommentVNode("v-if", true)
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1024 /* DYNAMIC_SLOTS */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1024 /* DYNAMIC_SLOTS */))
                            : _createCommentVNode("v-if", true),
                          (props.row.comment_chars > 0)
                            ? (_openBlock(), _createBlock(_component_q_icon, {
                                key: 2,
                                size: "14px",
                                name: "insert_comment"
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_tooltip, null, {
                                    default: _withCtx(() => [
                                      _createElementVNode("span", {
                                        textContent: _toDisplayString(
                          _ctx.$t('lnurlp.comment_chars_allowed', {
                            chars: props.row.comment_chars
                          })
                        )
                                      }, null, 8 /* PROPS */, _hoisted_15)
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1024 /* DYNAMIC_SLOTS */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1024 /* DYNAMIC_SLOTS */))
                            : _createCommentVNode("v-if", true)
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */)
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "filter", "pagination", "onUpdate:pagination"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_16, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("h6", {
                class: "text-subtitle1 q-my-none",
                textContent: _toDisplayString(_ctx.$t('lnurlp.extension_title'))
              }, null, 8 /* PROPS */, _hoisted_17)
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: _ctx.$t('lnurlp.api_info'),
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [
                          _cache[1] || (_cache[1] = _createElementVNode("p", null, "Use an LNbits account session or account bearer token for merchant requests.", -1 /* CACHED */)),
                          _createVNode(_component_q_list, { separator: "" }, {
                            default: _withCtx(() => [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.apiRoutes, (route) => {
                                return (_openBlock(), _createBlock(_component_q_item, { key: route }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_section, null, {
                                      default: _withCtx(() => [
                                        _createElementVNode("code", null, _toDisplayString(route), 1 /* TEXT */)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */))
                              }), 128 /* KEYED_FRAGMENT */))
                            ]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            label: _ctx.$t('lnurlp.swagger_api'),
                            onClick: _ctx.docs
                          }, null, 8 /* PROPS */, ["label", "onClick"])
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["label"]),
                  _createVNode(_component_q_separator),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: _ctx.$t('lnurlp.powered_by_lnurl')
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _createElementVNode("p", null, [
                                _createElementVNode("b", {
                                  textContent: _toDisplayString(_ctx.$t('lnurlp.https_warning'))
                                }, null, 8 /* PROPS */, _hoisted_18),
                                _cache[2] || (_cache[2] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.$t('lnurlp.lnurl_description'))
                                }, null, 8 /* PROPS */, _hoisted_19)
                              ]),
                              _createElementVNode("p", {
                                textContent: _toDisplayString(_ctx.$t('lnurlp.lnurl_exploring'))
                              }, null, 8 /* PROPS */, _hoisted_20),
                              _cache[3] || (_cache[3] = _createElementVNode("small", null, "More information at github.com/fiatjaf/awesome-lnurl", -1 /* CACHED */))
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["label"])
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.formDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.formDialog.show) = $event),
      onHide: _ctx.closeFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_21, [
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                "emit-value": "",
                modelValue: _ctx.formDialog.data.wallet,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.wallet) = $event),
                options: _ctx.wallets,
                "map-options": "",
                label: _ctx.$t('lnurlp.wallet_label')
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "label"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.description,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.description) = $event),
                modelModifiers: { trim: true },
                type: "text",
                label: _ctx.$t('lnurlp.item_description')
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
              _createElementVNode("div", _hoisted_22, [
                _createElementVNode("div", _hoisted_23, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.username,
                    "onUpdate:modelValue": [$event => ((_ctx.formDialog.data.username) = $event), value => _ctx.formDialog.data.username = (value || '').toLowerCase()],
                    modelModifiers: { trim: true },
                    type: "text",
                    label: _ctx.$t('lnurlp.lightning_address')
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                ]),
                _cache[4] || (_cache[4] = _createElementVNode("div", {
                  class: "col",
                  style: {"flex":"0 0 auto","margin-top":"10px"}
                }, [
                  _createElementVNode("span", { class: "label" }, "  @  ")
                ], -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_24, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.domain,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.domain) = $event),
                    modelModifiers: { trim: true },
                    type: "text",
                    label: _ctx.domain
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                ])
              ]),
              _createElementVNode("div", _hoisted_25, [
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialog.data.min,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.min) = $event),
                  modelModifiers: { number: true },
                  type: "number",
                  step:
                _ctx.formDialog.data.currency &&
                _ctx.formDialog.data.currency !== 'satoshis'
                  ? '0.01'
                  : '1'
              ,
                  label:
                _ctx.formDialog.fixedAmount
                  ? _ctx.$t('lnurlp.amount_label')
                  : _ctx.$t('lnurlp.min_label')
              ,
                  hint:
                _ctx.formDialog.data.currency &&
                _ctx.fiatRates[_ctx.formDialog.data.currency] &&
                _ctx.formDialog.data.min
                  ? _ctx.$t('lnurlp.approx_sats', {
                      sats: parseInt(
                        Math.round(
                          _ctx.formDialog.data.min *
                            _ctx.fiatRates[_ctx.formDialog.data.currency]
                        )
                      )
                    })
                  : ''

                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "step", "label", "hint"]),
                (!_ctx.formDialog.fixedAmount)
                  ? (_openBlock(), _createBlock(_component_q_input, {
                      key: 0,
                      filled: "",
                      dense: "",
                      modelValue: _ctx.formDialog.data.max,
                      "onUpdate:modelValue": $event => ((_ctx.formDialog.data.max) = $event),
                      modelModifiers: { number: true },
                      type: "number",
                      step:
                _ctx.formDialog.data.currency &&
                _ctx.formDialog.data.currency !== 'satoshis'
                  ? '0.01'
                  : '1'
              ,
                      label: _ctx.$t('lnurlp.max_label'),
                      hint:
                _ctx.formDialog.data.currency &&
                _ctx.fiatRates[_ctx.formDialog.data.currency] &&
                _ctx.formDialog.data.max
                  ? _ctx.$t('lnurlp.approx_sats', {
                      sats: parseInt(
                        Math.round(
                          _ctx.formDialog.data.max *
                            _ctx.fiatRates[_ctx.formDialog.data.currency]
                        )
                      )
                    })
                  : ''

                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "step", "label", "hint"]))
                  : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("div", _hoisted_26, [
                _createElementVNode("div", _hoisted_27, [
                  _createVNode(_component_q_checkbox, {
                    dense: "",
                    modelValue: _ctx.formDialog.fixedAmount,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.fixedAmount) = $event),
                    label: _ctx.$t('lnurlp.fixed_amount')
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                ]),
                _createElementVNode("div", _hoisted_28, [
                  _createVNode(_component_q_select, {
                    dense: "",
                    options: _ctx.currencies,
                    modelValue: _ctx.formDialog.data.currency,
                    "onUpdate:modelValue": [$event => ((_ctx.formDialog.data.currency) = $event), _ctx.updateFiatRate],
                    "display-value": _ctx.formDialog.data.currency || 'satoshis',
                    label: _ctx.$t('currency'),
                    hint:
                  _ctx.$t('lnurlp.currency_hint') +
                  (_ctx.formDialog.data.currency &&
                  _ctx.fiatRates[_ctx.formDialog.data.currency]
                    ? ' ' +
                      _ctx.$t('lnurlp.currency_rate', {
                        currency: _ctx.formDialog.data.currency,
                        rate: _ctx.fiatRates[_ctx.formDialog.data.currency]
                      })
                    : '')

                  }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue", "display-value", "label", "hint"])
                ])
              ]),
              _createVNode(_component_q_expansion_item, {
                group: "advanced",
                icon: "settings",
                label: _ctx.$t('lnurlp.advanced_options')
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [
                          _createElementVNode("h5", {
                            class: "text-caption q-mt-sm q-mb-none",
                            textContent: _toDisplayString(_ctx.$t('lnurlp.lud11_title'))
                          }, null, 8 /* PROPS */, _hoisted_29),
                          _createElementVNode("div", _hoisted_30, [
                            _createElementVNode("div", _hoisted_31, [
                              _createVNode(_component_q_checkbox, {
                                dense: "",
                                "toggle-indeterminate": false,
                                modelValue: _ctx.formDialog.data.disposable,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.disposable) = $event),
                                label: _ctx.$t('lnurlp.disposable_label')
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                            ])
                          ]),
                          _createElementVNode("h5", {
                            class: "text-caption q-mt-sm q-mb-none",
                            textContent: _toDisplayString(_ctx.$t('lnurlp.lnurl_section'))
                          }, null, 8 /* PROPS */, _hoisted_32),
                          _createElementVNode("div", _hoisted_33, [
                            _createElementVNode("div", _hoisted_34, [
                              _createVNode(_component_q_input, {
                                filled: "",
                                dense: "",
                                modelValue: _ctx.formDialog.data.comment_chars,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.comment_chars) = $event),
                                modelModifiers: { number: true },
                                type: "number",
                                label: _ctx.$t('lnurlp.comment_chars_label'),
                                hint: _ctx.$t('lnurlp.comment_chars_hint')
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label", "hint"])
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_35, [
                            _createElementVNode("div", _hoisted_36, [
                              _createVNode(_component_q_input, {
                                filled: "",
                                dense: "",
                                modelValue: _ctx.formDialog.data.webhook_url,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.webhook_url) = $event),
                                autocomplete: "off",
                                type: "text",
                                label: _ctx.$t('lnurlp.webhook_url_label'),
                                hint: _ctx.$t('lnurlp.webhook_url_hint')
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label", "hint"])
                            ])
                          ]),
                          (_ctx.formDialog.data.webhook_configured)
                            ? (_openBlock(), _createBlock(_component_q_checkbox, {
                                key: 0,
                                modelValue: _ctx.formDialog.data.clearHook,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.clearHook) = $event),
                                label: "Remove saved webhook"
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                            : _createCommentVNode("v-if", true),
                          (_ctx.formDialog.data.webhook_configured)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_37, "Leave the URL blank to keep the existing webhook. Enter a URL to replace the entire configuration."))
                            : _createCommentVNode("v-if", true),
                          (_ctx.formDialog.data.webhook_url)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_38, [
                                _createElementVNode("div", _hoisted_39, [
                                  _createVNode(_component_q_input, {
                                    filled: "",
                                    dense: "",
                                    modelValue: _ctx.formDialog.data.webhook_headers,
                                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.webhook_headers) = $event),
                                    autocomplete: "off",
                                    type: "password",
                                    label: _ctx.$t('lnurlp.webhook_headers_label'),
                                    hint: _ctx.$t('lnurlp.webhook_headers_hint')
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label", "hint"])
                                ]),
                                _createElementVNode("div", _hoisted_40, [
                                  _createVNode(_component_q_input, {
                                    filled: "",
                                    dense: "",
                                    modelValue: _ctx.formDialog.data.webhook_body,
                                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.webhook_body) = $event),
                                    type: "text",
                                    label: _ctx.$t('lnurlp.webhook_body_label'),
                                    hint: _ctx.$t('lnurlp.webhook_body_hint')
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label", "hint"])
                                ])
                              ]))
                            : _createCommentVNode("v-if", true),
                          _createElementVNode("div", _hoisted_41, [
                            _createElementVNode("div", _hoisted_42, [
                              _createVNode(_component_q_input, {
                                filled: "",
                                dense: "",
                                modelValue: _ctx.formDialog.data.success_text,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.success_text) = $event),
                                type: "text",
                                label: _ctx.$t('lnurlp.success_text_label'),
                                hint: _ctx.$t('lnurlp.success_text_hint')
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label", "hint"])
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_43, [
                            _createElementVNode("div", _hoisted_44, [
                              _createVNode(_component_q_input, {
                                filled: "",
                                dense: "",
                                modelValue: _ctx.formDialog.data.success_url,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.success_url) = $event),
                                type: "text",
                                label: _ctx.$t('lnurlp.success_url_label'),
                                hint: _ctx.$t('lnurlp.success_url_hint')
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label", "hint"])
                            ])
                          ])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [
                          _createElementVNode("h5", {
                            class: "text-caption q-mt-sm q-mb-none",
                            textContent: _toDisplayString(_ctx.$t('lnurlp.nostr_section'))
                          }, null, 8 /* PROPS */, _hoisted_45),
                          _createElementVNode("div", _hoisted_46, [
                            _createElementVNode("div", _hoisted_47, [
                              _createVNode(_component_q_checkbox, {
                                "toggle-indeterminate": false,
                                dense: "",
                                modelValue: _ctx.formDialog.data.zaps,
                                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.zaps) = $event),
                                label: _ctx.$t('lnurlp.enable_zaps')
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                            ])
                          ])
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["label"]),
              _createElementVNode("div", _hoisted_48, [
                (_ctx.formDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 0,
                      unelevated: "",
                      color: "primary",
                      onClick: _ctx.sendFormData,
                      loading: _ctx.saving,
                      label: _ctx.$t('lnurlp.update_pay_link')
                    }, null, 8 /* PROPS */, ["onClick", "loading", "label"]))
                  : (_openBlock(), _createBlock(_component_q_btn, {
                      key: 1,
                      unelevated: "",
                      color: "primary",
                      disable:
                _ctx.formDialog.data.wallet == null ||
                _ctx.formDialog.data.description == null ||
                _ctx.formDialog.data.min == null ||
                _ctx.formDialog.data.min <= 0
              ,
                      onClick: _ctx.sendFormData,
                      loading: _ctx.saving,
                      label: _ctx.$t('lnurlp.create_pay_link')
                    }, null, 8 /* PROPS */, ["disable", "onClick", "loading", "label"])),
                _withDirectives(_createVNode(_component_q_btn, {
                  flat: "",
                  color: "grey",
                  class: "q-ml-auto",
                  label: _ctx.$t('cancel')
                }, null, 8 /* PROPS */, ["label"]), [
                  [_directive_close_popup]
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.qrCodeDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.qrCodeDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.qrCodeDialog.data)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg lnbits__dialog-card"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_pay_code, {
                  link: _ctx.qrCodeDialog.data
                }, null, 8 /* PROPS */, ["link"]),
                _createElementVNode("p", _hoisted_49, [
                  _createElementVNode("strong", {
                    textContent: _toDisplayString(_ctx.$t('lnurlp.id_label'))
                  }, null, 8 /* PROPS */, _hoisted_50),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.id)
                  }, null, 8 /* PROPS */, _hoisted_51),
                  _cache[7] || (_cache[7] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _createElementVNode("strong", {
                    textContent: _toDisplayString(_ctx.$t('lnurlp.amount_label_colon'))
                  }, null, 8 /* PROPS */, _hoisted_52),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.amount)
                  }, null, 8 /* PROPS */, _hoisted_53),
                  _cache[8] || (_cache[8] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  (_ctx.qrCodeDialog.data.currency)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_54, [
                        _createElementVNode("strong", {
                          textContent: _toDisplayString(
                _ctx.$t('lnurlp.currency_price', {
                  currency: _ctx.qrCodeDialog.data.currency
                })
              )
                        }, null, 8 /* PROPS */, _hoisted_55),
                        (_ctx.fiatRates[_ctx.qrCodeDialog.data.currency])
                          ? (_openBlock(), _createElementBlock("span", {
                              key: 0,
                              textContent: _toDisplayString(_ctx.fiatRates[_ctx.qrCodeDialog.data.currency] + 'sat')
                            }, null, 8 /* PROPS */, _hoisted_56))
                          : (_openBlock(), _createElementBlock("span", {
                              key: 1,
                              textContent: _toDisplayString(_ctx.$t('lnurlp.loading'))
                            }, null, 8 /* PROPS */, _hoisted_57)),
                        _cache[5] || (_cache[5] = _createElementVNode("br", null, null, -1 /* CACHED */))
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("strong", {
                    textContent: _toDisplayString(_ctx.$t('lnurlp.accepts_comments'))
                  }, null, 8 /* PROPS */, _hoisted_58),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.comments)
                  }, null, 8 /* PROPS */, _hoisted_59),
                  _cache[9] || (_cache[9] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _createElementVNode("strong", {
                    textContent: _toDisplayString(_ctx.$t('lnurlp.dispatches_webhook'))
                  }, null, 8 /* PROPS */, _hoisted_60),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.webhook)
                  }, null, 8 /* PROPS */, _hoisted_61),
                  _cache[10] || (_cache[10] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _createElementVNode("strong", {
                    textContent: _toDisplayString(_ctx.$t('lnurlp.on_success_label'))
                  }, null, 8 /* PROPS */, _hoisted_62),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.success)
                  }, null, 8 /* PROPS */, _hoisted_63),
                  _cache[11] || (_cache[11] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  (_ctx.qrCodeDialog.data.username)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_64, [
                        _createElementVNode("strong", {
                          textContent: _toDisplayString(_ctx.$t('lnurlp.lightning_address_label'))
                        }, null, 8 /* PROPS */, _hoisted_65),
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.lnaddress(_ctx.qrCodeDialog.data))
                        }, null, 8 /* PROPS */, _hoisted_66),
                        _createVNode(_component_q_icon, {
                          name: "content_copy",
                          class: "text-grey cursor-pointer q-ml-sm",
                          onClick: $event => (_ctx.copy(_ctx.lnaddress(_ctx.qrCodeDialog.data)))
                        }, null, 8 /* PROPS */, ["onClick"]),
                        _createVNode(_component_q_icon, {
                          name: "qr_code",
                          class: "text-grey cursor-pointer q-ml-sm"
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_popup_proxy, null, {
                              default: _withCtx(() => [
                                _createVNode(_component_qrcode_vue, {
                                  "render-as": "svg",
                                  size: 220,
                                  margin: 4,
                                  class: "q-pa-md",
                                  value: _ctx.lnaddress(_ctx.qrCodeDialog.data)
                                }, null, 8 /* PROPS */, ["value"])
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _cache[6] || (_cache[6] = _createElementVNode("br", null, null, -1 /* CACHED */))
                      ]))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_67, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "link",
                    onClick: $event => (
              _ctx.copy(
                _ctx.qrCodeDialog.data.pay_url,
                'Link copied to clipboard!'
              )
            )
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.$t('lnurlp.copy_link'))
                          }, null, 8 /* PROPS */, _hoisted_68)
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives(_createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto",
                    label: _ctx.$t('close')
                  }, null, 8 /* PROPS */, ["label"]), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.settingsOpen,
      "onUpdate:modelValue": $event => ((_ctx.settingsOpen) = $event),
      onHide: $event => (_ctx.newKey='')
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg lnbits__dialog-card q-gutter-y-md" }, {
          default: _withCtx(() => [
            _cache[12] || (_cache[12] = _createElementVNode("div", { class: "text-h5" }, "Settings", -1 /* CACHED */)),
            _cache[13] || (_cache[13] = _createElementVNode("p", null, "Only server administrators may change the Nostr signer. Changes take effect at the next signing job.", -1 /* CACHED */)),
            _cache[14] || (_cache[14] = _createElementVNode("div", { class: "text-caption" }, "Current public key", -1 /* CACHED */)),
            _createElementVNode("code", null, _toDisplayString(_ctx.publicKey), 1 /* TEXT */),
            _createVNode(_component_q_input, {
              filled: "",
              dense: "",
              type: "password",
              autocomplete: "off",
              modelValue: _ctx.newKey,
              "onUpdate:modelValue": $event => ((_ctx.newKey) = $event),
              label: "New Nostr private key (hex or nsec)"
            }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
            _createElementVNode("div", _hoisted_69, [
              _createVNode(_component_q_btn, {
                color: "primary",
                label: "Update",
                disable: !_ctx.newKey,
                onClick: $event => (_ctx.rotate(false))
              }, null, 8 /* PROPS */, ["disable", "onClick"]),
              _createVNode(_component_q_btn, {
                flat: "",
                color: "negative",
                label: "Reset",
                onClick: $event => (_ctx.rotate(true))
              }, null, 8 /* PROPS */, ["onClick"]),
              _withDirectives(_createVNode(_component_q_btn, {
                flat: "",
                label: "Cancel",
                class: "q-ml-auto"
              }, null, 512 /* NEED_PATCH */), [
                [_directive_close_popup]
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"])
  ]))
}
})()
const publicView = (()=>{
const { resolveComponent: _resolveComponent, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, toDisplayString: _toDisplayString, createElementBlock: _createElementBlock, createElementVNode: _createElementVNode, withCtx: _withCtx, createVNode: _createVNode } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_2 = { class: "col-12 col-sm-6 col-md-5 col-lg-4" }
const _hoisted_3 = { class: "text-center" }
const _hoisted_4 = { key: 1 }
const _hoisted_5 = { class: "col-12 col-sm-6 col-md-5 col-lg-4 q-gutter-y-md" }
const _hoisted_6 = ["textContent"]
const _hoisted_7 = ["textContent"]
const _hoisted_8 = ["textContent"]
const _hoisted_9 = ["textContent"]

return function render(_ctx, _cache) {
  const _component_pay_code = _resolveComponent("pay-code")
  const _component_q_spinner = _resolveComponent("q-spinner")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, { class: "q-pa-lg" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                (_ctx.link)
                  ? (_openBlock(), _createBlock(_component_pay_code, {
                      key: 0,
                      link: _ctx.link
                    }, null, 8 /* PROPS */, ["link"]))
                  : (_ctx.error)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_4, _toDisplayString(_ctx.error), 1 /* TEXT */))
                    : (_openBlock(), _createBlock(_component_q_spinner, {
                        key: 2,
                        color: "primary",
                        size: "lg"
                      }))
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_5, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("h6", {
                class: "text-subtitle1 q-mb-sm q-mt-none",
                textContent: _toDisplayString(_ctx.$t('lnurlp.lnbits_pay_link'))
              }, null, 8 /* PROPS */, _hoisted_6),
              _createElementVNode("p", {
                class: "q-my-none",
                textContent: _toDisplayString(_ctx.$t('lnurlp.pay_with_wallet'))
              }, null, 8 /* PROPS */, _hoisted_7)
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: _ctx.$t('lnurlp.powered_by_lnurl')
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _createElementVNode("p", {
                                textContent: _toDisplayString(_ctx.$t('lnurlp.lnurl_description'))
                              }, null, 8 /* PROPS */, _hoisted_8),
                              _createElementVNode("p", {
                                textContent: _toDisplayString(_ctx.$t('lnurlp.lnurl_exploring'))
                              }, null, 8 /* PROPS */, _hoisted_9),
                              _cache[0] || (_cache[0] = _createElementVNode("small", null, "More information at github.com/fiatjaf/awesome-lnurl", -1 /* CACHED */))
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["label"])
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ])
  ]))
}
})()
const codeView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, createElementVNode: _createElementVNode, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives, createElementBlock: _createElementBlock } = Vue

const _hoisted_1 = { class: "qrcode_lnurl__wrapper" }
const _hoisted_2 = { class: "qrcode__outer" }
const _hoisted_3 = { class: "qrcode__wrapper" }
const _hoisted_4 = { class: "qrcode__buttons row q-gutter-x-sm items-center justify-end" }
const _hoisted_5 = ["src"]

return function render(_ctx, _cache) {
  const _component_q_tab = _resolveComponent("q-tab")
  const _component_q_tabs = _resolveComponent("q-tabs")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createVNode(_component_q_tabs, {
      modelValue: _ctx.tab,
      "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
      dense: "",
      class: "text-grey",
      "active-color": "primary",
      "indicator-color": "primary",
      align: "justify",
      "inline-label": ""
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_tab, {
          name: "bech32",
          icon: "qr_code",
          label: "bech32"
        }),
        _createVNode(_component_q_tab, {
          name: "lud17",
          icon: "link",
          label: "url (lud17)"
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createElementVNode("div", _hoisted_2, [
      _createElementVNode("div", _hoisted_3, [
        _createVNode(_component_qrcode_vue, {
          "render-as": "svg",
          value: _ctx.value,
          size: 450,
          margin: 4,
          level: "Q",
          class: "rounded-borders code",
          onClick: $event => (_ctx.copy(_ctx.value))
        }, null, 8 /* PROPS */, ["value", "onClick"]),
        _cache[0] || (_cache[0] = _createElementVNode("img", {
          class: "qrcode__image",
          src: "/ext-assets/paylinks/assets/qr-logo.png",
          alt: ""
        }, null, -1 /* CACHED */))
      ]),
      _createElementVNode("div", _hoisted_4, [
        (_ctx.nfc)
          ? (_openBlock(), _createBlock(_component_q_btn, {
              key: 0,
              flat: "",
              dense: "",
              class: "text-grey",
              icon: "nfc",
              "aria-label": "Write NFC tag",
              onClick: _ctx.writeTag
            }, null, 8 /* PROPS */, ["onClick"]))
          : _createCommentVNode("v-if", true),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "print",
          "aria-label": "Print QR",
          onClick: _ctx.printCode
        }, null, 8 /* PROPS */, ["onClick"]),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "download",
          "aria-label": "Save SVG",
          onClick: _ctx.saveImage
        }, null, 8 /* PROPS */, ["onClick"]),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "content_copy",
          "aria-label": "Copy QR",
          onClick: $event => (_ctx.copy(_ctx.value))
        }, null, 8 /* PROPS */, ["onClick"])
      ]),
      _createVNode(_component_q_dialog, {
        modelValue: _ctx.preview,
        "onUpdate:modelValue": $event => ((_ctx.preview) = $event)
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card, { class: "q-pa-md" }, {
            default: _withCtx(() => [
              _cache[2] || (_cache[2] = _createElementVNode("p", null, "Right-click or long-press the image to save the SVG.", -1 /* CACHED */)),
              _createElementVNode("img", {
                class: "code",
                src: _ctx.image,
                alt: "Payment QR"
              }, null, 8 /* PROPS */, _hoisted_5),
              _withDirectives((_openBlock(), _createBlock(_component_q_btn, { flat: "" }, {
                default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                  _createTextVNode("Close", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              })), [
                [_directive_close_popup]
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
    ])
  ]))
}
})()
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
