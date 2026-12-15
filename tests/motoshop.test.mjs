// Skica web shopa MOTO SHOP MS (demoi/motoshop, gradi se u public/demo-motoshop).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const D = 'public/demo-motoshop'

test('motoshop: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-motoshop\/app\/index-[\w-]+\.js/)
})

test('motoshop: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-motoshop\/\*"\s+to = "\/demo-motoshop\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('motoshop: izbor artikala, svaki sa vrstom i svoj json', () => {
  assert.ok(k.artikli.length >= 600 && k.artikli.length < k.naPiku, `${k.artikli.length} artikala`)
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && a.c > 0 && a.img && k.vrste[a.vr], `nepotpun artikal ${a.id}`)
    assert.ok(existsSync(`${D}/podaci/artikli/${a.id}.json`), `nema ${a.id}.json`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('motoshop: marka i model se čitaju iz naslova', () => {
  const sa = (m) => k.artikli.filter((a) => a.mo?.includes(m))
  assert.ok(sa('piaggio-liberty').length > 0 && sa('yamaha-tmax').length > 0 && sa('tomos-apn').length > 0, 'nedostaju modeli')
  for (const a of k.artikli) for (const m of a.mo || []) assert.ok(a.vm?.includes(m.split('-')[0]), `model bez marke ${a.id}`)
  const l = k.artikli.find((a) => /Liberty/.test(a.n) && a.vm?.includes('piaggio'))
  assert.ok(l, 'Liberty dio nije vezan za Piaggio')
  assert.ok(k.vozila.every((v) => v.b > 0 && v.m.every((m) => m.b > 0)), 'prazna marka ili model')
})

test('motoshop: nema brojeva telefona u podacima i nema dugih crta u nazivima', () => {
  for (const a of k.artikli) assert.doesNotMatch(a.n, /[—–]/, a.n)
  for (const a of readdirSync(`${D}/podaci/artikli`)) {
    const t = readFileSync(`${D}/podaci/artikli/${a}`, 'utf8')
    assert.doesNotMatch(t, /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b|\+387/, a)
    assert.doesNotMatch(t, /MOTO ?SHOP ?MS/i, a)
  }
})

test('motoshop: izabrano vozilo odlučuje šta odgovara', async () => {
  const { odgovara } = await import('../demoi/motoshop/src/podaci.js')
  assert.equal(odgovara({ vm: ['piaggio'], mo: ['piaggio-liberty'] }, { vm: 'piaggio', mo: 'piaggio-liberty' }), 'da')
  assert.equal(odgovara({ vm: ['piaggio'], mo: ['piaggio-beverly'] }, { vm: 'piaggio', mo: 'piaggio-liberty' }), 'ne')
  assert.equal(odgovara({ vm: ['piaggio'] }, { vm: 'piaggio', mo: 'piaggio-liberty' }), 'marka')
  assert.equal(odgovara({ vm: ['yamaha'] }, { vm: 'piaggio', mo: '' }), 'ne')
  assert.equal(odgovara({}, { vm: 'piaggio', mo: '' }), 'opste')
  assert.equal(odgovara({ vm: ['piaggio'] }, { vm: '', mo: '' }), null)
})

test('motoshop: poštarina i način plaćanja su iz njihovog oglasa', () => {
  const f = readFileSync('demoi/motoshop/src/firma.js', 'utf8')
  assert.match(f, /postarina: 12/)
  const korpa = readFileSync('demoi/motoshop/src/stranice/Korpa.jsx', 'utf8')
  assert.match(korpa, /pouzećem/)
})
