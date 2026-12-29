// Domena, hosting, OLX veza i obećanja iz odluka vlasnika 29. 12. 2026: isti iznos svuda, a
// skica prepozna posao iz naziva.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DOMENA, OLX_VEZA, prvaGodina } from '../src/dodaci.js'
import { skicaVrsta, skicaVrste } from '../src/skicaVrste.js'
import { skicaPoslovi, prepoznajPosao, uzPosao } from '../src/skicaPoslovi.js'

const dist = (p) => readFileSync(new URL(`../dist/${p}.html`, import.meta.url), 'utf8').replace(/&nbsp;| /g, ' ')
const izvor = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

test('OLX veza ima istu cijenu gdje god se spomene', () => {
  for (const p of ['index', 'cijene', 'usluge', 'olx', 'izrada-web-shopa']) assert.match(dist(p), new RegExp(`od ${OLX_VEZA} KM`), p)
  for (const p of ['en', 'en/pricing', 'en/services']) assert.match(dist(p), new RegExp(`from ${OLX_VEZA} KM`), p)
  assert.match(izvor('public/llms.txt'), new RegExp(`od ${OLX_VEZA} KM jednokratno`))
})

test('domena i prva godina su isti u cjenovniku i člancima', () => {
  assert.match(dist('cijene'), new RegExp(`${prvaGodina(399)} KM`))
  for (const p of ['index', 'cijene', 'izrada-web-stranica', 'savjeti/koliko-kosta-web-stranica', 'savjeti/domena-i-hosting-sta-kupiti']) assert.match(dist(p), new RegExp(`${DOMENA} KM godišnje`), p)
  assert.match(dist('savjeti/koliko-kosta-web-stranica'), new RegExp(`${prvaGodina(399)} KM`))
})

test('nijedna stranica ne obećava tri paketa niti cijenu prije razgovora', () => {
  for (const p of ['index', 'cijene', 'olx', 'zakazivanje', 'usluge']) assert.doesNotMatch(dist(p), /tri paketa|prije razgovora/, p)
})

test('paket web stranice: do 10 slika, tekst i hosting', () => {
  const t = dist('cijene')
  for (const x of ['do 10 slika', 'tekst pišemo mi', 'hosting uključen', 'Dva kruga izmjena']) assert.ok(t.includes(x), x)
})

test('skica prepozna posao iz naziva', () => {
  const vrsta = { 'Keramika Hadžić': 'usluge', 'Autolimarija Bešić': 'autoservis', 'Elektro Mujić': 'usluge', 'Pizzeria Roma': 'restoran', 'Berbernica Kod Ede': 'frizer', 'Autoškola Start': 'autoskola', 'Građevinar Zukić': 'usluge', 'Građevina Zukić': 'usluge', 'Veterinarska ambulanta Šapa': 'veterinar', 'Butik Lana': 'odjeca' }
  for (const [ime, v] of Object.entries(vrsta)) assert.equal(prepoznajPosao(ime)?.vrsta, v, ime)
  for (const ime of ['Elektronika Plus', 'Novak d.o.o.', 'Kamenica Ugostiteljstvo', '']) assert.equal(prepoznajPosao(ime), null, ime)
  assert.equal(uzPosao(skicaVrsta('usluge'), 'Keramika Hadžić').usluge[0].naziv, 'Postavljanje pločica')
  // Kad posjetilac sam izabere drugu djelatnost, naziv je ne mijenja.
  assert.equal(uzPosao(skicaVrsta('frizer'), 'Keramika Hadžić').naslov, skicaVrsta('frizer').naslov)
})

test('poslovi: vrste postoje, bez izmišljenih cijena i dugih crta', () => {
  for (const p of skicaPoslovi) {
    assert.ok(skicaVrste.some((v) => v.id === p.vrsta), p.kljuc)
    if (p.usluge) {
      assert.equal(p.usluge.length, 4, p.oznaka)
      for (const u of p.usluge) assert.doesNotMatch(String(u.cijena), /\d|KM/, u.naziv)
    }
  }
  assert.doesNotMatch(JSON.stringify(skicaPoslovi), /[–—]/)
})
