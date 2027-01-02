// Zajednički okvir: tekst, a poslije gradnje i markup u dist (dodaje se u kasnijim zadacima).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import * as okvir from '../src/okvir.js'

function strings(value, out = []) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out))
  return out
}
const tekst = strings(Object.fromEntries(Object.entries(okvir)))

test('tekst okvira nema dugu ni srednju crtu', () => {
  assert.deepEqual(tekst.filter((s) => /[—–]/.test(s)), [])
})

test('meni vodi samo na unutrašnje stranice', () => {
  assert.ok(okvir.meni.length >= 6)
  for (const m of okvir.meni) assert.match(m.put, /^\/[a-z-]+$/)
})

test('WhatsApp ima unaprijed upisanu poruku', () => {
  assert.match(okvir.whatsappLink, /^https:\/\/wa\.me\/387603000751\?text=/)
})

test('404 tekst je sa platna', () => {
  assert.equal(okvir.nePostoji.naslov, 'Ova stranica ne postoji.')
  assert.equal(okvir.nePostoji.podnaslov, 'Ali Vaša može.')
})

test('naslov kartice postoji na oba jezika', () => {
  assert.ok(okvir.naslovKartice.bs.includes('Hunar'))
  assert.ok(okvir.naslovKartice.en.includes('Hunar'))
})

test('index.html vraća običnu stranicu ako se pokreti ne jave', () => {
  const html = readFileSync('index.html', 'utf8')
  assert.match(html, /dataset\.pokreti/)
  assert.match(html, /dataset\.kz/)
})

// ---------- poslije gradnje (npm run build) ----------
const DIST = 'dist'
function htmlFiles(dir = DIST) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) {
      if (p !== join(DIST, 'admin')) out.push(...htmlFiles(p))
    } else if (name.endsWith('.html')) out.push(p)
  }
  return out
}
const stranice = existsSync(DIST)
  ? htmlFiles().map((file) => ({ put: relative(DIST, file).split(sep).join('/'), html: readFileSync(file, 'utf8') }))
  : []
// sati.html je skrivena evidencija rada za klijenta: namjerno bez okvira sajta (tests/seo.test.mjs).
// Demoi (kalkulator-registracije.html, demo-termini.html) glume sajt kupca, pa su i oni bez okvira.
const BEZ_OKVIRA = ['demo-mideco.html', 'sati.html', 'demo-mt-komex.html', 'demo-usisivaci.html', 'demo-replast.html', 'demo-unaxtreme.html', 'demo-kamen-kevric.html', 'demo-unibuild.html', 'demo-unibuild-2.html', 'demo-tb-cars.html', 'kalkulator-registracije.html', 'demo-termini.html', 'demo-prevoz.html', 'demo-viena.html', 'demo-saskas.html', 'demo-saskas-kurs.html', 'demoskica.html', 'demo-dalila.html', 'demo-mart.html', 'demo-beauty-nails.html', 'demo-beauty-salon-zana.html', 'demo-mej.html', 'demo-cirkus-zubek.html', 'demo-drvoart.html', 'demo-fazila.html', 'demo-moj-osmijeh.html', 'demo-manocnc.html', 'demo-laganin.html', 'demo-konoba-jelen.html', 'demo-faah.html', 'demo-the-nest.html', 'demo-metal-gradnja-ado.html', 'demo-autoskola-golf.html', 'demo-autoskola-subasic.html', 'demo-dellshop/index.html', 'demo-zakimobil/index.html', 'demo-autobecarevic/index.html', 'demo-mafashion/index.html', 'demo-abrol/index.html', 'demo-vetanova/index.html', 'demo-taxi-crnalic/index.html', 'demo-autodom/index.html', 'demo-yoshan/index.html', 'demo-emporium/index.html', 'demo-emporium-2/index.html', 'demo-motoshop/index.html', 'demo-nino1805/index.html', 'demo-dzan/index.html', 'demo-masterfitness/index.html', 'demo-pet-vet/index.html', 'demo-bravarija-maric/index.html', 'demo-vortex/index.html', 'demo-ars-group.html', 'demo-konatar.html', 'demo-techzone/index.html', 'demo-kugla001/index.html', 'demo-cottages-relax.html', 'demo-green-river-rafting.html', 'demo-apartments-ajla.html', 'demo-royal-apartmani.html', 'demo-camping-999.html', 'demo-ab-mont.html', 'demo-rd-madraci.html', 'demo-dzenan-elektricar.html']
const saOkvirom = stranice.filter((s) => !BEZ_OKVIRA.includes(s.put))
const ostale = saOkvirom.filter((s) => s.put !== 'index.html' && s.put !== 'en.html')
const pocetne = saOkvirom.filter((s) => s.put === 'index.html' || s.put === 'en.html')

