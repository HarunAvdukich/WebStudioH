// Skica sajta Master Fitness (demoi/masterfitness, gradi se u public/demo-masterfitness).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { CLANARINE, PROGRAMI, cijena } from '../demoi/masterfitness/src/podaci.js'

const D = 'public/demo-masterfitness'

test('masterfitness: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-masterfitness\/app\/index-[\w-]+\.js/)
  for (const f of ['logo.svg', 'sala.webp', 'sala-m.webp', 'og.jpg']) assert.ok(existsSync(`${D}/slike/${f}`), `nema ${f}`)
})

test('masterfitness: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-masterfitness\/\*"\s+to = "\/demo-masterfitness\/index\.html"\s+status = 200/)
})

test('masterfitness: popust za trajanje samo na mjesečne članarine', () => {
  const po = (id) => CLANARINE.find((c) => c.id === id)
  assert.deepEqual(cijena(po('puna'), 1), { ukupno: 85, mjesecno: 85, usteda: 0 })
  assert.deepEqual(cijena(po('puna'), 12), { ukupno: 765, mjesecno: 63.75, usteda: 255 })
  assert.equal(cijena(po('jutarnja'), 6).ukupno, 288)
  assert.deepEqual(cijena(po('jedan'), 12), { ukupno: 15, mjesecno: null, usteda: 0 })
})

test('masterfitness: termini grupnih treninga staju u raspored', () => {
  for (const p of PROGRAMI) {
    assert.ok(['18:00', '19:00', '20:00'].includes(p.sat), p.ime)
    assert.ok(p.dani.length && p.dani.every((d) => d >= 0 && d <= 4), p.ime)
  }
})
