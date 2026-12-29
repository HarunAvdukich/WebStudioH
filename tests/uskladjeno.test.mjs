// Isti podatak svuda stoji isti: cijene, recenzije i mjerenja (ocjena stranice 27. 12. 2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { recenzije } from '../src/recenzije.js'
import { POCETNA } from '../src/mjerenja.js'
import { cijeneOd } from '../src/stranice/gradovi.js'
import * as bs from '../src/stranice/radovi.js'
import * as en from '../src/stranice/radovi.en.js'
import { googleRecenzije } from '../src/recenzije.js'
import { placanje } from '../src/placanje.js'
import { skicaVrsteEn } from '../src/skicaVrste.en.js'
import { NA_POCETNOJ } from '../src/skicaVrste.js'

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
  for (const f of ['naslovna.css']) {
    const css = citaj(`src/components/naslovna/${f}`)
    for (const m of css.matchAll(/font-family:([^;}]*Urbanist[^;}]*)/g)) assert.match(m[1], /^\s*'Urbanist Variable'/, f)
  }
})

test('Google recenzije: broj odgovara listi, od riječi do riječi na početnoj, O Hunaru', () => {
  assert.equal(googleRecenzije.lista.length, googleRecenzije.broj)
  for (const f of ['index', 'o-nama']) for (const r of googleRecenzije.lista) assert.ok(tekst(`dist/${f}.html`).includes(r.bs), `${f}: ${r.ko}`)
  for (const f of ['en', 'en/about']) for (const r of googleRecenzije.lista) assert.ok(tekst(`dist/${f}.html`).includes(r.en), `${f}: ${r.ko}`)
})

test('plaćanje: 30% poslije demo verzije, isto na početnoj i Cijenama, bez avansa', () => {
  for (const [j, stranice] of [['bs', ['index', 'cijene']], ['en', ['en', 'en/pricing']]]) {
    for (const f of stranice) {
      const t = tekst(`dist/${f}.html`)
      assert.ok(t.includes(placanje[j].kratko), `${f}: kratko`)
      // Na početnoj plaćanje objašnjavaju koraci, pa se odgovor ne ponavlja u pitanjima.
      if (/cijene|pricing/.test(f)) assert.ok(t.includes(placanje[j].odgovor), `${f}: odgovor`)
      assert.doesNotMatch(t, /avans|upfront payment/i, f)
    }
  }
})

test('skica na engleskoj početnoj ima prevod za svaku djelatnost', () => {
  assert.deepEqual(Object.keys(skicaVrsteEn).sort(), [...NA_POCETNOJ].sort())
  for (const [id, v] of Object.entries(skicaVrsteEn)) assert.equal(v.usluge.length, 4, id)
})

test('Savjeti: svaki članak je u tačno jednoj temi, a istaknuti postoji', async () => {
  const { teme, izdvojeno } = await import('../src/stranice/savjeti.js')
  const clanci = readdirSync('src/content/posts').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort()
  assert.deepEqual(teme.flatMap((x) => x.clanci).sort(), clanci)
  assert.ok(clanci.includes(izdvojeno.slug))
})

test('engleske stranice nemaju bosanskog teksta', () => {
  const imena = /Avdukić|Brčko|Široki Brijeg/g
  const put = 'dist/en'
  const fajlovi = ['dist/en.html', ...readdirSync(put, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => `${put}/${f}`)]
  assert.ok(fajlovi.length > 8)
  for (const f of fajlovi) {
    const t = tekst(f).replace(/^.*?<body/s, '').replace(imena, '')
    assert.doesNotMatch(t, /[čćžšđ]|\b(Besplatna|Pogledajte|Pišite|stranica)\b/i, `${f}: ${t.match(/.{0,40}([čćžšđ]|\b(Besplatna|Pogledajte|Pišite|stranica)\b).{0,30}/i)?.[0]}`)
  }
})

const clanci = () => readdirSync('src/content', { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => `src/content/${f}`)

test('održavanje je 50 KM mjesečno svuda, i u člancima', async () => {
  const { MJESECNO, GODISNJE } = await import('../src/odrzavanje.js')
  assert.deepEqual([MJESECNO, GODISNJE], [50, 600])
  for (const f of clanci()) assert.doesNotMatch(citaj(f), /\b(od )?99 KM|1\.188 KM|891 KM/, `${f}: stara cijena održavanja`)
  for (const f of ['index', 'cijene', 'usluge']) assert.ok(tekst(`dist/${f}.html`).includes('50 KM mjesečno'), f)
  for (const f of ['en', 'en/pricing', 'en/services']) assert.ok(tekst(`dist/${f}.html`).includes('50 KM a month'), f)
  for (const f of ['odrzavanje-web-stranice', 'odrzavanje-web-shopa']) assert.match(citaj(`src/content/posts/${f}.md`), /50 KM/, f)
})

test('399 KM je one page stranica, na početnoj, Cijenama i Uslugama', () => {
  for (const f of ['index', 'cijene', 'usluge']) assert.match(tekst(`dist/${f}.html`), /one page/i, f)
})

test('dostupni smo svaki dan, 0 do 24: nigdje nema starog radnog vremena', () => {
  const fajlovi = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html') && !/(^|[\\/])(demo|skica|sati|kalkulator)/.test(f)).map((f) => `dist/${f}`)
  assert.ok(fajlovi.length > 60)
  for (const f of fajlovi) {
    // demo skice izmišljenih firmi imaju svoje radno vrijeme
    const t = tekst(f)
    assert.doesNotMatch(t, /ponedjeljak do petak|Monday to Friday|radnim danima|on working days|09:00 do 17:00/i, f)
  }
  for (const f of ['index', 'kontakt', 'o-nama']) assert.match(tekst(`dist/${f}.html`), /svaki dan, 0 do 24/, f)
  for (const f of ['en', 'en/contact', 'en/about']) assert.match(tekst(`dist/${f}.html`), /every day, 24\/7/, f)
})

test('svaka slika koju stranica traži postoji', () => {
  const fajlovi = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html') && !/(^|[\\/])demo/.test(f)).map((f) => `dist/${f}`)
  const nema = new Set()
  for (const f of fajlovi) for (const m of citaj(f).matchAll(/<img[^>]+src="(\/[^"?]+)/g)) if (!existsSync(`dist${decodeURI(m[1])}`)) nema.add(`${f}: ${m[1]}`)
  assert.deepEqual([...nema], [])
})
