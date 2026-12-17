// Meta piksel uz pristanak (src/lib/metaPiksel.js): ko je sa reklame, koji linkovi su kontakt,
// piksel samo na hunar.ba i uz "da", CSP i Politika privatnosti.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { saReklame, kanalKontakta, pokreniPiksel, trebaPitati, PIKSEL_ID, DOMEN } from '../src/lib/metaPiksel.js'
import { strogiCsp } from '../scripts/zaglavlja.mjs'
import { okvir } from '../src/okvir.js'
import { okvir as okvirEn } from '../src/okvir.en.js'
import * as privatnost from '../src/stranice/privatnost.js'
import * as privatnostEn from '../src/stranice/privatnost.en.js'

test('posjetilac sa Meta reklame se prepozna po fbclid ili utm_source', () => {
  assert.equal(saReklame('?fbclid=IwAR123'), true)
  assert.equal(saReklame('?utm_source=facebook&utm_medium=paid'), true)
  assert.equal(saReklame('?utm_source=IG'), true)
  assert.equal(saReklame('?utm_source=google'), false)
  assert.equal(saReklame(''), false)
})

test('kontakt linkovi daju kanal, ostali linkovi ne', () => {
  assert.equal(kanalKontakta('https://wa.me/387603000751?text=Zdravo'), 'WhatsApp')
  assert.equal(kanalKontakta('viber://chat?number=%2B387603000751'), 'Viber')
  assert.equal(kanalKontakta('tel:+387603000751'), 'Poziv')
  assert.equal(kanalKontakta('mailto:info@hunar.ba'), 'Mail')
  assert.equal(kanalKontakta('https://m.me/hunar'), 'Messenger')
  assert.equal(kanalKontakta('https://www.instagram.com/hunarwebstudio/'), 'Instagram')
  assert.equal(kanalKontakta('/usluge'), null)
  assert.equal(kanalKontakta('https://mrt.ba'), null)
})

test('piksel radi samo na hunar.ba i ima ID dataseta', () => {
  assert.equal(DOMEN, 'hunar.ba')
  assert.match(PIKSEL_ID, /^\d{15,16}$/)
  // u testu nema preglednika, pa se ništa ne učitava i ništa se ne pita
  assert.equal(pokreniPiksel(), false)
  assert.equal(trebaPitati(), false)
})

test('CSP dozvoljava Meta skriptu i slanje', () => {
  const csp = strogiCsp([])
  assert.match(csp, /script-src [^;]*https:\/\/connect\.facebook\.net/)
  assert.match(csp, /connect-src [^;]*https:\/\/www\.facebook\.com/)
  assert.match(csp, /img-src [^;]*https:\/\/www\.facebook\.com/)
})

test('traka ima oba jezika, a Politika privatnosti opisuje Meta kolačiće', () => {
  for (const t of [okvir.pristanak, okvirEn.pristanak]) {
    for (const k of ['oznaka', 'tekst', 'vise', 'put', 'da', 'ne']) assert.ok(t[k], k)
    assert.doesNotMatch(t.tekst, /[—–]/)
  }
  for (const t of [privatnost, privatnostEn]) {
    const tekst = JSON.stringify(t.dijelovi)
    assert.match(tekst, /Meta piksel|Meta pixel/)
    assert.match(tekst, /pristan|consent/)
    assert.doesNotMatch(tekst, /nema ni trake|no cookie consent banner/)
  }
})

test('Lead se šalje samo uz pristanak, samo s nazivom obrasca', async (t) => {
  const pixel = await import('../src/lib/metaPiksel.js?upit')
  let odluka = null
  const pozivi = []
  globalThis.window = {
    location: { hostname: DOMEN },
    localStorage: { getItem: () => odluka },
    fbq: (...args) => pozivi.push(args),
  }
  globalThis.document = { createElement: () => ({}), head: { append() {} }, addEventListener() {} }
  t.after(() => {
    delete globalThis.window
    delete globalThis.document
  })
  pixel.pratiUpit('kontakt')
  odluka = 'da'
  pixel.pratiUpit('kontakt')
  pixel.pokreniPiksel()
  pixel.pratiUpit('skica')
  pixel.pratiUpit('kontakt')
  pixel.pratiUpit('nepoznato')
  odluka = 'ne'
  pixel.pratiUpit('kontakt')
  assert.deepEqual(pozivi, [
    ['init', PIKSEL_ID],
    ['track', 'PageView'],
    ['track', 'Lead', { content_name: 'skica' }],
    ['track', 'Lead', { content_name: 'kontakt' }],
  ])
  odluka = 'da'
  window.fbq = () => { throw new Error('blokirano') }
  assert.doesNotThrow(() => pixel.pratiUpit('skica'))
})
