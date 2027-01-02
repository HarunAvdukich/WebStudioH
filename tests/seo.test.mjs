// SEO provjere nad izgrađenim sajtom. Pokreni poslije `npm run build`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const DIST = 'dist'
const BASE = 'https://hunar.ba'

function htmlFiles(dir = DIST) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) {
      if (p !== join(DIST, 'admin')) out.push(...htmlFiles(p))
    } else if (name.endsWith('.html')) out.push(p)
  }
  return out
}

// dist/radovi/mrt.html -> /radovi/mrt, dist/index.html -> /
function adresa(file) {
  const r = '/' + relative(DIST, file).split(sep).join('/').replace(/\.html$/, '')
  return r === '/index' ? '/' : r
}

const pages = existsSync(DIST)
  ? htmlFiles().map((file) => ({ file, path: adresa(file), html: readFileSync(file, 'utf8') }))
  : []
// /sati je skrivena evidencija rada za klijenta: otvara se samo linkom sa ključem.
// Demoi su statične stranice iz public/, bez okvira sajta: kalkulator za stanice tehničkog pregleda
// zakazivanje za berbernice i red vožnje sa kartama za autobuskog prevoznika.
const DEMOI = ['/demo-mideco', '/kalkulator-registracije', '/demo-mt-komex', '/demo-usisivaci', '/demo-replast', '/demo-unaxtreme', '/demo-kamen-kevric', '/demo-unibuild', '/demo-unibuild-2', '/demo-tb-cars', '/demo-termini', '/demo-prevoz', '/demo-viena', '/demo-saskas', '/demo-saskas-kurs', '/demoskica', '/demo-dalila', '/demo-mart', '/demo-beauty-nails', '/demo-beauty-salon-zana', '/demo-mej', '/demo-cirkus-zubek', '/demo-drvoart', '/demo-fazila', '/demo-moj-osmijeh', '/demo-manocnc', '/demo-laganin', '/demo-konoba-jelen', '/demo-faah', '/demo-the-nest', '/demo-metal-gradnja-ado', '/demo-autoskola-golf', '/demo-autoskola-subasic', '/demo-dellshop/index', '/demo-zakimobil/index', '/demo-autobecarevic/index', '/demo-mafashion/index', '/demo-abrol/index', '/demo-vetanova/index', '/demo-taxi-crnalic/index', '/demo-autodom/index', '/demo-yoshan/index', '/demo-emporium/index', '/demo-emporium-2/index', '/demo-motoshop/index', '/demo-nino1805/index', '/demo-dzan/index', '/demo-masterfitness/index', '/demo-pet-vet/index', '/demo-bravarija-maric/index', '/demo-vortex/index', '/demo-ars-group', '/demo-konatar', '/demo-techzone/index', '/demo-kugla001/index', '/demo-cottages-relax', '/demo-green-river-rafting', '/demo-apartments-ajla', '/demo-royal-apartmani', '/demo-camping-999', '/demo-ab-mont', '/demo-rd-madraci', '/demo-dzenan-elektricar']
const U_IZRADI = ['/radovi/urez', '/en/work/urez']
const NEINDEKSIRANE = ['/404', '/sati', ...DEMOI, ...U_IZRADI]
const indeksirane = pages.filter((p) => !NEINDEKSIRANE.includes(p.path))
const meta = (html, re) => (html.match(re) || [])[1]
const jsonLd = (html) =>
  [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))

test('404.html postoji, ne indeksira se i nema canonical', () => {
  const p = pages.find((x) => x.path === '/404')
  assert.ok(p, 'dist/404.html nije izgrađen')
  assert.match(p.html, /<meta[^>]*name="robots"[^>]*content="noindex"/)
  assert.doesNotMatch(p.html, /rel="canonical"/)
})

