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
let s = readFileSync(join(izlaz, 'index.html'), 'utf8')
// Stil početne ide u glavu. Ponuda i stranica nekretnine imaju svoj CSS koji stigne sa njihovim kodom.
const css = s.match(/<link rel="stylesheet"[^>]*href="\/demo-emporium\/app\/([^"]+\.css)"/)[1]
const slova = readdirSync(app).filter((f) => f.endsWith('.woff2'))
s = s.replace(/\s*<link rel="stylesheet"[^>]*>/, '')
  .replace('<!--glava-->', () => slova.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/demo-emporium/app/${f}">`).join('\n') +
    `\n<style>${readFileSync(join(app, css), 'utf8').trim()}</style>\n<script type="application/ld+json">${jsonld()}</script>`)
const pocetna0 = s.replace('<!--app-->', () => html())
// Slika prvog ekrana je u HTML-u lijena, a ovdje se najavi samo na početnoj (inline skripta u glavi). Tako
// duboki link (/nekretnina/<id>) ne vuče sliku sakrivene početne.
const prva = pocetna0.match(/<source media="([^"]+)" srcSet="([^"]+)"\/><img class="[^"]*" src="([^"]+)" srcSet="([^"]+)" sizes="([^"]+)"[^>]*fetchpriority="high"/)
const okvir = pocetna0.match(/<img class="prva-f" src="([^"]+)"/)   // velika fotografija na zidu
if (!prva || !okvir) throw new Error('nema slike prvog ekrana')
const pocetna = pocetna0.replace('<!--predslika-->', `<link rel="preload" as="image" fetchpriority="high" media="${prva[1]}" href="${prva[2]}"><link rel="preload" as="image" fetchpriority="high" media="(min-width:761px)" href="${prva[3]}" imagesrcset="${prva[4]}" imagesizes="${prva[5]}"><link rel="preload" as="image" href="${okvir[1]}">`)
writeFileSync(join(izlaz, 'index.html'), pocetna)
rmSync(privr, { recursive: true, force: true }); rmSync(join(app, css))
console.log(`[emporium] index.html ${(pocetna.length / 1024).toFixed(0)} KB`)
