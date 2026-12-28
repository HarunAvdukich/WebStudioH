// Obrasci na Kontaktu i na /skica: šta fali kažemo mi, na jeziku stranice (28. 12. 2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { jeKontakt, stavi, stoFali } from '../src/lib/obrazac.js'
import { obrazac as bs } from '../src/stranice/kontakt.js'
import { obrazac as en } from '../src/stranice/kontakt.en.js'
import { obrazac as skica } from '../src/stranice/skica.js'

test('prazna obavezna polja dobiju poruku, a neobavezna ne', () => {
  assert.deepEqual(Object.keys(stoFali({ ime: ' ', firma: '', kontakt: '', poruka: '' }, bs.fali)), ['ime', 'kontakt', 'poruka'])
  assert.deepEqual(stoFali({ ime: 'Ana', kontakt: '061 123 456', poruka: 'Treba mi stranica' }, bs.fali), {})
  assert.deepEqual(Object.keys(stoFali({}, skica.fali)), ['firma', 'djelatnost', 'kontakt'])
})

test('kontakt je mail ili broj, ne bilo šta', () => {
  for (const x of ['061 123 456', '+387 61 123 456', 'ana@firma.ba']) assert.equal(jeKontakt(x), true, x)
  for (const x of ['ana', '123', '@']) assert.equal(jeKontakt(x), false, x)
  assert.equal(stoFali({ ime: 'Ana', kontakt: '123', poruka: 'x' }, bs.fali).kontakt, bs.fali.kontaktKriv)
})

test('kad slanje ne uspije, upisani tekst ide u WhatsApp poruku', () => {
  const link = stavi('https://wa.me/1', { ime: 'Ana', firma: '', kontakt: '061', poruka: 'Shop' }, bs.polja)
  assert.equal(new URL(link).searchParams.get('text'), 'Ime: Ana\nTelefon ili mail: 061\nPoruka: Shop')
})

test('poruke postoje na oba jezika', () => {
  assert.deepEqual(Object.keys(en.fali).sort(), Object.keys(bs.fali).sort())
  assert.deepEqual(Object.keys(en.greska).sort(), Object.keys(bs.greska).sort())
})

test('Netlify i dalje vidi oba obrasca u HTML-u, a bez JavaScripta provjerava preglednik', () => {
  for (const [put, ime, polja] of [['kontakt', 'kontakt', ['ime', 'firma', 'kontakt', 'treba', 'poruka']], ['en/contact', 'kontakt', ['ime', 'kontakt', 'poruka']], ['skica', 'skica', ['firma', 'djelatnost', 'grad', 'kontakt', 'link', 'napomena']]]) {
    const html = readFileSync(`dist/${put}.html`, 'utf8')
    const forma = html.match(/<form class="ob"[\s\S]*?<\/form>/)[0]
    assert.match(forma, new RegExp(`name="${ime}" method="POST" data-netlify="true" netlify-honeypot="bot-field"`), put)
    assert.ok(forma.includes(`name="form-name" value="${ime}"`), put)
    for (const p of polja) assert.ok(forma.includes(`name="${p}"`), `${put}: ${p}`)
    assert.match(forma, /required/, put)
    assert.doesNotMatch(forma, /novalidate/i, put)
  }
})
