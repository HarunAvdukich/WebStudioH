// Provjere nad izgrađenim sajtom. Pokreni poslije `npm run build`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'

function htmlFiles(dir = DIST) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) {
      if (p !== join(DIST, 'admin')) out.push(...htmlFiles(p))
    } else if (name.endsWith('.html')) out.push(p)
  }
  return out
}

const pages = existsSync(DIST)
  ? htmlFiles().map((file) => {
      const html = readFileSync(file, 'utf8')
      // Tekst bez oznaka, da "40<span>+</span>" bude uhvaćen kao "40+".
      const text = html.replace(/<[^>]+>/g, '')
      return { file, html, text }
    })
  : []

test('dist postoji', () => {
  assert.ok(pages.length > 0, 'prvo pokreni npm run build')
})

const FORBIDDEN = [
  ['40+', 'izmišljena brojka iz predloška'],
  ['Prosj. PageSpeed', 'izmišljena brojka iz predloška'],
  ['cal.com', 'zakazivanje poziva nije podešeno'],
  ['Zakaži poziv', 'dugme bez podešenog zakazivanja'],
  ['href="#"', 'mrtav link'],
  ['MotoHub', 'trgovina još nije objavljena'],
  // Stari izmišljeni citat iz predloška. Ime je dozvoljeno: ista osoba ima pravu recenziju na Google profilu (27. 12. 2026).
  ['radi besprijekorno', 'nepotvrđena recenzija'],
  ['Mirza B.', 'nepotvrđena recenzija'],
  ['Eldar Z.', 'nepotvrđena recenzija'],
  ['—', 'duga crta'],
  ['–', 'srednja crta'],
  ['plausible', 'analitika bez naloga'],
  ['Ljeto 2026', 'zastarjela značka'],
  ['$129', 'cijena u dolarima'],
  ['+142%', 'izmišljena brojka iz predloška'],
  ['Online za 4 sedmice', 'izmišljena tvrdnja iz predloška'],
  ['UPTOS', 'vlasnik ne želi taj rad na stranici'],
  ['uptos', 'vlasnik ne želi taj rad na stranici'],
]

for (const [needle, why] of FORBIDDEN) {
  test(`nigdje "${needle}" (${why})`, () => {
    // ARS Group prodaje kotao "40+ kW": to je naziv modela, a ne brojka iz predloška.
    // MT-Komex: "140+ MW" je snaga grupe sa njihovog sajta; samo "40+" bez cifre ispred i dalje pada.
    const stvarni = (p) => needle === '40+' && p.file.includes('demo-ars-group')
      || needle === '40+' && p.file.includes('demo-mt-komex') && !/(?<!\d)40\+/.test(p.text)
    const hits = pages.filter((p) => !stvarni(p) && (p.html.includes(needle) || p.text.includes(needle)))
    assert.deepEqual(hits.map((p) => p.file), [])
  })
}

// Prepisi sa statusom 200 i zvjezdicom ("/demo-x/*" -> "/demo-x/index.html") služe putanje
// aplikacija sa svojim ruterom; link pod takvom putanjom je ispravan ako cilj prepisa postoji.
const PREPISI = [...readFileSync('netlify.toml', 'utf8').matchAll(
  /from = "(\/[^"*]+)\*"\s+to = "(\/[^"]+)"\s+status = 200/g,
)].filter(([, , to]) => existsSync(join(DIST, to))).map(([, from]) => from)

test('svi unutrašnji linkovi vode na postojeći fajl', () => {
  const broken = []
  for (const { file, html } of pages) {
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
      if (href.startsWith('//')) continue
      if (PREPISI.some((p) => href.startsWith(p))) continue
      const clean = href.replace(/\/$/, '') || '/index'
      const candidates = [join(DIST, clean), join(DIST, `${clean}.html`), join(DIST, clean, 'index.html')]
      if (!candidates.some((c) => existsSync(c) && statSync(c).isFile())) broken.push(`${file}: ${href}`)
    }
  }
  assert.deepEqual(broken, [])
})

test('svaka og:image slika postoji', () => {
  const missing = []
  for (const { file, html } of pages) {
    for (const [, url] of html.matchAll(/<meta[^>]*property="og:image"[^>]*content="https:\/\/hunar\.ba(\/[^"]+)"/g)) {
      if (!existsSync(join(DIST, url))) missing.push(`${file}: ${url}`)
    }
  }
  assert.deepEqual(missing, [])
})

test('slika glavnog rada postoji', () => {
  assert.ok(existsSync(join(DIST, 'project-mrt.webp')))
})

test('nigdje cijena u dolarima', () => {
  assert.deepEqual(pages.filter((p) => /\$\s?\d/.test(p.text)).map((p) => p.file), [])
})

test('kartica uz link početne nema cijenu', () => {
  for (const put of ['index.html', 'en.html']) {
    const html = readFileSync(`dist/${put}`, 'utf8')
    for (const [oznaka] of html.matchAll(/<meta[^>]*property="og:(?:title|description)"[^>]*>/g)) assert.doesNotMatch(oznaka, /\d+\s*(KM|€)/)
  }
})
