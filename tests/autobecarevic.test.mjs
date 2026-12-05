// Demo web shopa guma, felgi i akumulatora Auto Bečarević (demoi/autobecarevic, gradi se u public/demo-autobecarevic).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const D = 'public/demo-autobecarevic'

test('autobecarevic: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-autobecarevic\/app\/index-[\w-]+\.js/)
})

test('autobecarevic: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-autobecarevic\/\*"\s+to = "\/demo-autobecarevic\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('autobecarevic: katalog ima cijelu PIK ponudu', () => {
  assert.ok(k.artikli.length >= 600, `samo ${k.artikli.length} artikala`)
  const odjeli = new Set(k.odjeli.map((o) => o.s))
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && a.c > 0, `nepotpun artikal ${a.id}`)
    assert.ok(odjeli.has(a.o), `${a.id} nema odjel`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('autobecarevic: mjere se čitaju iz naslova', () => {
  const po = (t) => k.artikli.find((a) => a.ot === t)
  for (const a of k.artikli.filter((x) => x.o === 'gume')) assert.ok(a.g?.sir && a.g.vis && a.g.pr && a.g.sez, `guma bez dimenzije: ${a.ot}`)
  for (const a of k.artikli.filter((x) => x.o === 'felge')) assert.ok(a.f?.inc && /^\d×\d/.test(a.f.ras), `felga bez mjera: ${a.ot}`)
  for (const a of k.artikli.filter((x) => x.o === 'akumulatori')) assert.ok(a.a?.ah > 0, `akumulator bez Ah: ${a.ot}`)
  const g = po('215/65/17 BRIDGESTONE TURANZA ALLSEASON 6 103V XL').g
  assert.deepEqual([g.sir, g.vis, g.pr, g.sez, g.br, g.li, g.si, g.xl], [215, 65, 17, 'cjelogodisnje', 'Bridgestone', '103', 'V', 1])
  // stara oznaka bez visine: 185R14C je 185/80 R14C, a "SP-902 M+S" nije indeks
  const s = po('185R14C AUSTONE SKADI SP-902 M+S').g
  assert.deepEqual([s.sir, s.vis, s.pr, s.c, s.li], [185, 80, 14, 1, undefined])
  const f = po('ALU FELGE 19 5X112 AUDI 8.5J ET35 66.6 BLACK').f
  assert.deepEqual([f.inc, f.ras, f.j, f.et, f.v], [19, '5×112', '8.5', 35, ['audi']])
})

test('autobecarevic: lokalne slike postoje', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  for (const f of readdirSync(`${D}/podaci`).filter((f) => f.startsWith('opis-'))) {
    for (const o of Object.values(JSON.parse(readFileSync(`${D}/podaci/${f}`, 'utf8'))))
      for (const s of o.sl) if (s.startsWith('slike/')) assert.ok(slike.has(s.slice(6)), `nema ${s}`)
  }
})

test('autobecarevic: u podacima nema brojeva telefona', () => {
  for (const f of readdirSync(`${D}/podaci`)) {
    const t = readFileSync(`${D}/podaci/${f}`, 'utf8')
    assert.doesNotMatch(t, /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, `${f} ima broj telefona`)
  }
})
