import {compile} from '@vue/compiler-dom'
import {readFileSync, writeFileSync} from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const logo = readFileSync('static/assets/qr-logo.png', 'base64')
let source = "const printLogo = 'data:image/png;base64," + logo + "'\n"
for (const name of ['admin', 'public', 'code']) {
  const {code} = compile(read('dev/templates/' + name + '.html'), {
    mode: 'function',
    prefixIdentifiers: true,
    hoistStatic: true
  })
  source += 'const ' + name + 'View = (()=>{\n' + code + '\n})()\n'
}
source += read('dev/app.js')
writeFileSync('static/app.js', source.replace(/[ \t]+$/gm, ''))
