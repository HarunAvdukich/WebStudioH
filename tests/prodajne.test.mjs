// Prodajne stranice, usluge i članci: ono što kupac mora naći bez traženja. Čita gotov dist.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const dist = existsSync('dist')
const citaj = (put) => readFileSync(`dist${put}.html`, 'utf8')
const cist = (h) => h.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
const jsonLd = (html) => [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1]))
const wa = (html) => [...html.matchAll(/href="https:\/\/wa\.me\/387603000751\?text=([^"]+)"/g)].map((m) => decodeURIComponent(m[1].replace(/&amp;/g, '&')))

const PRODAJNE = [
  { put: '/izrada-web-shopa', osnovno: 'od 899 KM', plus: 'od 1.799 KM', usluga: 'web shop' },
  { put: '/izrada-web-stranica', osnovno: 'od 399 KM', plus: 'od 799 KM', usluga: 'web stranica' },
]

test('prodajne stranice: Osnovno i Plus su odmah poslije prvog ekrana, prije dokaza', { skip: !dist }, () => {
  for (const s of PRODAJNE) {
    const html = citaj(s.put)
    const paketi = html.indexOf('id="paketi"')
    const dokaz = html.indexOf('id="dokaz"')
    const koraci = html.indexOf('id="koraci"')
    const pitanja = html.indexOf('id="pitanja"')
    assert.ok(html.indexOf('<h1') < paketi && paketi < dokaz && dokaz < koraci && koraci < pitanja, `${s.put}: redoslijed`)
    const dio = cist(html.slice(paketi, dokaz))
    assert.ok(dio.includes(s.osnovno) && dio.includes(s.plus), `${s.put}: cijene paketa`)
    // Između vrha i paketa nema drugog dijela.
    assert.equal((html.slice(html.indexOf('<h1'), paketi).match(/<section/g) || []).length, 0, `${s.put}: dio ispred paketa`)
  }
})

test('prodajne stranice: poziv poslije cijene i poslije dokaza, svaki sa svojom porukom', { skip: !dist }, () => {
  for (const s of PRODAJNE) {
    const html = citaj(s.put)
    const [paketi, dokaz, koraci] = ['id="paketi"', 'id="dokaz"', 'id="koraci"'].map((x) => html.indexOf(x))
    const uzCijenu = wa(html.slice(paketi, dokaz))
    const uzDokaz = wa(html.slice(dokaz, koraci))
    assert.ok(uzCijenu.some((p) => p.includes(`zanima me ${s.usluga}, paket Osnovno`)), `${s.put}: Osnovno`)
    assert.ok(uzCijenu.some((p) => p.includes(`zanima me ${s.usluga}, paket Plus`)), `${s.put}: Plus`)
    assert.equal(uzDokaz.length, 1, `${s.put}: poziv uz dokaz`)
    assert.match(uzDokaz[0], new RegExp(`zanima me ${s.usluga}`), s.put)
    const sve = wa(html.slice(html.indexOf('<h1'), html.indexOf('</main>')))
    assert.equal(new Set(sve).size, sve.length, `${s.put}: ista poruka na dva dugmeta`)
  }
})

test('prodajne stranice: svako pitanje je u <details> i u FAQPage, sa istim odgovorom', { skip: !dist }, () => {
  for (const s of PRODAJNE) {
    const html = citaj(s.put)
    const faq = jsonLd(html).find((d) => d['@type'] === 'FAQPage')
    const uHtmlu = [...html.slice(html.indexOf('id="pitanja"')).matchAll(/<details[^>]*>([\s\S]*?)<\/details>/g)].map((m) => cist(m[1]))
    assert.ok(faq.mainEntity.length >= 6, s.put)
    assert.equal(uHtmlu.length, faq.mainEntity.length, s.put)
    for (const q of faq.mainEntity) {
      const red = uHtmlu.find((h) => h.startsWith(q.name))
      assert.ok(red, `${s.put}: ${q.name}`)
      assert.ok(red.includes(q.acceptedAnswer.text.split('. ')[0].slice(0, 40)), `${s.put}: odgovor na ${q.name}`)
    }
  }
})

