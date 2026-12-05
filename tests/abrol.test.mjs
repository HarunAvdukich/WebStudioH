// Demo web shopa autodijelova ABROL (demoi/abrol, gradi se u public/demo-abrol).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const D = 'public/demo-abrol'

test('abrol: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-abrol\/app\/index-[\w-]+\.js/)
})

test('abrol: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-abrol\/\*"\s+to = "\/demo-abrol\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('abrol: katalog ima cijelu PIK ponudu', () => {
  assert.ok(k.artikli.length >= 1700, `samo ${k.artikli.length} artikala`)
  const grupe = new Set(k.kategorije.map((g) => g.s))
  for (const a of k.artikli) assert.ok(a.id && a.n && a.s && (a.c > 0 || a.up) && grupe.has(a.g), `nepotpun artikal ${a.id}`)
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
  // Dva imena iste PIK kategorije se spajaju.
  for (const g of k.kategorije) assert.equal(new Set(g.pod.map((p) => p.n)).size, g.pod.length, `${g.s} ima podkategorije istog imena`)
})

test('abrol: lokalne slike postoje', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  assert.ok(slike.has('og.jpg'))
  const sve = readdirSync(`${D}/podaci`).map((f) => readFileSync(`${D}/podaci/${f}`, 'utf8')).join('')
  for (const [, s] of sve.matchAll(/"slike\/([^"]+)"/g)) assert.ok(slike.has(s), `nema ${s}`)
})

test('abrol: u podacima nema brojeva telefona', () => {
  for (const f of readdirSync(`${D}/podaci`)) {
    const t = readFileSync(`${D}/podaci/${f}`, 'utf8')
    assert.doesNotMatch(t, /(\b0|\+38[17][\s/-]?)6\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, `${f} ima broj telefona`)
  }
})
