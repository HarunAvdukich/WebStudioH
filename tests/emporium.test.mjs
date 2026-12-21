// Skica početne za Emporium Nekretnine (demoi/emporium, gradi se u public/demo-emporium).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { filtriraj, POCETNI_FILTER } from '../demoi/emporium/src/filter.js'
import { radi } from '../demoi/emporium/src/firma.js'

const D = 'public/demo-emporium'
const html = readFileSync(`${D}/index.html`, 'utf8')
const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('emporium: noindex, unaprijed iscrtan i u budžetu', () => {
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /<h1[^>]*>Šta tražite u Brčkom\?<\/h1>/)
  assert.match(html, /application\/ld\+json/)
  assert.ok(html.length < 65 * 1024, `HTML je ${html.length}`)
  for (const [, f] of html.matchAll(/(?:src|href)="(\/demo-emporium\/[^"#]+)"/g)) assert.ok(existsSync('public' + f), `nema ${f}`)
})

test('emporium: netlify adresa i CSP za žive galerije', () => {
  assert.match(readFileSync('netlify.toml', 'utf8'), /from = "\/demo-emporium\/\*"\s+to = "\/demo-emporium\/index\.html"\s+status = 200/)
  assert.match(readFileSync('scripts/zaglavlja.mjs', 'utf8'), /connect-src 'self' https:\/\/emporium-nekretnine\.com/)
})

test('emporium: svih 349 oglasa, svaki sa slikom i opisom', () => {
  assert.equal(k.length, 349)
  for (const x of k) {
    assert.ok(x.id && x.n && x.l, `nepotpun ${x.id}`)
    assert.ok(existsSync(`${D}/slike/${x.id}.webp`) && existsSync(`${D}/podaci/oglasi/${x.id}.json`), `nema fajlova za ${x.id}`)
    assert.doesNotMatch(x.n, /[—–]/, x.n)
  }
})

test('emporium: stepenice cijena na prvom ekranu idu od jeftinije ka skupljoj i imaju velike slike', () => {
  const { stepenice } = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
  for (const [v, l] of Object.entries(stepenice)) {
    assert.ok(l.length >= 10, v)
    assert.deepEqual(l.map((x) => x.c), l.map((x) => x.c).sort((a, b) => a - b), v)
    for (const x of l) assert.ok(x.v === v && x.a === 'prodaja' && x.c < 1e6 && existsSync(`${D}/velike/${x.id}.webp`), `${v} ${x.id}`)
  }
})

test('emporium: filter po vrsti, cijeni, sobama i riječi bez kvačica', () => {
  const f = (p) => filtriraj(k, { ...POCETNI_FILTER, ...p })
  assert.ok(f({ v: 'stan', c: 150000 }).every((x) => x.v === 'stan' && x.a === 'prodaja' && x.c <= 150000))
  assert.ok(f({ a: 'najam' }).every((x) => x.a === 'najam'))
  assert.ok(f({ q: 'kuca' }).length > 0 && f({ q: '2867/ip' })[0].id === 48202)
  const j = f({ v: 'kuca', r: 'jeftino' }).filter((x) => x.c).map((x) => x.c)
  assert.deepEqual(j, [...j].sort((a, b) => a - b))
})

test('emporium: radno vrijeme u Brčkom', () => {
  assert.deepEqual(radi(new Date('2026-12-21T10:00:00Z')), { otvoreno: true, t: 'Otvoreno do 17\u00a0h' })
  assert.equal(radi(new Date('2026-12-21T19:00:00Z')).t, 'Otvaramo sutra u 9\u00a0h')
  assert.equal(radi(new Date('2026-12-26T15:00:00Z')).t, 'Otvaramo u ponedjeljak u 9\u00a0h')
})
