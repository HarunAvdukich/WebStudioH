// Oko 160 pitanja kakva ljudi pišu, svako sa provjerom prema katalogu. Ovdje odgovaraju pravila bez modela, dakle ono što
// posjetilac dobije kad Google ne radi. Isti spisak na pravom asistentu: node demoi/emporium/asistent/proba.mjs <adresa>
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PROBNA, ocijeni, trebaju } from '../demoi/emporium/asistent/probna-pitanja.mjs'
import { PREDLOSCI, NA_OGLASU } from '../demoi/emporium/asistent/predlosci.mjs'
import { pripremi } from '../demoi/emporium/asistent/pretraga.mjs'
import { bezModela } from '../netlify/functions/emporium-pitanje.mjs'

const D = 'public/demo-emporium/podaci/', katalog = JSON.parse(readFileSync(`${D}katalog.json`, 'utf8')), svi = new Map(katalog.map((x) => [x.id, JSON.parse(readFileSync(`${D}nekretnine/${x.id}.json`, 'utf8'))]))
const det = (id) => svi.get(id), l = pripremi(katalog, det), SAD = new Date('2026-12-28T10:00:00+01:00')

test('asistent: na sva probna pitanja odgovara tačno ili uputi agentici', () => {
  const r = new Map(), lose = []
  for (const p of PROBNA) {
    const o = p.poslije && r.get(p.poslije), ranije = o ? [{ ja: true, t: p.poslije, o: [] }, { ja: false, t: o.odgovor, o: o.oglasi }] : []
    const d = bezModela({ pitanje: p.q, oglas: p.na || null, ranije }, { katalog, l }, SAD), z = ocijeni({ ...p, granica: o && Math.min(...o.oglasi.map((id) => katalog.find((x) => x.id === id).c)) }, d, katalog, det)
    r.set(p.q, d); if (z.length) lose.push(`${p.q} -> ${z.join('; ')} | ${d.odgovor}`)
  }
  assert.deepEqual(lose, [])
})

test('asistent: provjera probnih pitanja hvata pogrešan odgovor', () => {
  const p = PROBNA.find((q) => q.q === 'kuća sa bazenom'), dobri = trebaju(p.t, katalog, det), los = katalog.find((x) => x.v === 'stan')
  assert.ok(dobri.length > 0 && ocijeni(p, { odgovor: 'Imamo.', oglasi: [los.id], kontakt: false }, katalog, det).length > 0)
  assert.deepEqual(ocijeni(p, { odgovor: `U ponudi su ${dobri.length} kuće.`, oglasi: dobri.slice(0, 4).map((x) => x.id), jos: { n: dobri.length } }, katalog, det), [])
  const b = PROBNA.find((q) => q.q === 'Ima li bazen?')
  assert.ok(ocijeni(b, { odgovor: 'Da, ima bazen.', oglasi: [], kontakt: true }, katalog, det).length > 0)
})

test('Emporium asistent: svih 12 predložaka ima odgovor i bez modela', () => {
  const opci = Object.values(PREDLOSCI).flat()
  assert.equal(opci.length + NA_OGLASU.length, 12)
  for (const pitanje of [...opci, ...NA_OGLASU]) {
    const oglas = NA_OGLASU.includes(pitanje) ? 48020 : null
    const r = bezModela({ pitanje, oglas }, { katalog, l }, SAD)
    assert.equal(r.stanje, 'ok', pitanje)
    if (pitanje === NA_OGLASU[0]) {
      assert.ok(r.odgovor.includes(katalog.find((q) => q.id === oglas).n))
      assert.match(r.odgovor, /145.000 KM/)
    }
    if (pitanje === PREDLOSCI.Najam[0]) {
      assert.ok(r.oglasi.length)
      for (const id of r.oglasi) {
        const x = katalog.find((q) => q.id === id)
        assert.ok(x.a === 'najam' && x.c <= 600 && x.v === 'stan')
      }
    }
  }
})
