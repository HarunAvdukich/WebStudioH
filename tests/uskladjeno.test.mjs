// Isti podatak svuda stoji isti: cijene, recenzije i mjerenja (ocjena stranice 27. 12. 2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { recenzije } from '../src/recenzije.js'
import { POCETNA } from '../src/mjerenja.js'
import { cijeneOd } from '../src/stranice/gradovi.js'
import * as bs from '../src/stranice/radovi.js'
import * as en from '../src/stranice/radovi.en.js'

const citaj = (f) => readFileSync(f, 'utf8')
const tekst = (f) => citaj(f).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

test('jedan klijent, jedna recenzija', () => {
  for (const r of Object.values(recenzije)) {
    assert.equal(bs.radovi.find((x) => x.ime === r.ime).citat.tekst, r.bs)
    assert.equal(en.radovi.find((x) => x.ime === r.ime).citat.tekst, r.en)
    assert.ok(tekst('dist/index.html').includes(r.bs), `početna: ${r.ime}`)
    assert.doesNotMatch(r.bs + r.en, /[–—]/)
  }
})

test('početna kaže iste početne cijene kao Cijene', () => {
  const t = tekst('dist/index.html')
  for (const c of Object.values(cijeneOd)) assert.ok(t.includes(c), c)
  assert.doesNotMatch(t, /Cijena po dogovoru|tri paketa/)
})

test('mjerenje početne je isto na svim stranicama', () => {
  for (const f of ['cijene', 'usluge', 'o-nama', 'en/pricing', 'en/services', 'en/about']) {
    const t = tekst(`dist/${f}.html`)
    assert.doesNotMatch(t, /29\. 9\. 2026|29 Sep 2026/, `${f}: staro mjerenje`)
  }
  assert.ok(POCETNA.brzina <= 100)
})

test('početna učitava pismo pod imenom koje fajl nosi', () => {
  for (const f of ['naslovna.css', 'skice.css']) {
    const css = citaj(`src/components/naslovna/${f}`)
    for (const m of css.matchAll(/font-family:([^;}]*Urbanist[^;}]*)/g)) assert.match(m[1], /^\s*'Urbanist Variable'/, f)
  }
})
