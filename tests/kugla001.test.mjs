// Demo web shopa Kugla001 (demoi/kugla001, gradi se u public/demo-kugla001).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const D = 'public/demo-kugla001', IZVOR = 'demoi/kugla001/src'
const izvori = () => [...readdirSync(IZVOR), ...readdirSync(`${IZVOR}/stranice`).map((f) => 'stranice/' + f)].filter((f) => /\.(jsx?|css)$/.test(f)).map((f) => [f, readFileSync(`${IZVOR}/${f}`, 'utf8')])
const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('kugla001: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  for (const f of html.matchAll(/\/demo-kugla001\/(app\/[\w.-]+)/g)) assert.ok(existsSync(`${D}/${f[1]}`), f[1])
})

test('kugla001: netlify sve adrese aplikacije vodi na index.html', () => {
  assert.match(readFileSync('netlify.toml', 'utf8'), /from = "\/demo-kugla001\/\*"\s+to = "\/demo-kugla001\/index\.html"\s+status = 200/)
})

test('kugla001: svaki artikal je potpun i ima svoje ogledalce', () => {
  assert.equal(k.artikli.length, k.meta.ukupno)
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && k.odjeli.some((o) => o.s === a.g), `nepotpun ${a.id}`)
    assert.ok(a.c > 0 && a.sl.length && a.sl.every((s) => /^\d+\/lg\/.+\.\w+$/.test(s)), `cijena ili slika ${a.id}`)
    assert.ok(a.k >= 0 && a.k < 600, `ćelija ${a.id}: od 600 su mjesta za probne artikle`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
  assert.equal(new Set(k.artikli.map((a) => a.k)).size, k.artikli.length, 'dva artikla na istom ogledalcu')
  for (const o of k.odjeli) assert.equal(o.br, k.artikli.filter((a) => a.g === o.s).length, o.s)
})

test('kugla001: nema kopija tuđih brendova, oružja ni brojeva telefona', () => {
  for (const a of k.artikli) assert.doesNotMatch(`${a.n} ${a.o}`, /gucci|vuitton|guess|hugo|tommy|valentino|moschino|karl|suzavac|čakija|\b06\d[\s/-]?\d{3}/i, `${a.id} ${a.n}`)
})

test('kugla001: tabela za WooCommerce ima red za svaki artikal', () => {
  const csv = readFileSync(`${D}/podaci/kugla001-woocommerce.csv`, 'utf8')
  for (const a of k.artikli) assert.ok(csv.includes(String(a.id)), a.n)
})

test('kugla001: artikli iz kalkulatora i trake postoje', () => {
  const ids = new Set(k.artikli.map((a) => a.id))
  for (const f of ['Kalkulator.jsx', 'stranice/Pocetna.jsx', 'stranice/Prodavnica.jsx']) for (const m of readFileSync(`${IZVOR}/${f}`, 'utf8').matchAll(/(?<![\w#-])(\d{8})\b/g)) assert.ok(ids.has(+m[1]), `${f}: ${m[1]}`)
})

test('kugla001: nijedan pokret nije vezan za skrol i nema dugih crta', () => {
  for (const [f, t] of izvori()) {
    assert.doesNotMatch(t, /animation-timeline|addEventListener\('scroll'|onScroll|scroll-timeline|ScrollTrigger/, f)
    assert.doesNotMatch(t, /[—–]/, f)
  }
})

// Isti račun kao u Kalkulator.jsx, izvučen iz izvora da se ne razilaze.
test('kugla001: broj ploča pokrije zid i ne pretjera', () => {
  const t = readFileSync(`${IZVOR}/Kalkulator.jsx`, 'utf8'), racunaj = new Function(t.match(/export (function racunaj[\s\S]*?\n})/)[1] + ';return racunaj')()
  assert.equal(racunaj(350, 230, 77, 70).n, 18)
  for (const [w, h] of [[77, 70], [30, 60]]) for (let s = 100; s <= 600; s += 10) for (let v = 100; v <= 300; v += 10) {
    const r = racunaj(s, v, w, h); assert.ok(r.n * w * h >= s * v && r.n <= r.kol * r.red && Number.isFinite(r.n), `${s}x${v}: ${r.n}`)
  }
})
