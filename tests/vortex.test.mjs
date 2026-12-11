// Skica web shopa Vortex namještaj (demoi/vortex -> public/demo-vortex).
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { PROIZVODI, KREVETI, MADRACI, NADMADRAC, DIMENZIJE, STOFOVI, cijena, dimenzijeZa, mjera, prostor, porukaUpita, proizvod } from '../demoi/vortex/src/podaci.js'

const izlaz = new URL('../public/demo-vortex/', import.meta.url)
const citaj = (p) => readFileSync(new URL(p, izlaz), 'utf8')
const ima = (ime) => existsSync(new URL(`slike/${ime}.webp`, izlaz))

test('gotov build je noindex i ima aplikaciju', () => {
  const html = citaj('index.html')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-vortex\/app\/[^"]+\.js/)
  assert.ok(readdirSync(new URL('app/', izlaz)).some((f) => f.endsWith('.css')))
})

test('Netlify vraća aplikaciju za sve putanje demoa', () => {
  const toml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8')
  assert.match(toml, /from = "\/demo-vortex\/\*"\s+to = "\/demo-vortex\/index.html"\s+status = 200/)
})

test('sve slike proizvoda postoje', () => {
  for (const p of PROIZVODI) for (const s of p.slike) assert.ok(ima(s), `${p.slug}: ${s}`)
  for (const k of KREVETI.filter((x) => x.recolor)) assert.ok(ima(`${k.slug}-maska`), k.slug)
  assert.equal(new Set(PROIZVODI.map((p) => p.slug)).size, PROIZVODI.length)
  assert.equal(STOFOVI.length, 10)
})

test('slojevi madraca ne prelaze visinu', () => {
  for (const m of MADRACI) assert.ok(m.slojevi.reduce((z, s) => z + s[2], 0) <= m.visina, m.slug)
})

test('cijene su samo one koje je firma objavila', () => {
  for (const d of DIMENZIJE) assert.ok(NADMADRAC.cijene[d] > 0)
  const diamond = proizvod('diamond')
  assert.equal(cijena(diamond, '160×200', new Date('2026-12-12T12:00:00')).iznos, 960)
  assert.equal(cijena(diamond, '160×200', new Date('2026-12-13T12:00:00')).iznos, 1200)
  assert.equal(cijena(proizvod('king'), '160×200'), null)
})

test('mjere, soba i poruka upita', () => {
  assert.deepEqual(mjera('165 x 210'), [165, 210])
  assert.equal(mjera('1650 x 210'), null)
  assert.equal(mjera('veliki'), null)
  assert.deepEqual(dimenzijeZa(proizvod('laura')), ['90×200', '120×200'])
  const p = prostor({ s: 320, d: 360 }, [160, 200], 999)
  assert.equal(p.desno, 0)
  assert.equal(p.lijevo, 152)
  assert.equal(p.dno, 148)
  assert.equal(prostor({ s: 150, d: 360 }, [160, 200], 0).stane, false)
  const poruka = porukaUpita([{ ime: 'Square', kol: 2, mjera: '160×200', stof: 'Petrolej' }], { ime: 'Test' })
  assert.match(poruka, /1\. Square × 2 \(mjera 160×200, štof Petrolej\)/)
  assert.match(poruka, /Ime: Test/)
})
