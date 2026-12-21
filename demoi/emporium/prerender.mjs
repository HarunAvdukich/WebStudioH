// Poslije vite builda upiše gotovu stranicu u public/demo-emporium/index.html:
// iscrtan HTML, stilove u glavi, preload slova i JSON-LD. React je zatim samo oživi.
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-emporium', import.meta.url))
const privr = join(ovdje, '.server')
await build({ configFile: false, root: ovdje, logLevel: 'warn', plugins: [react()], publicDir: false, build: { ssr: 'src/server.jsx', outDir: privr, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'server.mjs' } } } })
const { html, jsonld } = await import(pathToFileURL(join(privr, 'server.mjs')).href)
const app = join(izlaz, 'app')
const css = readdirSync(app).find((f) => f.endsWith('.css'))
const slova = readdirSync(app).filter((f) => f.endsWith('.woff2') && !f.includes('cyrillic'))
let s = readFileSync(join(izlaz, 'index.html'), 'utf8')
s = s.replace(/\s*<link rel="stylesheet"[^>]*>/, '')
  .replace('<!--glava-->', () => slova.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/demo-emporium/app/${f}">`).join('\n') +
    `\n<style>${readFileSync(join(app, css), 'utf8').trim()}</style>\n<script type="application/ld+json">${jsonld()}</script>`)
  .replace('<!--app-->', () => html())
writeFileSync(join(izlaz, 'index.html'), s)
rmSync(privr, { recursive: true, force: true }); rmSync(join(app, css))
console.log(`[emporium] index.html ${(s.length / 1024).toFixed(0)} KB`)
