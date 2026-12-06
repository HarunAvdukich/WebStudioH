// Izbor kanala (src/lib/kanali.js): WhatsApp dugme otvara izbor, poruka ide u WhatsApp i Viber,
// za Messenger i Instagram se kopira; statistika i piksel broje sva četiri kanala.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { otvaraIzbor, tekstPoruke, kanali, saOznakom } from '../src/lib/kanali.js'
import { dogadjajZaLink } from '../src/lib/statistika.js'
import { kanalKontakta } from '../src/lib/metaPiksel.js'
import { okvir } from '../src/okvir.js'
import { okvir as okvirEn } from '../src/okvir.en.js'

const wa = 'https://wa.me/387603000751?text=' + encodeURIComponent('Zdravo, zanima me web shop.')

test('izbor otvara samo WhatsApp link', () => {
  assert.equal(otvaraIzbor(wa), true)
  assert.equal(otvaraIzbor('https://wa.me/387603000751'), true)
  assert.equal(otvaraIzbor('tel:+387603000751'), false)
  assert.equal(otvaraIzbor('/cijene'), false)
})

test('četiri kanala, WhatsApp prvi, poruka u WhatsApp i Viber', () => {
  const k = kanali(wa)
  assert.deepEqual(k.map((x) => x.id), ['whatsapp', 'viber', 'messenger', 'instagram'])
  assert.equal(k[0].href, wa)
  assert.equal(tekstPoruke(wa), 'Zdravo, zanima me web shop.')
  assert.match(k[1].href, /^viber:\/\/chat\?number=%2B387603000751&draft=Zdravo/)
  assert.equal(k[2].href, 'https://m.me/hunarweb')
  assert.equal(k[3].href, 'https://ig.me/m/hunarwebstudio')
  assert.equal(k[2].kopiraj && k[3].kopiraj, true)
  // bez poruke nema drafta, a kopiranje ima samo uz zadani tekst
  const bez = kanali('https://wa.me/387603000751')
  assert.equal(bez[1].href, 'viber://chat?number=%2B387603000751')
  assert.equal(bez[2].kopiraj, false)
  const zadano = kanali('https://wa.me/387603000751', okvir.kanali.zadano)
  assert.equal(zadano[2].kopiraj && zadano[3].kopiraj, true)
  assert.equal(zadano[0].kopiraj || zadano[1].kopiraj, false)
})

test('statistika i piksel broje sve kanale iz izbora', () => {
  for (const k of kanali(wa)) {
    assert.ok(dogadjajZaLink(k.href), k.id)
    assert.ok(kanalKontakta(k.href), k.id)
  }
})

test('tekst izbora na oba jezika, bez dugih crta', () => {
  for (const t of [okvir.kanali, okvirEn.kanali]) {
    for (const k of ['naslov', 'podnaslov', 'kopirano', 'zadano', 'gotovo', 'gotovoUput', 'oznakaReklame', 'pozovite', 'zatvori']) {
      assert.ok(t[k], k)
      assert.doesNotMatch(t[k], /[—–]/)
    }
  }
})

test('oznaka reklame ide na kraj poruke, jednom, i u Viber draft', () => {
  const o = okvir.kanali.oznakaReklame
  const sa = saOznakom(wa, o, okvir.kanali.zadano)
  assert.equal(tekstPoruke(sa), `Zdravo, zanima me web shop. ${o}`)
  assert.equal(saOznakom(sa, o), sa)
  assert.match(kanali(sa)[1].href, new RegExp(encodeURIComponent(o).slice(0, 20)))
  // link bez teksta dobije zadanu poruku i oznaku
  assert.equal(tekstPoruke(saOznakom('https://wa.me/387603000751', o, okvir.kanali.zadano)), `${okvir.kanali.zadano} ${o}`)
  // bez oznake (nije sa reklame) link ostaje isti, a ne-WhatsApp link se ne dira
  assert.equal(saOznakom(wa, ''), wa)
  assert.equal(saOznakom('tel:+387603000751', o), 'tel:+387603000751')
  // statistika i dalje čita uslugu iz poruke
  assert.deepEqual(dogadjajZaLink(sa).podaci, { usluga: 'web shop' })
})