test('gradovi: na vrhu je stvaran rad, a izmišljena firma je tek ispod i tako označena', { skip: !dist }, async () => {
  const { gradovi, putGrada } = await import('../src/stranice/gradovi.js')
  const { gradRadovi } = await import('../src/stranice/gradRadovi.js')
  assert.equal(new Set(Object.values(gradRadovi).map((r) => r.tekst)).size, gradovi.length, 'svaki grad ima svoj tekst o radu')
  for (const g of gradovi) {
    const html = citaj(putGrada(g))
    const r = gradRadovi[g.slug]
    const vrh = html.slice(html.indexOf('<h1'), html.indexOf('id="cijena"'))
    assert.match(vrh, new RegExp(`src="/radovi/${r.rad}-`), `${g.slug}: snimak rada na vrhu`)
    const [rad, primjer] = [html.indexOf('id="rad"'), html.indexOf('id="primjer"')]
    assert.ok(rad > 0 && rad < primjer, `${g.slug}: rad prije primjera`)
    assert.ok(html.slice(rad, primjer).includes(`href="/radovi/${r.rad}"`), g.slug)
    assert.match(cist(html.slice(primjer)), /Izmišljen primjer: /, g.slug)
    // SmartTime je iz Kantona Sarajevo, mrt.ba iz Brčkog, Toto iz Beča: drugdje piše odakle je klijent.
    if (r.rad === 'pizzeria-toto') assert.match(r.tekst, /Beč/, g.slug)
    if (r.rad === 'smarttime' && g.slug !== 'sarajevo') assert.match(r.tekst, /Kantona Sarajevo/, g.slug)
  }
})

test('Cazin: naslov, H1, uvod i podnaslovi govore i o stranicama i o web shopu', { skip: !dist }, () => {
  const html = citaj('/izrada-web-stranica/cazin')
  assert.match(html, /<title[^>]*>Izrada web stranica Cazin od \d+ KM, web shop od \d+ KM<\/title>/)
  assert.match(cist(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]), /Izrada web stranica i web shopa u Cazinu/)
  const naslovi = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => cist(m[1]))
  assert.ok(naslovi.includes('Koliko košta izrada web stranice u Cazinu ?') || naslovi.includes('Koliko košta izrada web stranice u Cazinu?'), naslovi.join(' | '))
  assert.ok(naslovi.includes('Izrada web shopa u Cazinu'))
  assert.match(cist(html), /izradu internet stranica i web shopova za firme iz Cazina/)
  for (const put of ['/izrada-web-shopa', '/izrada-web-stranica', '/izrada-web-stranica/bihac']) assert.ok(citaj(put).includes('href="/izrada-web-stranica/cazin"'), put)
})

test('usluge: na vrhu je popis sa cijenama, a svaka cjelina ima jedno WhatsApp dugme', { skip: !dist }, () => {
  for (const put of ['/usluge', '/en/services']) {
    const html = citaj(put)
    const popis = html.match(/<nav class="us-popis"[\s\S]*?<\/nav>/)[0]
    const idevi = [...popis.matchAll(/href="#([a-z]+)"/g)].map((m) => m[1])
    assert.equal(idevi.length, 5, put)
    assert.ok((cist(popis).match(/\d KM/g) || []).length >= 4, `${put}: cijene u popisu`)
    const cjeline = [...html.matchAll(/<section class="us-korak[^"]*" id="([a-z]+)"[\s\S]*?<\/section>/g)]
    assert.deepEqual(cjeline.map((m) => m[1]), idevi, put)
    for (const m of cjeline) assert.equal(wa(m[0]).length, 1, `${put}#${m[1]}: jedno dugme`)
    assert.doesNotMatch(cist(html), /Pitajte za ovo|Ask about this/, put)
  }
})

const clanci = readdirSync('src/content/posts').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))

test('svaki članak ima "Ukratko" od 3 do 4 reda, pitanje i kratak odgovor za /savjeti', () => {
  for (const slug of clanci) {
    const raw = readFileSync(`src/content/posts/${slug}.md`, 'utf8')
    const polje = (ime) => raw.match(new RegExp(`\\n${ime}: "(.*)"`))?.[1] || ''
    const redovi = polje('ukratko').split(' | ')
    assert.ok(redovi.length >= 3 && redovi.length <= 4, `${slug}: ukratko ima ${redovi.length} redova`)
    for (const r of redovi) assert.ok(r.length >= 25 && r.length <= 130, `${slug}: "${r}"`)
    assert.match(polje('pitanje'), /^.{10,45}\?$/, `${slug}: pitanje`)
    assert.ok(polje('odgovor').length >= 20 && polje('odgovor').length <= 75, `${slug}: odgovor`)
  }
})

