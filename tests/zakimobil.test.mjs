// Demo web shopa autodijelova ZakiMobil (demoi/zakimobil, gradi se u public/demo-zakimobil).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const D = 'public/demo-zakimobil'

test('zakimobil: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-zakimobil\/app\/index-[\w-]+\.js/)
})

test('zakimobil: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-zakimobil\/\*"\s+to = "\/demo-zakimobil\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('zakimobil: katalog ima cijelu OLX ponudu', () => {
  assert.ok(k.artikli.length >= 500, `samo ${k.artikli.length} artikala`)
  const grupe = new Set(k.kategorije.map((g) => g.s))
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && (a.c > 0 || a.up), `nepotpun artikal ${a.id}`)
    assert.ok(grupe.has(a.g), `${a.id} nema odjel`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('zakimobil: vozila se čitaju iz naslova', () => {
  const v = (id) => k.artikli.find((a) => a.id === id)?.v || []
  // PREDNJI DISK SEAT TOLEDO VW CADDY GOLF 3 PASSAT 3 VENTO
  assert.deepEqual(v(39128054), ['seat:Toledo', 'vw:Caddy', 'vw:Golf', 'vw:Passat', 'vw:Vento'])
  // KUGLA MERCEDES C E W202 W210 W211 W220 (šifre šasije u klase)
  const kugla = k.artikli.find((a) => a.ot === 'KUGLA MERCEDES C E W202 W210 W211 W220')
  assert.deepEqual(kugla.v, ['mercedes:C klasa', 'mercedes:E klasa', 'mercedes:S klasa'])
  // "BRAVA" je brava, ne Fiat Brava
  for (const a of k.artikli.filter((x) => /^BRAVA /.test(x.ot))) assert.ok(!(a.v || []).includes('fiat:Brava'), a.ot)
  assert.ok(k.marke.length >= 25 && k.marke[0].s === 'vw')
})

test('zakimobil: lokalne slike postoje', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  for (const f of readdirSync(`${D}/podaci`).filter((f) => f.startsWith('opis-'))) {
    for (const o of Object.values(JSON.parse(readFileSync(`${D}/podaci/${f}`, 'utf8'))))
      for (const s of o.sl) if (s.startsWith('slike/')) assert.ok(slike.has(s.slice(6)), `nema ${s}`)
  }
  const pocetna = readFileSync('demoi/zakimobil/src/stranice/Pocetna.jsx', 'utf8')
  for (const [, s] of pocetna.matchAll(/'slike\/([\w-]+\.webp)'/g)) assert.ok(slike.has(s), `početna traži ${s}`)
})

test('zakimobil: u podacima nema brojeva telefona', () => {
  for (const f of readdirSync(`${D}/podaci`)) {
    const t = readFileSync(`${D}/podaci/${f}`, 'utf8')
    assert.doesNotMatch(t, /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, `${f} ima broj telefona`)
  }
})

test('zakimobil: izvor aplikacije je u repou', () => {
  assert.ok(existsSync('demoi/zakimobil/src/App.jsx'))
  assert.ok(existsSync('demoi/zakimobil/pripremi.mjs'))
})
