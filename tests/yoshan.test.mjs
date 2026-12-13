// Skica web shopa YOSHAN (demoi/yoshan, gradi se u public/demo-yoshan).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const D = 'public/demo-yoshan'

test('yoshan: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-yoshan\/app\/index-[\w-]+\.js/)
})

test('yoshan: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-yoshan\/\*"\s+to = "\/demo-yoshan\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('yoshan: svi YOSHAN-ovi artikli, svaki sa vrstom i svoj json', () => {
  assert.ok(k.artikli.length >= 1300, `samo ${k.artikli.length} artikala`)
  assert.equal(k.artikli.length, k.naPiku, 'katalog nije cijela PIK ponuda')
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && k.vrste[a.vr], `nepotpun artikal ${a.id}`)
    assert.ok(existsSync(`${D}/podaci/artikli/${a.id}.json`), `nema ${a.id}.json`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('yoshan: Hikvision snimači znaju broj kanala, a kamere su razvrstane', () => {
  const s = k.artikli.filter((a) => a.vr === 'snimaci' && /iDS-7204HQHI/i.test(a.n))
  assert.ok(s.length > 0 && s.every((a) => a.ch === 4), 'iDS-7204 mora imati 4 kanala')
  assert.ok(k.vrste.kamere.broj >= 100, 'premalo kamera')
  assert.ok(k.artikli.filter((a) => a.vr === 'ostalo').length < 25, 'previše neraspoređenih artikala')
})

test('yoshan: nema brojeva telefona u podacima i nema dugih crta u nazivima', () => {
  for (const a of k.artikli) assert.doesNotMatch(a.n, /[—–]/, a.n)
  for (const a of readdirSync(`${D}/podaci/artikli`)) {
    const t = readFileSync(`${D}/podaci/artikli/${a}`, 'utf8')
    assert.doesNotMatch(t, /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, a)
    assert.doesNotMatch(t, /info\.yoshan/i, a)
  }
})

test('yoshan: dozvoljeni su samo artikli sa cijenom u korpi za narudžbu, ostalo ide na upit', () => {
  const src = readFileSync('demoi/yoshan/src/korpa.jsx', 'utf8')
  assert.match(src, /naruci = stavke\.filter\(\(x\) => x\.c\)/)
  assert.match(src, /upit = stavke\.filter\(\(x\) => !x\.c\)/)
})