test('/sati se ne indeksira, nema okvira sajta i nije nigdje naveden', () => {
  const p = pages.find((x) => x.path === '/sati')
  assert.ok(p, 'dist/sati.html nije izgrađen')
  assert.match(p.html, /<meta[^>]*name="robots"[^>]*content="noindex"/)
  assert.doesNotMatch(p.html, /rel="canonical"/)
  assert.doesNotMatch(p.html, /ok-zaglavlje|ok-podnozje|ok-traka/)
  assert.doesNotMatch(readFileSync(join(DIST, 'sitemap.xml'), 'utf8'), /\/sati/)
  assert.doesNotMatch(readFileSync('public/llms.txt', 'utf8'), /\/sati/)
  for (const q of indeksirane) assert.doesNotMatch(q.html, /href="\/sati/, `${q.path} vodi na /sati`)
})

for (const demo of DEMOI) {
  test(`demo ${demo} se ne indeksira i nije nigdje naveden`, () => {
    const p = pages.find((x) => x.path === demo)
    assert.ok(p, `dist${demo}.html nije izgrađen`)
    assert.match(p.html, /<meta[^>]*name="robots"[^>]*content="noindex"/)
    assert.doesNotMatch(p.html, /rel="canonical"/)
    assert.doesNotMatch(readFileSync(join(DIST, 'sitemap.xml'), 'utf8'), new RegExp(demo))
    assert.doesNotMatch(readFileSync('public/llms.txt', 'utf8'), new RegExp(demo))
  })
}

test('netlify ne vraća početnu za nepostojeće adrese', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.doesNotMatch(toml, /to\s*=\s*"\/index\.html"/)
  assert.match(toml, /from = "https:\/\/webstudioh\.netlify\.app\/\*"/)
})

test('radovi u izradi ostaju dostupni, ali bez indeksa, canonicala i hreflanga', () => {
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8')
  for (const path of U_IZRADI) {
    const p = pages.find(p => p.path === path)
    assert.ok(p, path)
    assert.match(p.html, /name="robots"[^>]*content="noindex"/)
    assert.doesNotMatch(p.html.split('</head>')[0], /rel="canonical"|hrefLang=|hreflang=/)
    assert.ok(!sitemap.includes(BASE + path))
  }
})

test('ključne usluge imaju interne linkove sa početne i iz ponude', () => {
  for (const path of ['/izrada-web-stranica', '/izrada-web-shopa', '/olx', '/zakazivanje']) {
    for (const izvor of ['/', '/usluge']) {
      assert.ok(pages.find(p => p.path === izvor).html.includes(`href="${path}"`), `${izvor} ne vodi na ${path}`)
    }
    const p = pages.find(p => p.path === path)
    const service = jsonLd(p.html).find(d => d['@type'] === 'Service')
    assert.equal(service?.url, BASE + path, path)
    assert.equal(service?.provider['@id'], BASE + '/#organizacija', path)
  }
})

test('nove usluge imaju sadržaj, stvaran rad i jasan put do upita u statičnom HTML-u', () => {
  for (const path of ['/izrada-web-stranica', '/izrada-web-shopa']) {
    const p = pages.find(p => p.path === path)
    // Paketi i radovi su isto <article>, pa je tekst usluge najduži od njih.
    const article = [...p.html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0] || ''
    assert.ok(article.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length >= 500, path)
    // Radovi su u bloku iznad teksta (Dokaz), pa se u samom tekstu ne ponavljaju.
    assert.match(p.html, /href="\/radovi\/(mrt|smarttime)"/)
    assert.match(article, /href="\/cijene"/)
    assert.match(article, /href="\/kontakt"/)
    assert.match(p.html, /href="https:\/\/wa\.me\/387603000751\?text=/)
  }
})

test('stranice gradova imaju svoj tekst, stvaran rad, grad u JSON-LD i link sa hub stranice', async () => {
  const { gradovi, putGrada } = await import('../src/stranice/gradovi.js')
  const hub = pages.find(p => p.path === '/izrada-web-stranica')
  const lokalni = new Set()
  for (const g of gradovi) {
    const path = putGrada(g)
    const p = pages.find(p => p.path === path)
    assert.ok(p, `${path} nije izgrađena`)
    const article = p.html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1] || ''
    const rijeci = article.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
    // Tekst koji je bio isti na svim gradovima izbačen je 27. 12. 2026, ostaje samo ono što je za grad svoje.
    assert.ok(rijeci >= 380, `${path}: ${rijeci} riječi`)
    assert.match(p.html, /href="\/radovi\/(mrt|smarttime)"/, path)
    assert.match(article, /href="\/cijene"/, path)
    assert.match(article, /href="\/kontakt"/, path)
    assert.match(p.html, /href="https:\/\/wa\.me\/387603000751\?text=/, path)
    assert.match(p.html, new RegExp(`"areaServed":\\{"@type":"City","name":"${g.ime}"`), path)
    assert.ok(hub.html.includes(`href="${path}"`), `hub ne vodi na ${path}`)
    // Cijena u opisu i odgovoru, FAQPage sa istim pitanjima (6. 12. 2026).
    assert.match(meta(p.html, /<meta[^>]*name="description"[^>]*content="([^"]*)"/), /\d KM/, `${path}: opis bez cijene`)
    assert.match(p.html, /"@type":"FAQPage"/, `${path}: nema FAQPage`)
    assert.match(p.html, new RegExp(`"name":"Koliko košta izrada web stranice ${g.u}\\?"`), path)
    assert.doesNotMatch(p.html, /"text":"[^"]*\]\(\//, `${path}: markdown link u FAQPage`)
    // Lokalni dio i pitanje moraju biti različiti za svaki grad.
    lokalni.add(g.lokalno.tekst).add(g.pitanje.q)
    for (const s of g.susjedi) assert.ok(gradovi.some(x => x.slug === s && s !== g.slug), `${g.slug}: susjed ${s}`)
  }
  assert.equal(lokalni.size, gradovi.length * 2)
})

for (const p of indeksirane) {
  test(`${p.path}: naslov, opis, canonical, jedan h1`, () => {
    const naslovi = [...p.html.matchAll(/<title[^>]*>([^<]*)<\/title>/g)].map((m) => m[1])
    assert.equal(naslovi.length, 1)
    assert.ok(naslovi[0].length >= 20 && naslovi[0].length <= 60, `naslov ${naslovi[0].length} znakova: ${naslovi[0]}`)
    const opis = meta(p.html, /<meta[^>]*name="description"[^>]*content="([^"]*)"/)
    assert.ok(opis && opis.length >= 50 && opis.length <= 160, `opis ${opis?.length} znakova`)
    assert.equal(meta(p.html, /<link[^>]*rel="canonical"[^>]*href="([^"]*)"/), BASE + p.path)
    assert.doesNotMatch(p.html, /name="robots"[^>]*noindex/)
    assert.equal((p.html.match(/<h1[\s>]/g) || []).length, 1)
  })
}

