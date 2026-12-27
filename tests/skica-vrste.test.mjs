// Skice po djelatnostima: jedan izvor (src/skicaVrste.js) za početnu, /skica, stranice
// djelatnosti i šablon public/demoskica.html.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { skicaVrste, skicaVrsta, NA_POCETNOJ } from '../src/skicaVrste.js'
import { djelatnosti } from '../src/stranice/djelatnosti.js'
import { FAJL, ispisi } from '../scripts/skica-vrste.mjs'

const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const kontrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }

test('šablon koristi iste vrste kao sajt', () => {
  assert.equal(readFileSync(FAJL, 'utf8').replace(/\r\n/g, '\n'), ispisi(), 'pokrenuti node scripts/skica-vrste.mjs')
})

test('vrste su različite i bez dugih crta', () => {
  assert.equal(new Set(skicaVrste.map((v) => v.id)).size, skicaVrste.length)
  assert.equal(new Set(skicaVrste.map((v) => v.naslov)).size, skicaVrste.length, 'svaka djelatnost ima svoj naslov')
  assert.doesNotMatch(JSON.stringify(skicaVrste), /[–—]/)
  for (const v of skicaVrste) assert.ok(v.usluge.length >= 4, v.id)
  for (const id of NA_POCETNOJ) assert.equal(skicaVrsta(id).id, id)
})

test('tekst i dugmad se čitaju na svakoj paleti', () => {
  for (const { id, paleta: p } of skicaVrste) {
    assert.ok(kontrast(p.ak, p.akTekst) >= 4.5, `${id}: dugme`)
    for (const poz of [p.bg, p.pov]) {
      assert.ok(kontrast(p.fg, poz) >= 7, `${id}: tekst`)
      assert.ok(kontrast(p.tiho, poz) >= 4.5, `${id}: tihi tekst`)
    }
  }
})

test('svaka stranica djelatnosti ima svoju skicu', () => {
  for (const d of djelatnosti) assert.ok(skicaVrste.some((v) => v.id === d.vrsta), `${d.slug}: nema vrste ${d.vrsta}`)
  const vrsta = (slug) => djelatnosti.find((d) => d.slug === slug).vrsta
  assert.equal(vrsta('veterinare'), 'veterinar', 'veterinar ne smije dobiti zubarsku skicu')
  assert.equal(vrsta('pekare'), 'pekara')
  assert.equal(new Set(djelatnosti.map((d) => d.vrsta)).size, djelatnosti.length)
})
