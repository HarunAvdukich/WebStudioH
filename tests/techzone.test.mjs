// Demo web shopa TechZone (demoi/techzone, gradi se u public/demo-techzone).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const D = 'public/demo-techzone'

test('techzone: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-techzone\/app\/index-[\w-]+\.js/)
})

test('techzone: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-techzone\/\*"\s+to = "\/demo-techzone\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('techzone: najviše 1.000 artikala, svaki potpun, iz različitih odjela', () => {
  assert.ok(k.artikli.length >= 900 && k.artikli.length <= 1000, `artikala: ${k.artikli.length}`)
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && a.b && k.vrste[a.v] && k.odjeli.some((o) => o.s === a.o), `nepotpun artikal ${a.id}`)
    assert.ok(Number.isInteger(a.c) && a.c > 0, `cijena: ${a.id}`)
    assert.ok(a.sl.length >= 1 && a.sl.every((s) => /^\d+\/lg\/.+\.(jpg|webp|png)$/.test(s)), `slika: ${a.id}`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
  assert.ok(k.odjeli.length >= 8, 'premalo odjela')
})

test('techzone: u nazivima nema mađarskih ostataka iz feeda', () => {
  for (const a of k.artikli) assert.doesNotMatch(a.n, /hungarian|billentyu|tobbeszkoz|halszem|osztaly|cable without|game planned/i, a.n)
})

test('techzone: WooCommerce CSV ima red za svaki artikal', () => {
  const csv = readFileSync(`${D}/podaci/techzone-woocommerce.csv`, 'utf8').trim().split('\n')
  assert.equal(csv.length, k.artikli.length + 1)
  assert.match(csv[0], /^ID,Type,SKU,Name,/)
})

test('techzone: u podacima nema brojeva telefona', () => {
  for (const f of ['katalog.json', 'techzone-woocommerce.csv']) assert.doesNotMatch(readFileSync(`${D}/podaci/${f}`, 'utf8'), /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, f)
})