test('naslovi stranica se ne ponavljaju', () => {
  const vidjeni = new Map()
  for (const p of indeksirane) {
    const t = meta(p.html, /<title[^>]*>([^<]*)<\/title>/)
    assert.ok(!vidjeni.has(t), `${p.path} i ${vidjeni.get(t)} imaju isti naslov`)
    vidjeni.set(t, p.path)
  }
})

test('JSON-LD je ispravan; firma na svakoj stranici, sajt na početnoj', () => {
  for (const p of pages.filter((x) => !DEMOI.includes(x.path))) {
    const tipovi = jsonLd(p.html).map((d) => d['@type'])
    assert.ok(tipovi.includes('Organization'), `${p.path} nema Organization`)
  }
  const pocetna = jsonLd(pages.find((p) => p.path === '/').html)
  const sajt = pocetna.find((d) => d['@type'] === 'WebSite')
  assert.equal(sajt?.name, 'Hunar')
  assert.match(pocetna.find((d) => d['@type'] === 'Organization').telephone, /^\+387 /)
})

test('članci imaju BlogPosting, a studije i članci mrvice puta', () => {
  for (const p of pages.filter((x) => /^\/(savjeti|radovi)\/./.test(x.path))) {
    const tipovi = jsonLd(p.html).map((d) => d['@type'])
    assert.ok(tipovi.includes('BreadcrumbList'), `${p.path} nema BreadcrumbList`)
    if (p.path.startsWith('/savjeti/')) assert.ok(tipovi.includes('BlogPosting'), `${p.path} nema BlogPosting`)
  }
})

test('sitemap ima tačno sve stranice koje se indeksiraju', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8')
  const uSitemapu = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort()
  assert.deepEqual(uSitemapu, indeksirane.map((p) => BASE + p.path).sort())
})

test('robots.txt pušta sve i pokazuje sitemap', () => {
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8')
  assert.doesNotMatch(robots, /Disallow:\s*\/\s*$/m)
  assert.match(robots, /Sitemap: https:\/\/hunar\.ba\/sitemap\.xml/)
})

// Studije slučaja su glavni dokaz i glavni sadržaj za pretragu: duga priča, slike sa alt
// tekstom i dimenzijama (bez skakanja rasporeda), linkovi na usluge i kontakt.
const tekstTijela = (html) =>
  (html.split('<main>')[1] || '')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length

