// Skica web shopa NP Originali Nino (demoi/nino1805, gradi se u public/demo-nino1805).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { velicine, rastavi } from '../demoi/nino1805/pripremi.mjs'
import { uBroju } from '../demoi/nino1805/src/podaci.js'

const D = 'public/demo-nino1805'
const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('nino1805: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-nino1805\/app\/index-[\w-]+\.js/)
})

test('nino1805: netlify sve adrese aplikacije vodi na index.html', () => {
  assert.match(readFileSync('netlify.toml', 'utf8'), /from = "\/demo-nino1805\/\*"\s+to = "\/demo-nino1805\/index\.html"\s+status = 200/)
})

test('nino1805: cijela PIK ponuda, svaki artikal sa svojim jsonom', () => {
  assert.ok(k.artikli.length >= 600, `samo ${k.artikli.length}`)
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
  const json = new Set(readdirSync(`${D}/podaci/artikli`))
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.c > 0 && a.sl.length && k.odjeli.some((o) => o.s === a.o), `nepotpun ${a.id}`)
    assert.ok(json.has(`${a.id}.json`), `nema detalja ${a.id}`)
    assert.doesNotMatch(a.n, /\bvl\b|\*|[—–]/, a.n)
  }
})

test('nino1805: brojevi se čitaju iz naslova', () => {
  assert.deepEqual(velicine('Majica vl.L, XL i XXL').v, ['L', 'XL', '2XL'])
  assert.deepEqual(velicine('Patike (duboke)vl.45,46 i 48').v, ['45', '46', '48'])
  assert.deepEqual(velicine('Cipele vl.44,5 i 45,5').v, ['44,5', '45,5'])
  assert.deepEqual(velicine('Patike vl.45 1/3').v, ['45 1/3'])
  assert.deepEqual(velicine('Bokserice vl.XL (3 kom. pakovanje)').v, ['XL'])
  assert.deepEqual(velicine('Papuce vl.38-39').v, ['38', '39'])
  assert.deepEqual(velicine('Torbica (bubreg)').v, [])
  const r = rastavi('*HUGO BOSS* Cipele/Gleznjace (koza, muške) vl.42', 523)
  assert.deepEqual([r.b, r.n, r.d ?? r.dod, r.pol], ['Hugo Boss', 'Gležnjače', 'koža', 'muskarci'])
})

test('nino1805: kupčev broj odlučuje šta se vidi', () => {
  const majica = { m: 'odjeca', v: ['M', 'L'] }, patike = { m: 'obuca', v: ['43'] }, torbica = { m: null, v: [] }
  assert.equal(uBroju(majica, { o: 'L', b: '' }), true)
  assert.equal(uBroju(majica, { o: 'XL', b: '43' }), false)
  assert.equal(uBroju(patike, { o: 'L', b: '' }), null)
  assert.equal(uBroju(torbica, { o: 'L', b: '43' }), null)
})

test('nino1805: lokalne slike postoje i nema brojeva telefona', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  for (const s of ['og.jpg', 'logo.webp']) assert.ok(slike.has(s), `nema ${s}`)
  const sve = JSON.stringify(k) + readdirSync(`${D}/podaci/artikli`).map((f) => readFileSync(`${D}/podaci/artikli/${f}`, 'utf8')).join('')
  for (const [, s] of sve.matchAll(/"slike\/([^"]+)"/g)) assert.ok(slike.has(s), `nema ${s}`)
  assert.doesNotMatch(sve, /(\b0|\+38[17][\s/-]?)6\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/)
})

test('nino1805: originalni logotipi brendova postoje i nisu prazni', async () => {
  const { LOGO, RAVNO } = await import('../demoi/nino1805/src/logotipi.js')
  const fajlovi = new Set(readdirSync(`${D}/logo`))
  const brendovi = new Set(k.brendovi.map((b) => b.s))
  assert.ok(Object.keys(LOGO).length >= 25, 'premalo logotipa')
  for (const [s, f] of Object.entries(LOGO)) {
    assert.ok(brendovi.has(s), `${s} nije brend u katalogu`)
    assert.ok(fajlovi.has(f), `nema ${f}`)
    const t = readFileSync(`${D}/logo/${f}`)
    assert.ok(t.length > 250, `${f} je prazan`)
    if (f.endsWith('.svg')) assert.match(t.toString('utf8'), /viewBox=/, `${f} nema viewBox`)
  }
  for (const f of RAVNO) assert.ok(fajlovi.has(f), `RAVNO: nema ${f}`)
  // brendovi sa najviše komada moraju imati logotip, jer su na početnoj
  for (const s of ['tommy-hilfiger', 'hugo-boss', 'calvin-klein', 'guess', 'emporio-armani']) assert.ok(LOGO[s], `nema logotipa ${s}`)
})