test('članci: "Ukratko" i sadržaj su u HTML-u, a uz tekst je bar jedna slika ili crtež', { skip: !dist }, () => {
  for (const slug of clanci) {
    const html = citaj(`/savjeti/${slug}`)
    assert.match(html, /class="cl-ukratko"><h2>Ukratko<\/h2>/, slug)
    const sadrzaj = html.match(/<nav class="cl-sadrzaj"[\s\S]*?<\/nav>/)[0]
    const veze = [...sadrzaj.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])
    assert.ok(veze.length >= 3, `${slug}: sadržaj`)
    for (const id of veze) assert.ok(html.includes(`<h2 id="${id}"`), `${slug}: nema #${id}`)
    const clanak = html.match(/<article class="st-tekst"[\s\S]*?<\/article>/)[0]
    assert.match(clanak, /<figure/, `${slug}: nema vizuala`)
    assert.doesNotMatch(clanak, /\[\[crtez/, slug)
  }
})

test('/savjeti: svaki vodič je u spisku sa pitanjem i odgovorom', { skip: !dist }, () => {
  const html = citaj('/savjeti')
  for (const slug of clanci) {
    const red = html.match(new RegExp(`<li><a[^>]*href="/savjeti/${slug}"[\\s\\S]*?</li>`))
    assert.ok(red, slug)
    assert.match(red[0], /<h3>[^<]+\?<\/h3><p>[^<]+<\/p>/, slug)
  }
})

test('djelatnosti: rad odgovara poslu, a gdje ga nema to piše na stranici', { skip: !dist }, async () => {
  const { djelatnosti } = await import('../src/stranice/djelatnosti.js')
  const { djelatnostRadovi } = await import('../src/stranice/djelatnostRadovi.js')
  // Radovi koje stvarno imamo iz te djelatnosti. Nov rad se dodaje i ovdje.
  const imamo = { restorane: 'pizzeria-toto', trgovine: 'mrt' }
  for (const d of djelatnosti) {
    const r = djelatnostRadovi[d.slug]
    assert.ok(r, d.slug)
    const html = cist(citaj(`/web-stranice-za/${d.slug}`).match(/<section[^>]*id="rad"[\s\S]*?<\/section>/)[0])
    if (imamo[d.slug]) {
      assert.equal(r.rad, imamo[d.slug], d.slug)
      assert.equal(r.nemamo, undefined, d.slug)
    } else {
      assert.match(r.nemamo || '', /još nemamo među objavljenim radovima/, d.slug)
      assert.ok(html.includes(r.nemamo), `${d.slug}: na stranici ne piše da rad nije iz te djelatnosti`)
    }
    assert.match(html, /još dosta projekata/, d.slug)
  }
  assert.equal(new Set(Object.values(djelatnostRadovi).map((r) => r.tekst)).size, djelatnosti.length)
})

test('studije: na prvom ekranu brojke sa datumom, kod mrt.ba OLX sa vezom na izvor', { skip: !dist }, () => {
  for (const put of ['/radovi/mrt', '/en/work/mrt', '/radovi/smarttime', '/radovi/caneras', '/radovi/pizzeria-toto']) {
    const vrh = citaj(put).match(/<header class="sr-vrh">[\s\S]*?<\/header>/)[0]
    const stavke = vrh.match(/<dt>[\s\S]*?<\/dd>/g)
    assert.ok(stavke.length >= 2, put)
    for (const s of stavke) assert.match(cist(s), /\d{1,2}\.? (\d{1,2}\.|[A-Z][a-z]{2}) 2026/, `${put}: brojka bez datuma`)
  }
  const mrt = citaj('/radovi/mrt').match(/<dl class="sr-brojke"[\s\S]*?<\/dl>/)[0]
  assert.match(mrt.match(/<div>[\s\S]*?<\/div>/)[0], /OLX oglas[\s\S]*olx\.ba\/shops\/MotorRemont/)
  assert.match(mrt, /href="\/olx"/)
})