for (const slug of ['mrt', 'smarttime']) {
  test(`/radovi/${slug}: duga priča, slike i linkovi`, () => {
    const p = pages.find((x) => x.path === `/radovi/${slug}`)
    assert.ok(p, `nema /radovi/${slug}`)
    const rijeci = tekstTijela(p.html)
    assert.ok(rijeci >= 800, `samo ${rijeci} riječi`)
    assert.match(p.html, /<h2[\s>]/)
    for (const [img] of p.html.matchAll(/<img\b[^>]*src="\/radovi\/[^"]+"[^>]*>/g)) {
      assert.match(img, /alt="[^"]{20,}"/, img)
      assert.match(img, /width="\d+"/, img)
      assert.match(img, /height="\d+"/, img)
      const src = img.match(/src="([^"]+)"/)[1]
      assert.ok(existsSync(join(DIST, src)), `${src} ne postoji`)
    }
    assert.match(p.html, /href="\/kontakt"/)
    assert.match(p.html, /href="\/usluge"/)
  })
}

// Entitet: Googleov AI odgovor za "hunar.ba" je 9. 10. 2026 rekao da takva firma ne postoji i
// objasnio riječ hunar. Opisi zato počinju sa "Hunar je web studio", a O Hunaru je AboutPage firme.
test('Hunar je opisan kao firma: opis, osnivanje, profili i AboutPage', () => {
  const org = jsonLd(pages.find((p) => p.path === '/').html).find((d) => d['@type'] === 'Organization')
  assert.match(org.description, /^Hunar je web studio/)
  assert.match(org.foundingDate, /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(org.sameAs.length >= 1)
  for (const path of ['/', '/en', '/o-nama', '/en/about']) {
    const p = pages.find((x) => x.path === path)
    assert.match(meta(p.html, /<meta[^>]*name="description"[^>]*content="([^"]*)"/), /^Hunar (je|is a) web studio/, path)
  }
  for (const path of ['/o-nama', '/en/about']) {
    const o = jsonLd(pages.find((x) => x.path === path).html).find((d) => d['@type'] === 'AboutPage')
    assert.equal(o?.mainEntity['@id'], org['@id'], path)
  }
})

// GEO: llms.txt je kratak vodič za AI asistente; svaki link mora voditi na stranicu koja postoji.
test('llms.txt postoji i vodi samo na stranice koje postoje', () => {
  const txt = readFileSync(join(DIST, 'llms.txt'), 'utf8')
  assert.match(txt, /^# Hunar/)
  const adrese = [...txt.matchAll(/https:\/\/hunar\.ba(\/[^\s)]*)/g)].map((m) => m[1].replace(/\/$/, '') || '/')
  assert.ok(adrese.length >= 8)
  const postoje = new Set(pages.map((p) => p.path))
  assert.deepEqual(adrese.filter((a) => !postoje.has(a)), [])
})

test('članci su sadržajni i vode na kontakt', () => {
  for (const p of pages.filter((x) => x.path.startsWith('/savjeti/'))) {
    const tekst = (p.html.split('<article')[1] || '').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')
    const rijeci = tekst.split(/\s+/).filter(Boolean).length
    assert.ok(rijeci >= 450, `${p.path}: samo ${rijeci} riječi`)
    assert.match(p.html, /href="\/kontakt"/, p.path)
  }
})

test('firma u JSON-LD vodi na Google profil, a Kontakt na recenziju', () => {
  const org = jsonLd(pages.find((p) => p.path === '/').html).find((d) => d['@type'] === 'Organization')
  assert.ok(org.sameAs.some((u) => /^https:\/\/www\.google\.com\/maps\?cid=\d+$/.test(u)), 'nema Google profila u sameAs')
  for (const path of ['/kontakt', '/en/contact']) {
    assert.match(pages.find((p) => p.path === path).html, /href="https:\/\/g\.page\/r\/[\w-]+\/review"/, path)
  }
})

test('firma ima usluge i oblasti u JSON-LD', () => {
  const org = jsonLd(pages.find((p) => p.path === '/').html).find((d) => d['@type'] === 'Organization')
  assert.ok(org.knowsAbout.length >= 5)
  const usluge = org.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.url.replace('https://hunar.ba', ''))
  const postoje = new Set(pages.map((p) => p.path))
  assert.deepEqual(usluge.filter((u) => !postoje.has(u)), [])
})
