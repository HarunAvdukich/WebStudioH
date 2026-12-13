// Besplatna provjera sajta: račun bez mreže (src/lib/provjera.js) i stranica u dist-u.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { analiziraj, jeJavnaIp, normalizirajAdresu, rijecOcjene } from '../src/lib/provjera.js'

const dist = existsSync('dist/index.html')

const DOBRA = `<!doctype html><html lang="bs"><head>
<title>Frizerski salon Aida, Mostar</title>
<meta name="description" content="Frizerski salon u Mostaru: šišanje, farbanje i njega kose. Zakažite termin online ili nazovite, radimo svaki dan.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta property="og:title" content="Aida"><meta property="og:image" content="/a.png">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"HairSalon","name":"Frizerski salon Aida","address":"Mostar"}</script></head>
<body><h1>Frizerski salon Aida</h1><a href="tel:+38761000000">Pozovite</a><form></form>
<img src="a.jpg" alt="Salon"><p>${'riječ '.repeat(200)}</p></body></html>`

test('adresa: dodaje https, odbija lokalne i brojčane adrese i neobične portove', () => {
  assert.equal(normalizirajAdresu('vasafirma.ba'), 'https://vasafirma.ba/')
  assert.equal(normalizirajAdresu('http://vasafirma.ba/o-nama#x'), 'http://vasafirma.ba/o-nama')
  for (const lose of ['', 'localhost', 'http://127.0.0.1/', 'http://10.0.0.5', 'http://[::1]/', 'firma', 'ftp://firma.ba', 'https://firma.ba:8080', 'https://a:b@firma.ba', 'http://firma.local', 'javascript:alert(1)']) {
    assert.equal(normalizirajAdresu(lose), '', lose)
  }
})

test('IP adrese: javne prolaze, privatne i rezervisane ne', () => {
  for (const ok of ['8.8.8.8', '93.184.216.34', '2606:4700:4700::1111']) assert.equal(jeJavnaIp(ok), true, ok)
  for (const ne of ['127.0.0.1', '10.1.2.3', '172.16.0.1', '172.31.255.255', '192.168.1.1', '169.254.169.254', '100.64.0.1', '0.0.0.0', '::1', 'fd00::1', 'fe80::1', '::ffff:10.0.0.1', '', 'nije-ip']) {
    assert.equal(jeJavnaIp(ne), false, ne)
  }
  assert.equal(jeJavnaIp('172.32.0.1'), true)
})

test('dobra stranica prolazi skoro sve', () => {
  const r = analiziraj(DOBRA, { url: 'https://aida.ba/', ms: 400, bajtova: 20000, kompresija: true, sitemap: true })
  assert.deepEqual(r.nalazi.filter((n) => n.stanje === 'popravi').map((n) => n.id), [])
  assert.equal(r.ocjena, 100)
  assert.equal(r.uredu, r.ukupno)
})

test('prazna stranica dobija nisku ocjenu i najvažnije popravke', () => {
  const r = analiziraj('<html><body><div id="root"></div></body></html>', { url: 'http://stara.ba/', ms: 4000, bajtova: 900000, kompresija: false, sitemap: false })
  const ids = r.nalazi.filter((n) => n.stanje === 'popravi').map((n) => n.id)
  for (const id of ['https', 'telefon', 'kontakt', 'naslov', 'opis', 'h1', 'tekst', 'odgovor', 'kompresija', 'velicina', 'sitemap']) assert.ok(ids.includes(id), id)
  assert.ok(r.ocjena < 30, String(r.ocjena))
  assert.equal(rijecOcjene(r.ocjena), 'Treba ozbiljan rad')
  assert.equal(rijecOcjene(100), 'Dobra osnova')
})

test('noindex se hvata, a slike bez opisa se broje', () => {
  const r = analiziraj('<meta name="robots" content="noindex, nofollow"><img src="a"><img src="b" alt="x"><img src="c" alt="">', { url: 'https://x.ba/' })
  assert.equal(r.nalazi.find((n) => n.id === 'indeksiranje').stanje, 'popravi')
  const alt = r.nalazi.find((n) => n.id === 'alt')
  assert.equal(alt.stanje, 'popravi')
  assert.match(alt.nalaz, /2 od 3/)
})

test('tekstovi nemaju duge crte, a nalaz uvijek ima naslov i poruku', () => {
  const r = analiziraj('<html></html>', { url: 'http://x.ba/', ms: 9000, bajtova: 999999, kompresija: false, sitemap: false })
  for (const n of r.nalazi) {
    assert.ok(n.naslov && n.nalaz, n.id)
    assert.doesNotMatch(n.naslov + n.nalaz, /[—–]/, n.id)
  }
})

test('stranica /provjera je izgrađena, u sitemapu i llms.txt, a funkcija postoji', { skip: !dist }, () => {
  assert.ok(existsSync('dist/provjera.html'))
  const html = readFileSync('dist/provjera.html', 'utf8')
  assert.match(html, /Besplatna provjera/)
  assert.doesNotMatch(html, /noindex/)
  assert.ok(readFileSync('dist/sitemap.xml', 'utf8').includes('https://hunar.ba/provjera'))
  assert.ok(readFileSync('public/llms.txt', 'utf8').includes('https://hunar.ba/provjera'))
  assert.ok(existsSync('netlify/functions/provjera.mjs'))
})

test('tekst stranice ima sve ključeve koje alat koristi, bez dugih crta', async () => {
  const t = await import('../src/stranice/provjera.js')
  for (const k of ['ocjena', 'od', 'sazetak', 'popraviti', 'uredu', 'mjerenje', 'brzina', 'skica', 'posalji', 'nad']) assert.ok(t.alat.rezultat[k], `alat.rezultat.${k}`)
  for (const k of ['oznaka', 'prazno', 'dugme', 'radim', 'nepravilna', 'nedostupno', 'nijeStranica', 'greska', 'napomena']) assert.ok(t.alat[k], `alat.${k}`)
  assert.ok(t.seo.naslov.length <= 70 && t.seo.opis.length <= 160)
  assert.doesNotMatch(JSON.stringify(t), /[—–]/)
})
