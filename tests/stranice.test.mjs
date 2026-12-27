// Tekst stranica u novom izgledu: bosanski i engleski istog oblika, glas studija,
// bez dugih crta, brojke sa datumom, meta tekst u granicama.
import { test } from 'node:test'
import assert from 'node:assert/strict'

const STRANICE = ['usluge', 'cijene', 'kontakt', 'radovi', 'o-hunaru', 'privatnost']

// Oblik: ključevi objekata i dužine nizova, bez samih tekstova.
function oblik(v) {
  if (Array.isArray(v)) return v.map(oblik)
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, oblik(v[k])]))
  return typeof v
}
function strings(v, out = []) {
  if (typeof v === 'string') out.push(v)
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out))
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out))
  return out
}
// Citati klijenata su njihove riječi: brojka u citatu ne traži datum.
const bezCitata = (v) => JSON.parse(JSON.stringify(v, (k, x) => (k === 'citat' ? undefined : x)))

for (const ime of STRANICE) {
  const bs = await import(`../src/stranice/${ime}.js`)
  const en = await import(`../src/stranice/${ime}.en.js`)

  test(`${ime}: bosanski i engleski su istog oblika`, () => {
    assert.deepEqual(oblik({ ...en, jezik: '', put: '' }), oblik({ ...bs, jezik: '', put: '' }))
    assert.equal(bs.jezik, 'bs')
    assert.equal(en.jezik, 'en')
    assert.match(en.put, /^\/en\//)
  })

  test(`${ime}: bez dugih crta`, () => {
    assert.deepEqual(strings(bs).filter((s) => /[—–]/.test(s)), [])
    assert.deepEqual(strings(en).filter((s) => /[—–]/.test(s)), [])
  })

  test(`${ime}: glas studija, ne prvo lice jednine`, () => {
    const ja = /\b(pravim|[Pp]išite mi|odgovaram|javljam|krećem|pitam|predložim|formiram|bih|kažem)\b/
    assert.deepEqual(strings(bs).filter((s) => ja.test(s)), [])
  })

  test(`${ime}: svaka velika brojka ima datum`, () => {
    // Cijene u KM nisu mjerenja, pa ne traže datum.
    const brojka = /\d[.,]\d{3}\b(?! KM)/
    for (const s of [...strings(bezCitata(bs)), ...strings(bezCitata(en))].filter((x) => brojka.test(x))) {
      assert.match(s, /2026/, s)
    }
  })

  test(`${ime}: meta naslov i opis u granicama`, () => {
    for (const t of [bs, en]) {
      assert.ok(t.seo.naslov.length >= 20 && t.seo.naslov.length <= 60, `${t.put} naslov ${t.seo.naslov.length}`)
      assert.ok(t.seo.opis.length >= 50 && t.seo.opis.length <= 160, `${t.put} opis ${t.seo.opis.length}`)
    }
  })
}

test('usluge: osam usluga, svaka sa "Pitajte za ovo"', async () => {
  for (const t of [await import('../src/stranice/usluge.js'), await import('../src/stranice/usluge.en.js')]) {
    const usluge = [...t.stepenice, t.odrzavanje].flatMap((s) => s.usluge)
    assert.equal(usluge.length, 8, t.put)
    assert.ok(usluge.every((u) => u.ime && u.uPoruci))
    assert.match(t.pitaj.poruka, /\{usluga\}/)
  }
})

test('cijene: četiri koraka, a svaka usluga ima svoj Plus u istoj kartici', async () => {
  for (const t of [await import('../src/stranice/cijene.js'), await import('../src/stranice/cijene.en.js')]) {
    assert.equal(t.koraci.lista.length, 4)
    for (const k of t.narudzba.kartice) assert.ok(t.plus.paketi.some((p) => p.ime === `${k.ime} ${t.plus.oznaka}`), k.ime)
    assert.match(t.narudzba.poruka, /\{usluga\}.*\{paket\}.*\{cijena\}\{odrzavanje\}/)
  }
})

test('radovi: svaka brojka na kartici ima datum, UPTOS se ne pojavljuje', async () => {
  for (const t of [await import('../src/stranice/radovi.js'), await import('../src/stranice/radovi.en.js')]) {
    for (const r of t.radovi) for (const b of r.brojke || []) assert.match(b.datum, /2026/, `${r.slug}: ${b.opis}`)
    assert.doesNotMatch(JSON.stringify(t), /uptos/i)
  }
})

test('o hunaru: bez broja ljudi i bez "jednog čovjeka"', async () => {
  for (const t of [await import('../src/stranice/o-hunaru.js'), await import('../src/stranice/o-hunaru.en.js')]) {
    assert.doesNotMatch(JSON.stringify(t), /jednog (čovjeka|majstora)|jedan majstor|one-person|one person|solo/i)
  }
})

test('cijene: uz osnovne pakete stoji Plus za svaku uslugu', async () => {
  for (const t of [await import('../src/stranice/cijene.js'), await import('../src/stranice/cijene.en.js')]) {
    const osnovni = t.narudzba.kartice.filter((k) => k.paket)
    assert.equal(osnovni.length, 3, t.put)
    assert.equal(t.plus.paketi.length, 3, t.put)
    for (const p of t.plus.paketi) {
      assert.match(p.ime, /Plus$/)
      assert.match(p.cijena, /\d KM$/)
      assert.ok(p.stavke.length >= 4, p.ime)
    }
  }
})