test('dist postoji za provjere okvira', () => {
  assert.ok(ostale.length > 5, 'prvo pokreni npm run build')
})

test('ostale stranice imaju novo zaglavlje sa menijem, a ne staro', () => {
  for (const s of ostale) {
    assert.match(s.html, /class="ok-zaglavlje/, s.put)
    assert.match(s.html, s.put.startsWith('en/') ? /href="\/en\/services"/ : /href="\/usluge"/, s.put)
    assert.doesNotMatch(s.html, /class="nav[ "]/, s.put)
  }
})

// Obje početne crta ista komponenta (naslovna/Naslovna.jsx), a okvir je zajednički od 28. 12. 2026
// (da je isti kao na ostalim stranicama, provjerava dosljedno.test.mjs).
test('početna na oba jezika ima zajednički okvir i svoj sadržaj', () => {
  const jezici = {
    'index.html': [/<h2>Usluge<\/h2>/, /href="\/politika-privatnosti"/, /i još dosta projekata/i, /lang="bs"/],
    'en.html': [/<h2>Contact<\/h2>/, /href="\/en\/privacy"/, /and quite a few more/i, /class="h" lang="en"/],
  }
  for (const [put, trazi] of Object.entries(jezici)) {
    const s = stranice.find((x) => x.put === put)
    assert.ok(s, put)
    for (const r of [...trazi, /class="page page--naslovna"/, /<header class="ok-zaglavlje/, /<footer class="ok-podnozje/, /aria-controls="ok-meni"/, /class="ok-traka/, /href="tel:\+387603000751"/, /Harun Avdukić/]) assert.match(s.html, r, put)
    assert.doesNotMatch(s.html, /<header class="zag|<footer class="pod|kz-zaglavlje/, put)
    assert.equal((s.html.match(/<h1[\s>]/g) || []).length, 1, put)
  }
})

test('direktno otvaranje grada i studije dobije zajedničke stilove prije JavaScripta', () => {
  const grad = stranice.find((s) => s.put === 'izrada-web-stranica/sarajevo.html')
  const studija = stranice.find((s) => s.put === 'radovi/mrt.html')
  assert.match(grad.html, /<link rel="stylesheet"[^>]+href="\/assets\/stranica-[^"]+\.css"/)
  assert.match(studija.html, /<link rel="stylesheet"[^>]+href="\/assets\/(Studija|GalerijaSnimaka)-[^"]+\.css"/)
})

test('engleska početna ne preloada animacijske pakete prije interakcije', () => {
  const s = stranice.find((x) => x.put === 'en.html')
  assert.doesNotMatch(s.html, /rel="modulepreload"[^>]+href="[^"]+(?:ScrollTrigger|lenis)-[^"]+\.js"/)
})

test('ostale stranice imaju novo podnožje, bez starog podnožja i WhatsApp balona', () => {
  for (const s of ostale) {
    assert.match(s.html, /class="ok-podnozje/, s.put)
    assert.match(s.html, s.put.startsWith('en/') ? /href="\/en\/privacy"/ : /href="\/politika-privatnosti"/, s.put)
    assert.match(s.html, /href="tel:\+387603000751"/, s.put)
    assert.doesNotMatch(s.html, /class="footer[ "]/, s.put)
    assert.doesNotMatch(s.html, /wa-fab/, s.put)
  }
})

test('svaka stranica ima zavjesu za prelaz', () => {
  for (const s of saOkvirom) assert.match(s.html, /class="ok-zavjesa"/, s.put)
})

test('sve stranice imaju traku za telefon i dugme za vrh', () => {
  for (const s of [...pocetne, ...ostale]) {
    assert.match(s.html, /class="ok-traka/, s.put)
    assert.match(s.html, /class="ok-vrh/, s.put)
  }
})

test('404: tekst sa platna, put nazad i WhatsApp', () => {
  const s = stranice.find((x) => x.put === '404.html')
  assert.ok(s, 'nema dist/404.html')
  assert.match(s.html, /Ova stranica ne postoji\./)
  assert.match(s.html, /Ali Vaša može\./)
  assert.doesNotMatch(s.html, /<h1[^>]*>[^]*?data-pokret="slozi"[^]*?<\/h1>/)
  assert.match(s.html, /class="ok-404__znak"[^>]*data-pokret="crtaj"/)
  assert.match(s.html, /href="\/"/)
  assert.match(s.html, /wa\.me\/387603000751/)
})
