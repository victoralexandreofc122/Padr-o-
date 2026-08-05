/**
 * Embute o JS e o CSS gerados dentro do index.html, produzindo um arquivo
 * único e autossuficiente em dist-single/growth-os.html.
 *
 * Roda depois de `vite build --config vite.config.single.js`.
 */
import fs from 'node:fs'
import path from 'node:path'

const dir = 'dist-single'
const assets = path.join(dir, 'assets')

if (!fs.existsSync(assets)) {
  console.error(`Nada em ${assets}. Rode o build de arquivo único antes.`)
  process.exit(1)
}

let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8')
const arquivos = fs.readdirSync(assets)
const js = arquivos.filter((f) => f.endsWith('.js'))
const css = arquivos.filter((f) => f.endsWith('.css'))

if (js.length !== 1) {
  console.error(
    `Esperava exatamente 1 arquivo .js, encontrei ${js.length}: ${js.join(', ')}.\n` +
      'A divisão de código precisa estar desligada para o arquivo único funcionar.'
  )
  process.exit(1)
}

// Substitui a tag <script src> pelo conteúdo do bundle.
const codigo = fs.readFileSync(path.join(assets, js[0]), 'utf8')
html = html.replace(
  /<script[^>]*src="[^"]*\.js"[^>]*><\/script>/,
  () => `<script type="module">${codigo}</script>`
)

// E cada <link rel=stylesheet> pelo CSS correspondente.
for (const folha of css) {
  const estilo = fs.readFileSync(path.join(assets, folha), 'utf8')
  html = html.replace(
    new RegExp(`<link[^>]*href="[^"]*${folha}"[^>]*>`),
    () => `<style>${estilo}</style>`
  )
}

const sobrou = html.match(/(src|href)="[^"]*\/assets\//)
if (sobrou) {
  console.error(`Ainda há referência a arquivo externo: ${sobrou[0]}`)
  process.exit(1)
}

const saida = path.join(dir, 'growth-os.html')
fs.writeFileSync(saida, html)

const mb = (fs.statSync(saida).size / 1024 / 1024).toFixed(2)
console.log(`Arquivo único gerado: ${saida} (${mb} MB)`)
