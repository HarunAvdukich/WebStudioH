// Skica početne za Emporium Nekretnine (demoi/emporium, gradi se u public/demo-emporium).
import { gzipSync } from 'node:zlib'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { filtriraj, POCETNI_FILTER, korak, zaTajNovac, izUrla, uUrl, moguce, zaPonudu, izaberi, cistId, zaZid, GRANICE, BEZ_SOBA } from '../demoi/emporium/src/filter.js'
import { putanja, linkNekretnine } from '../demoi/emporium/src/put.js'
import { radi, termini, PITANJA } from '../demoi/emporium/src/firma.js'
import { kolicina, kratko, sobe } from '../demoi/emporium/src/rijeci.js'

const D = 'public/demo-emporium'
const html = readFileSync(`${D}/index.html`, 'utf8')
const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))
const poc = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
const izvor = (f) => readFileSync(`demoi/emporium/${f}`, 'utf8')

test('emporium: noindex, unaprijed iscrtan i u budžetu', () => {
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /<h1[^>]*>Kupujete ili prodajete nekretnine\?<\/h1>/)
  assert.match(html, /application\/ld\+json/)
  // Mjeri se ono što putuje mrežom: HTML sa svim stilovima početne, komprimovan.
  const kb = gzipSync(html).length / 1024
  assert.ok(kb < 20.5, `HTML je ${kb.toFixed(1)} KB komprimovan`)
  // Fajlovi postoje; adrese stranica (ponuda, nekretnina) služi isti index.html.
  for (const [, f] of html.matchAll(/(?:src|href)="(\/demo-emporium\/[^"#?]+)"/g)) if (putanja(f).s === 'nema' || /\.\w+$/.test(f)) assert.ok(existsSync('public' + f), `nema ${f}`)
})

test('emporium: netlify adresa i CSP za žive galerije', () => {
  assert.match(readFileSync('netlify.toml', 'utf8'), /from = "\/demo-emporium\/\*"\s+to = "\/demo-emporium\/index\.html"\s+status = 200/)
  assert.match(readFileSync('scripts/zaglavlja.mjs', 'utf8'), /connect-src 'self' https:\/\/emporium-nekretnine\.com/)
})

test('emporium: svih 349 oglasa, svaki sa slikom i opisom', () => {
  assert.equal(k.length, 349)
  for (const x of k) {
    assert.ok(x.id && x.n && x.l, `nepotpun ${x.id}`)
    assert.ok(existsSync(`${D}/slike/${x.id}.webp`) && existsSync(`${D}/podaci/nekretnine/${x.id}.json`), `nema fajlova za ${x.id}`)
    assert.doesNotMatch(x.n, /[—–]/, x.n)
  }
})

test('emporium: na zidu su pravi oglasi, isti koje pretraga nalazi', () => {
  // Dok ništa nije izabrano: samo izdvojeni, sa najboljom fotografijom (nikad šuma ili prazan plac). Prvi je u HTML-u i učitava se odmah.
  const prve = poc.izdvojeno.map((x) => x.id), zid = zaZid(k, POCETNI_FILTER, prve)
  assert.deepEqual(zid.map((x) => x.id), prve)
  assert.ok(zid.every((x) => x.t && x.a === 'prodaja') && new Set(zid).size === zid.length)
  assert.ok(html.includes(`href="/demo-emporium/nekretnina/${prve[0]}" aria-label=`))
  assert.equal(html.split(`<link rel="preload" as="image" href="/demo-emporium/velike/${prve[0]}.webp">`).length, 2)
  // Čim kupac nešto izabere, na zidu je tačno to.
  for (const t of [{ v: 'kuca' }, { a: 'najam' }, { c: 100000 }, { e: '2867' }]) {
    const f = { ...POCETNI_FILTER, ...t }, z = zaZid(k, f, prve), l = filtriraj(k, zaPonudu(k, f))
    assert.ok(z.length > 0, JSON.stringify(t))
    assert.deepEqual(z, t.a ? l.filter((x) => x.t) : l)
  }
  // Slike se mogu zaustaviti, a uz smanjene pokrete se ne mijenjaju same.
  assert.match(html, /aria-label="Zaustavite slike"/)
  assert.match(izvor('src/Prvi.jsx'), /lista\.length < 2 \|\| mirno\(\)/)
  // Nema velikih slika koje niko ne koristi.
  assert.deepEqual(readdirSync(`${D}/velike`).sort(), ['46031.webp', '46756.webp', '47694.webp'])
  for (const f of ['soba', 'soba-1400', 'soba-m', 'mrak', 'mrak-m']) assert.ok(existsSync(`${D}/soba/${f}.webp`), f)
})

test('emporium: ništa ne izlazi na skrol, a pokreti se gase na zahtjev', () => {
  // Odluka vlasnika 24. 12. 2026: oglasi stoje na mjestu čim se do njih dođe.
  const css = izvor('src/stil.css')
  assert.ok(!existsSync('demoi/emporium/src/ulaz.js'))
  assert.doesNotMatch(css, /animation-timeline|view-timeline/)
  assert.match(css, /prefers-reduced-motion:reduce\)\{\*,\*::before,\*::after\{animation:none!important/)
  assert.match(izvor('src/pokret.js'), /prefers-reduced-motion: reduce/)
})

test('emporium: fotografije se listaju na kartici, a rjeđi filteri su iza jednog dugmeta', () => {
  const s = html.slice(html.indexOf('id="ponuda"'), html.indexOf('id="ekskluzivno"'))
  assert.equal(s.split('aria-label="Sljedeća fotografija"').length - 1, 5)
  assert.match(html, /<button[^>]*aria-expanded="false"[^>]*aria-controls="jos-f"|<button[^>]*aria-controls="jos-f"[^>]*aria-expanded="false"/)
  // Bez JavaScripta dugme ne radi, pa se polja vide odmah.
  assert.match(izvor('index.html'), /<noscript>[^]*\.jos-f\{display:grid!important\}/)
})

test('emporium: ekskluzivne bira agencija oznakom na oglasu, za bilo koji broj', () => {
  // Oznaka je na tri mjesta ista: katalog, stranica nekretnine i sekcija na početnoj.
  const ek = k.filter((x) => x.ek).map((x) => x.id).sort()
  assert.ok(ek.length > 0)
  // Na početnoj ih je najviše osam; ostale su u ponudi iza filtera.
  assert.equal(poc.ekskluzivno.length, Math.min(8, ek.length))
  assert.ok(poc.ekskluzivno.every((x) => ek.includes(x.id)))
  for (const x of k) assert.equal(JSON.parse(readFileSync(`${D}/podaci/nekretnine/${x.id}.json`, 'utf8')).oznake.includes('Ekskluzivno'), !!x.ek, `${x.id}`)
  for (const x of poc.ekskluzivno) {
    assert.equal(k.find((y) => y.id === x.id).c, x.c)
    assert.ok(x.vr && x.f4.length > 0 && html.includes(`href="/demo-emporium/nekretnina/${x.id}"`), `${x.id}`)
    for (const f of x.f4) assert.ok(f.includes('/') || existsSync(`${D}/ekskluzivno/${f}.webp`), f)
  }
  // Suvišnih fotografija nema.
  assert.deepEqual(readdirSync(`${D}/ekskluzivno`).map((f) => f.replace('.webp', '')).sort(), poc.ekskluzivno.flatMap((x) => x.f4).filter((f) => !f.includes('/')).sort())
  // Filter u ponudi: adresa, prekidač i oznaka na kartici.
  assert.deepEqual(filtriraj(k, izUrla('?ek=1')).map((x) => x.id).sort(), k.filter((x) => x.ek && x.a === 'prodaja').map((x) => x.id).sort())
  assert.equal(uUrl({ ...POCETNI_FILTER, ek: 1 }), '?ek=1')
  assert.match(izvor('src/StranaPonuda.jsx'), /Samo ekskluzivne/)
  assert.match(izvor('src/Kartica.jsx'), /x\.ek && <em className="eks-z">Ekskluzivno/)
  // Podatak dolazi iz WordPressa (oznaka na oglasu); spisak u pripremi.py važi samo dok oznake nema.
  assert.match(izvor('pripremi.py'), /EKSKLUZIVNO in r\['status'\]\} or set\(PRIMJER_EKSKLUZIVNO\)/)
  // Bez ijedne označene nema ni sekcije ni stavke u meniju.
  assert.match(izvor('src/Ekskluzivno.jsx'), /if \(!N\) return null/)
  assert.match(izvor('src/Prvi.jsx'), /IMA_EKS && \[doma\('#ekskluzivno'\)/)
  // Znači ugovor, a ne luksuz.
  assert.ok(html.includes('vlasnici su nam povjerili ekskluzivno zastupanje'))
})

test('emporium: nema računanja provizije i zarade', () => {
  // Odluka od 24. 12. 2026: na sajtu nema procenta provizije ni računa zarade.
  const src = ['src/Sekcije.jsx', 'src/StranaONama.jsx', 'src/firma.js', 'src/Prvi.jsx', 'src/StranaNekretnina.jsx'].map(izvor).join('\n')
  assert.doesNotMatch(src + html, /provizij|Vama ostaje|koliko Vam ostaje/i)
  assert.match(html, /Ponudite <!-- -->stan|Ponudite stan/)
})

test('emporium: pretraga vodi na tačno onoliko nekretnina koliko piše na dugmetu', () => {
  const src = izvor('src/Pretraga.jsx')
  // Broj na dugmetu i adresa nastaju iz istog filtera.
  assert.match(src, /filtriraj\(k, f\)\.length/)
  assert.match(src, /nekretnine\$\{uUrl\(f\)\}/)
  const isto = (t) => {
    const f = zaPonudu(k, { ...POCETNI_FILTER, ...t }), u = uUrl(f)
    assert.deepEqual(filtriraj(k, izUrla(u)).map((x) => x.id), filtriraj(k, f).map((x) => x.id), u)
    return filtriraj(k, f).length
  }
  // Prije kataloga dugme piše broj iz pocetni.json; mora biti isti.
  assert.equal(isto({}), 302)
  assert.match(html, /Prikaži [\s\S]{0,900}<span class=\"skriven\">302<\/span>(?:<!-- -->)? (?:<!-- -->)?nekretnine<\/button>/)
  // Svaki izbor koji pretraga nudi za neku vrstu postoji i ima bar jednu nekretninu.
  for (const a of ['prodaja', 'najam']) for (const v of ['sve', 'stan', 'kuca', 'zemljiste', 'poslovni', 'garaza']) {
    if (v !== 'sve' && !k.some((x) => x.a === a && x.v === v)) continue
    if (v !== 'sve') assert.equal(isto({ a, v }), poc.broj[`${a}-${v}`])
    const o = moguce(k, a, v)
    for (const c of o.do) assert.ok(isto({ a, v, c }) > 0, `${a} ${v} do ${c}`)
    for (const od of o.od) assert.ok(isto({ a, v, od }) > 0, `${a} ${v} od ${od}`)
    for (const m of o.m) assert.ok(isto({ a, v, m }) > 0, `${a} ${v} ${m} m2`)
    for (const s of o.s) assert.ok(isto({ a, v, s }) > 0, `${a} ${v} sobe ${s}`)
    if (BEZ_SOBA.has(v)) assert.deepEqual(o.s, [], `${v} nema spavaće sobe`)
  }
  // Najam ima mjesečne iznose, prodaja kupovne.
  assert.ok(Math.max(...moguce(k, 'najam', 'sve').do) <= 3000 && Math.max(...moguce(k, 'prodaja', 'sve').do) >= 500000)
  // Forma poslana bez JavaScripta šalje i prazna polja; filter ih mora pročitati kao da nisu izabrana.
  assert.equal(filtriraj(k, izUrla('?a=prodaja&v=stan&do=0&m=0&s=0&od=0&id=')).length, 107)
  // Emporium ID je jedna nekretnina i kad je ostalo pogrešno izabrano.
  assert.equal(isto({ e: '2867', v: 'garaza', c: 5000 }), 1)
  const n = k.find((x) => x.a === 'najam' && x.e)
  assert.equal(zaPonudu(k, { ...POCETNI_FILTER, e: n.e }).a, 'najam')
  // Stvarne kontrole sa vidljivom oznakom, i bez JavaScripta vode na ponudu.
  assert.match(html, /<form class="trazi" role="search"[^>]*action="\/demo-emporium\/nekretnine"/)
  for (const t of ['Prodaja', 'Izdavanje', 'Kategorija', 'Cijena do', 'Kvadratura od', 'Spavaće sobe', 'Cijena od', 'Emporium ID']) assert.ok(html.includes(`>${t}<`), t)
  // Grad nije pouzdan podatak po oglasu, pa ga pretraga ne nudi.
  assert.doesNotMatch(src, /Grad/)
})

test('emporium: redoslijed početne, a O nama nije na njoj', () => {
  assert.doesNotMatch(html, /id="o-nama"|Čime se bavimo|17 godina/)
  const red = ['id="pocetak"', 'id="ponuda"', 'id="ekskluzivno"', 'id="budzet"', 'id="prodajete"', 'id="agenti"', 'id="recenzije-n"', 'id="pitanja"', 'id="kontakt"'].map((t) => html.lastIndexOf(t))
  assert.deepEqual(red, [...red].sort((a, b) => a - b))
  assert.ok(html.includes('Za kupce je posredovanje besplatno.'))
  // Na posebnu stranicu vode meni (računar i telefon) i podnožje.
  assert.equal(html.match(/href="\/demo-emporium\/o-nama"/g).length, 3)
  assert.match(html.slice(html.indexOf('id="kontakt"')), /href="\/demo-emporium\/o-nama"/)
})

test('emporium: Top ponuda je samo ono što je agencija označila kao "Top ponuda"', () => {
  assert.equal(poc.izdvojeno.length, 6)
  for (const x of poc.izdvojeno) {
    const { oznake } = JSON.parse(readFileSync(`${D}/podaci/nekretnine/${x.id}.json`, 'utf8'))
    assert.ok(oznake.includes('Top ponuda'), `${x.id} nema oznaku`)
    assert.ok(x.a === 'prodaja' && x.c > 0, `${x.id}`)
    assert.equal(k.find((y) => y.id === x.id).c, x.c)
  }
  assert.ok(new Set(poc.izdvojeno.map((x) => x.v)).size >= 3)
  assert.deepEqual(poc.najnovije.map((x) => x.id), k.filter((x) => x.a === 'prodaja').slice(0, 6).map((x) => x.id))
  for (const x of poc.najnovije.slice(0, 5)) assert.ok(html.includes(`href="/demo-emporium/nekretnina/${x.id}"`), `${x.id} nije na početnoj`)
})

test('emporium: stranica O nama ima provjerene činjenice', () => {
  assert.deepEqual(putanja('/demo-emporium/o-nama'), { s: 'o-nama' })
  assert.deepEqual(putanja('/demo-emporium/o-nama/'), { s: 'o-nama' })
  const s = izvor('src/StranaONama.jsx')
  for (const t of ['2016. godine', 'više od 17 godina', 'poc.ukupno', 'ekskluzivno zastupanje', 'usluga besplatna', '<Agentice />', '<Recenzije />', 'document.title']) assert.ok(s.includes(t), t)
  for (const t of ['Kupovina', 'Prodaja', 'Najam', 'Papiri i pravna pomoć', 'Stambeni kredit', 'Procjena i savjet', 'Adaptacija']) assert.ok(s.includes(`['${t}'`), t)
  // Kancelarija i radno vrijeme su u zajedničkom podnožju, odmah ispod.
  for (const t of ['Ive Andrića 11', '9 do 17 h', '9 do 14 h']) assert.ok(html.slice(html.indexOf('<footer')).includes(t), t)
  // Njihove fraze se ne prepisuju, a zgrada iz oglasa ne glumi kancelariju.
  assert.doesNotMatch(s, /sinonim|nije briga|41811|[—–]/)
  assert.deepEqual([...s.matchAll(/velike\/(\d+)/g)].map((m) => m[1]), ['46031'])
  // Učitava se tek kad zatreba.
  assert.match(izvor('src/App.jsx'), /lazy\(\(\) => import\('\.\/StranaONama'\)\)/)
})

test('emporium: stan na dan ima cijenu po danu i nije mjesečni najam', () => {
  const dan = k.filter((x) => x.dan)
  assert.deepEqual(dan.map((x) => x.id).sort(), [39685, 39697])
  assert.ok(k.every((x) => !/na dan/i.test(x.n) || x.dan))
  assert.match(izvor('src/podaci.js'), /x\.dan \? 'po danu' : 'mjesečno'/)
  const n = (p) => filtriraj(k, { ...POCETNI_FILTER, a: 'najam', ...p })
  assert.ok(n({}).some((x) => x.dan))
  for (const p of [{ c: 100 }, { c: 500 }, { od: 50 }]) assert.ok(n(p).every((x) => !x.dan), JSON.stringify(p))
  assert.ok(!n({ r: 'jeftino' })[0].dan)
  assert.ok(moguce(k, 'najam', 'sve').do[0] >= 150)
  for (const c of GRANICE.najam.stope) assert.ok(zaTajNovac(k, n({ c }), { ...POCETNI_FILTER, a: 'najam', c }).every((q) => !q.x.dan), `${c}`)
})

test('emporium: iznosi koje ljudi traže, i spisak koji ne nudi prazno', () => {
  for (const c of [100000, 120000, 150000, 200000, 220000, 250000]) assert.ok(GRANICE.prodaja.stope.includes(c), `${c}`)
  assert.equal(filtriraj(k, izUrla('?v=kuca&do=150000')).length, 48)
  const g = moguce(k, 'prodaja', 'garaza').do, naj = Math.max(...k.filter((x) => x.v === 'garaza' && x.a === 'prodaja').map((x) => x.c || 0))
  assert.ok(g.at(-1) >= naj && g.slice(0, -1).every((q) => q < naj), g.join())
  // Isti spisak u pretrazi, budžetu i ponudi; u ponudi je najviša cijena samo na jednom mjestu.
  for (const f of ['src/Pretraga.jsx', 'src/Budzet.jsx', 'src/StranaPonuda.jsx']) assert.match(izvor(f), /moguce\(k, [tf]\.a, [tf]\.v\)/, f)
  assert.equal(izvor('src/StranaPonuda.jsx').match(/id="f-do"/g).length, 1)
})

test('emporium: Emporium ID u svakom obliku, i jasno da ostalo ne važi', () => {
  for (const e of ['2867', '2867/IP', 'ID2867', 'ID 2867/IP', 'id: 2867', 'Emporium ID 2867/IP', ' 2867 ']) assert.deepEqual(filtriraj(k, zaPonudu(k, { ...POCETNI_FILTER, v: 'garaza', c: 5000, e })).map((x) => x.id), [48202], e)
  assert.equal(cistId('ID'), '')
  assert.equal(filtriraj(k, zaPonudu(k, { ...POCETNI_FILTER, e: 'ID' })).length, 302)
  assert.match(izvor('src/Pretraga.jsx'), /Tražimo samo ID \$\{id\}\. Ostala polja ne važe\./)
  // Promjena drugog polja skine ID.
  assert.equal(izaberi(k, { ...POCETNI_FILTER, e: '2867' }, { v: 'stan' }).e, '')
  assert.deepEqual(izaberi(k, { ...POCETNI_FILTER, v: 'stan', s: 2, c: 150000 }, { v: 'zemljiste' }), { ...POCETNI_FILTER, v: 'zemljiste', c: 150000 })
})

test('emporium: jedan izgled, bez prijedloga i starih slova', () => {
  const src = ['src/App.jsx', 'src/Prvi.jsx', 'src/Pretraga.jsx', 'src/Budzet.jsx', 'src/Sekcije.jsx', 'src/Posljednje.jsx', 'src/Ekskluzivno.jsx', 'src/StranaONama.jsx', 'src/onama.css', 'src/main.jsx', 'src/put.js', 'src/stil.css', 'src/ponuda.css', 'src/nekretnina.css', 'index.html', 'prerender.mjs'].map(izvor).join('\n')
  assert.doesNotMatch(src + html, /\?prvi|prvi=|Prijedlog|Izlog|Instrument Serif|Sofia/)
  assert.ok(!existsSync('demoi/emporium/src/Prijedlog.jsx') && !existsSync('demoi/emporium/src/prijedlog.css'))
  // Jedno slovo, jedan mali fajl sa vlastitog servera, uz licencu.
  assert.deepEqual(readdirSync('demoi/emporium/fontovi').sort(), ['OFL.txt', 'roboto-flex.woff2'])
  assert.match(html, /preload[^>]*roboto-flex/)
})

test('emporium: padeži uz brojeve', () => {
  const o = { sve: ['1 nekretnina', '21 nekretnina', '81 nekretnina', '101 nekretnina', '3 nekretnine', '11 nekretnina', '302 nekretnine'],
    kuca: ['1 kuća', '21 kuća', '81 kuća', '101 kuća', '3 kuće', '11 kuća', '115 kuća'],
    stan: ['1 stan', '21 stan', '81 stan', '101 stan', '3 stana', '11 stanova', '107 stanova'],
    zemljiste: ['1 zemljište', '21 zemljište', '81 zemljište', '101 zemljište', '3 zemljišta', '11 zemljišta', '62 zemljišta'],
    poslovni: ['1 poslovni prostor', '21 poslovni prostor', '81 poslovni prostor', '101 poslovni prostor', '3 poslovna prostora', '11 poslovnih prostora', '15 poslovnih prostora'],
    garaza: ['1 garaža', '21 garaža', '81 garaža', '101 garaža', '3 garaže', '11 garaža', '115 garaža'] }
  for (const [v, l] of Object.entries(o)) assert.deepEqual([1, 21, 81, 101, 3, 11, Number(l[6].split(' ')[0])].map((n) => kolicina(n, v)), l, v)
  assert.deepEqual([1, 2, 5, 21].map(sobe), ['1\u00a0spavaća\u00a0soba', '2\u00a0spavaće\u00a0sobe', '5\u00a0spavaćih\u00a0soba', '21\u00a0spavaća\u00a0soba'])
})

test('emporium: kratka imena bez spratnosti i ponovljene kvadrature', () => {
  for (const x of poc.ekskluzivno) {
    const i = kratko(x)
    assert.doesNotMatch(i, /\b(Sut|Pr|P)\+|!|,$|\bod$|\bpovršine$/, `${x.id} ${i}`)
    assert.ok(i.length >= 4 && i.length <= 70, `${x.id} ${i}`)
  }
  assert.equal(kratko(k.find((x) => x.id === 43152)), 'Četiri zemljišne parcele po 605\u00a0m²')
})

test('emporium: broj uz agenticu je broj koji klik otvori', () => {
  const { broj } = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
  for (const g of ['Gorana', 'Božana', 'Ivana']) for (const a of ['prodaja', 'najam']) {
    assert.equal(filtriraj(k, { ...POCETNI_FILTER, g, a }).length, broj[`${a}-${g}`], `${g} ${a}`)
    assert.ok(broj[`${a}-${g}`] > 0)
  }
  assert.match(readFileSync('demoi/emporium/src/Sekcije.jsx', 'utf8'), /broj\[`prodaja-\$\{a\.k\}`\]\} u prodaji/)
})

test('emporium: uz svaku agenticu su tri nekretnine koje ona vodi', () => {
  for (const g of ['Gorana', 'Božana', 'Ivana']) {
    assert.equal(poc.vodi[g].length, 3)
    for (const x of poc.vodi[g]) { const y = k.find((q) => q.id === x.id); assert.ok(y && y.g === g && y.a === 'prodaja' && y.c === x.c, `${g} ${x.id}`) }
  }
})

test('emporium: brojčanik u ponudi i "Šta mogu za taj novac"', () => {
  assert.equal(korak('prodaja', null, 1), undefined)
  assert.equal(korak('prodaja', null, -1), 500000)
  assert.equal(korak('prodaja', 500000, 1), null)
  assert.equal(korak('prodaja', 250000, -1), 220000)
  assert.equal(korak('prodaja', null, -1, [80000, 90000]), 90000)
  assert.equal(korak('prodaja', 5000, -1), undefined)
  // Bez izabranog iznosa nema trojke; sa "Sve" i iznosom su kuća, stan i zemljište do tog iznosa.
  const f = { ...POCETNI_FILTER, c: 250000 }
  assert.deepEqual(zaTajNovac(k, filtriraj(k, POCETNI_FILTER), POCETNI_FILTER), [])
  const t = zaTajNovac(k, filtriraj(k, f), f)
  assert.deepEqual(t.map((q) => q.x.v), ['kuca', 'stan', 'zemljiste'])
  for (const { x } of t) assert.ok(x.c <= 250000 && x.c >= 200000, `${x.v} ${x.c}`)
  // Kad u blizini iznosa ima "Top ponuda", bira se ona; kuća uz njihov auto se ne ponavlja.
  assert.ok(t[0].x.t)
  for (const c of GRANICE.prodaja.stope) assert.ok(zaTajNovac(k, filtriraj(k, { ...f, c }), { ...f, c }).every((q) => q.x.id !== 46031), `${c}`)
  // Za 20.000 KM nema kuće ni stana, pa se kaže od koliko počinju.
  const m = { ...POCETNI_FILTER, c: 20000 }
  const t2 = zaTajNovac(k, filtriraj(k, m), m)
  assert.deepEqual(t2.map((q) => [q.x.v, !!q.od]), [['kuca', true], ['stan', true], ['zemljiste', false]])
  // Najam: samo vrste koje postoje u najmu.
  const n = { ...POCETNI_FILTER, a: 'najam', c: 600 }
  assert.deepEqual(zaTajNovac(k, filtriraj(k, n), n).map((q) => q.x.v), ['stan', 'poslovni'])
})

test('emporium: recenzije sa Googlea, samo latinica, sa zvjezdicama', () => {
  const f = readFileSync('demoi/emporium/src/firma.js', 'utf8')
  assert.match(f, /GOOGLE = 'https:\/\/maps\.app\.goo\.gl\/RD3qXxySfkN1qh8x8'/)
  // Vlasnik: samo recenzije na latinici; ćirilice i pravila za nju više nema.
  assert.doesNotMatch(html, /[\u0400-\u04ff]|sr-Cyrl|cyrillic/)
  for (const ime of ['Draginja Radulovic', 'Ljubica Seslic', 'Dejan Misic', 'Nebojsa Kokorus', 'Zorica Blazic', 'Marija Antic']) assert.ok(html.includes(ime), ime)
  assert.ok(html.includes('Sve pohvale za emporium nekretine. Jako ljubazno osoblje,pomazu i izlaze u susret za sve sto je potrebno. Svima bih preporucio saradnju sa njima.'))
  assert.equal(html.match(/aria-label="Ocjena 5 od 5"/g).length, 6)
  assert.equal(html.match(/aria-label="Google"/g).length, 6)
  assert.match(html, /fill:#fbbc04/)
  // Ukupna ocjena je sa njihovog Google profila, viđena 22. 12. 2026; druge brojke se ne pišu.
  assert.match(f, /22\. 12\. 2026/)
  assert.match(html, /aria-label="Ocjena 4,7 od 5"/)
  assert.deepEqual([...new Set(html.replace(/<!-- -->/g, '').match(/\d+ recenzij\w*/g))], ['103 recenzije'])
})

test('emporium: bez "Veća slova", meni na telefonu ima ime i ikonicu', () => {
  const src = ['App.jsx', 'Prvi.jsx', 'Sekcije.jsx', 'stil.css', 'ponuda.css', 'nekretnina.css', 'StranaPonuda.jsx', 'StranaNekretnina.jsx'].map((f) => readFileSync(`demoi/emporium/src/${f}`, 'utf8')).join('\n')
  assert.doesNotMatch(src + html, /veca|Veća slova|emporium-slova/)
  assert.match(html, /<summary>Meni<svg/)
  assert.match(html, /\.meni summary\{[^}]*min-height:3rem/)
})

test('emporium: podnožje ima pravu kartu, tačne brojeve i radne linkove', () => {
  const f = html.slice(html.indexOf('<footer'), html.indexOf('</footer>'))
  // Karta je nacrtana od pravih ulica, navodi izvor i vodi u navigaciju na tačku sa njihovog Google profila.
  assert.match(f, /<img src="\/demo-emporium\/karta\.svg"[^>]*loading="lazy"/)
  assert.match(f, /destination=44\.875174,18\.810474/)
  assert.match(f, /openstreetmap\.org\/copyright/)
  assert.match(f, />Ive Andrića<\/span>/)
  for (const m of ['Facebook', 'Instagram', 'TikTok', 'LinkedIn']) assert.match(f, new RegExp(`<svg[^>]*><path[^>]*></path></svg>${m}<`), m)
  const veze = [...f.matchAll(/href="\/demo-emporium\/nekretnine(\?[^"]*)"[^>]*>[^<]*<span>(\d+)</g)]
  assert.equal(veze.length, 7)
  for (const [, u, b] of veze) assert.equal(filtriraj(k, izUrla(u.replaceAll('&amp;', '&'))).length, +b, u)
  assert.match(f, /href="tel:\+38766900222"/)
})

test('emporium: duboki link ne vuče sliku početne', () => {
  // Slika sobe je lijena; najavljuje je samo skripta u glavi, i to samo na početnoj.
  assert.match(html, /<img class="svijetla" src="\/demo-emporium\/soba\/soba-1400\.webp"[^>]*loading="lazy"[^>]*fetchpriority="high"/)
  assert.match(html, /else document\.write\('<link rel="preload" as="image" fetchpriority="high" media="\(max-width:760\.98px\)" href="\/demo-emporium\/soba\/soba-m\.webp"><link rel="preload" as="image" fetchpriority="high" media="\(min-width:761px\)"/)
  // Ugašena soba se traži tek na klik na lampu.
  assert.doesNotMatch(html, /soba\/mrak/)
  assert.match(html, /html\.ruta #app\{display:none\}/)
})

test('emporium: filter po vrsti, cijeni, sobama i riječi bez kvačica', () => {
  const f = (p) => filtriraj(k, { ...POCETNI_FILTER, ...p })
  assert.ok(f({ v: 'stan', c: 150000 }).every((x) => x.v === 'stan' && x.a === 'prodaja' && x.c <= 150000))
  assert.ok(f({ a: 'najam' }).every((x) => x.a === 'najam'))
  assert.ok(f({ q: 'kuca' }).length > 0 && f({ q: '2867/ip' })[0].id === 48202)
  const j = f({ v: 'kuca', r: 'jeftino' }).filter((x) => x.c).map((x) => x.c)
  assert.deepEqual(j, [...j].sort((a, b) => a - b))
})

test('emporium: svaka nekretnina ima svoju stranicu sa slikama, detaljima i karakteristikama', () => {
  let grupe = 0
  for (const x of k) {
    const d = JSON.parse(readFileSync(`${D}/podaci/nekretnine/${x.id}.json`, 'utf8'))
    assert.ok(Array.isArray(d.opis) && d.slike.length > 0 && d.detalji.length > 0, `${x.id} nepotpuna`)
    assert.equal(Object.fromEntries(d.detalji)['ID nekretnine'], String(x.id))
    if (x.e) assert.equal(Object.fromEntries(d.detalji)['Emporium ID'], x.e, `${x.id} Emporium ID`)
    for (const s of d.slike) assert.match(s[0], /^\d{4}\/\d{2}\/[^/]+\.(jpe?g|png|webp)$/i, `${x.id} slika ${s[0]}`)
    for (const [g, l] of d.grupe) { assert.ok(g && l.length, `${x.id} grupa`); grupe++ }
    // Adresa na njihovim stranicama je uvijek adresa agencije, pa se ne prenosi kao adresa nekretnine.
    assert.equal(d.adresa, undefined, `${x.id} adresa`)
    assert.doesNotMatch(JSON.stringify(d), /Ive Andri|Posjetite nas|Pratite nas/, `${x.id} adresa agencije`)
    if (d.naselje) assert.ok(x.n.includes(d.naselje), `${x.id} naselje ${d.naselje} nije iz naslova`)
    assert.doesNotMatch(d.opis.join(' '), /[—–]/, `${x.id} duga crta`)
  }
  assert.ok(grupe > 800, `grupa ${grupe}`)
  // Ni adresa ni grad: kod njih su to uvijek podaci agencije (Brčko i za stan u Novom Sadu).
  const s = readFileSync('demoi/emporium/src/StranaNekretnina.jsx', 'utf8')
  assert.doesNotMatch(s, /d\.adresa|d\.grad|'Grad'|Ive Andri/)
  for (const x of k) assert.equal(JSON.parse(readFileSync(`${D}/podaci/nekretnine/${x.id}.json`, 'utf8')).grad, undefined, `${x.id} grad`)
  assert.doesNotMatch(readFileSync(`${D}/podaci/nekretnine/46525.json`, 'utf8'), /Brčko/)
})

test('emporium: adrese stranica i usmjerivač', () => {
  assert.deepEqual(putanja('/demo-emporium/'), { s: 'pocetna' })
  assert.deepEqual(putanja('/demo-emporium/index.html'), { s: 'pocetna' })
  assert.deepEqual(putanja('/demo-emporium'), { s: 'pocetna' })
  assert.deepEqual(putanja('/demo-emporium/nekretnine'), { s: 'ponuda' })
  assert.deepEqual(putanja('/demo-emporium/nekretnine/'), { s: 'ponuda' })
  assert.deepEqual(putanja('/demo-emporium/nekretnina/abc'), { s: 'nema' })
  // Svaka nekretnina iz kataloga ima svoju adresu, i adresa vodi baš na nju.
  for (const x of k) {
    const p = putanja(linkNekretnine(x))
    assert.equal(p.s, 'nekretnina')
    assert.equal(k.find((y) => y.id === p.id), x)
  }
  assert.deepEqual(putanja('/demo-emporium/nekretnina/48202/'), { s: 'nekretnina', id: 48202 })
  // Netlify i lokalni razvoj daju isti index.html za sve tri stranice.
  assert.match(html, /classList\.add\('ruta'\)/)
})

test('emporium: filter u adresi daje tačan broj', () => {
  const n = (s) => filtriraj(k, izUrla(s)).length
  const rucno = (p) => k.filter(p).length
  assert.equal(n(''), rucno((x) => x.a === 'prodaja'))
  assert.equal(n(''), 302)
  assert.equal(n('?a=najam'), 47)
  assert.equal(n('?v=stan&do=150000'), rucno((x) => x.a === 'prodaja' && x.v === 'stan' && x.c && x.c <= 150000))
  assert.equal(n('?v=kuca&od=100000&do=200000&s=3'), rucno((x) => x.a === 'prodaja' && x.v === 'kuca' && x.c >= 100000 && x.c <= 200000 && x.s >= 3))
  assert.equal(n('?m=50&mdo=80'), rucno((x) => x.a === 'prodaja' && x.m >= 50 && x.m <= 80))
  assert.equal(n('?id=2867'), 1)
  assert.equal(filtriraj(k, izUrla('?id=2867'))[0].id, 48202)
  assert.equal(n('?q=kolobara'), rucno((x) => x.a === 'prodaja' && /kolobar/i.test(x.n)))
  for (const g of ['Gorana', 'Božana', 'Ivana']) assert.equal(n(`?g=${encodeURIComponent(g)}`), JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8')).broj[`prodaja-${g}`])
  // Nepoznate vrijednosti se ne kvare u prazan rezultat, a adresa se piše i čita isto.
  assert.equal(n('?a=x&v=y&r=z&do=-5'), 302)
  const f = { ...POCETNI_FILTER, v: 'stan', c: 150000, s: 2, q: 'Kolobara', r: 'jeftino' }
  assert.equal(uUrl(f), '?v=stan&do=150000&s=2&q=Kolobara&r=jeftino')
  assert.deepEqual(izUrla(uUrl(f)), f)
  assert.equal(uUrl(POCETNI_FILTER), '')
  // Poredak cijene na stranici ponude.
  const c = filtriraj(k, izUrla('?r=skupo')).map((x) => x.c || 0)
  assert.deepEqual(c, [...c].sort((a, b) => b - a))
})

test('emporium: "Koliko možete platiti?" kreće od istinitog broja i vodi na ponudu', () => {
  const p = poc, f = { ...POCETNI_FILTER, c: p.pocetak.c, r: 'skupo' }
  assert.equal(p.pocetak.uk, filtriraj(k, f).length)
  assert.deepEqual(p.pocetak.troje.map((y) => y.id), zaTajNovac(k, filtriraj(k, f), f).map((q) => q.x.id))
  assert.ok(korak('prodaja', p.pocetak.c, -1) && korak('prodaja', p.pocetak.c, 1))
  assert.match(html, new RegExp(`Pogledajte ${p.pocetak.uk} nekretnin`))
  assert.ok(html.includes(`href="/demo-emporium/nekretnine?do=${p.pocetak.c}&amp;r=skupo"`))
  assert.match(html, /Jeftinije[\s\S]*Skuplje/)
  assert.doesNotMatch(html, /Bez granice, i preko|Prikaži još|Kvadratura, sobe i pretraga/)
  assert.match(html, /href="\/demo-emporium\/nekretnina\/\d+"/)
})

test('emporium: radno vrijeme u Brčkom', () => {
  assert.deepEqual(radi(new Date('2026-12-21T10:00:00Z')), { otvoreno: true, t: 'Otvoreno do 17\u00a0h' })
  assert.equal(radi(new Date('2026-12-21T19:00:00Z')).t, 'Otvaramo sutra u 9\u00a0h')
  assert.equal(radi(new Date('2026-12-26T15:00:00Z')).t, 'Otvaramo u ponedjeljak u 9\u00a0h')
})

test('emporium: sačuvane nekretnine ostaju kod kupca', () => {
  assert.deepEqual(putanja('/demo-emporium/sacuvane'), { s: 'sacuvane' })
  // Srce je na svakoj kartici i u zaglavlju, sa imenom za čitač ekrana; bez JavaScripta ne radi, pa se ne vidi.
  assert.match(html, /<button class="srce" type="button" aria-pressed="false" aria-label="Sačuvajte: /)
  assert.match(html, /class="sac" href="\/demo-emporium\/sacuvane" aria-label="Sačuvane nekretnine"/)
  assert.match(izvor('index.html'), /<noscript>[^]*\.srce,\.sac\{display:none!important\}/)
  // Spisak je samo u pregledniku: ništa se ne šalje dok kupac sam ne pošalje poruku.
  const s = izvor('src/sacuvane.js')
  assert.match(s, /localStorage/)
  assert.doesNotMatch(s, /fetch|sendBeacon|XMLHttp/)
})

test('emporium: prijedlog termina samo u dane kad agencija radi', () => {
  // Četvrtak 24. 12. 2026: petak, subota (do 14 h), pa preko nedjelje i nove godine.
  const t = termini(new Date('2026-12-24T09:00:00Z'))
  assert.deepEqual(t.map((x) => `${x.kratko} ${x.datum}`), ['pet 25. 12.', 'sub 26. 12.', 'pon 28. 12.', 'uto 29. 12.', 'sri 30. 12.', 'čet 31. 12.'])
  assert.deepEqual(t.map((x) => x.popodne), [true, false, true, true, true, true])
  assert.equal(t[1].dan, 'u subotu')
  // Pred ponoć po našem vremenu "sutra" je već sljedeći dan.
  assert.equal(termini(new Date('2026-12-31T23:30:00Z'))[0].datum, '2. 1.')
  assert.match(izvor('src/StranaNekretnina.jsx'), /href="#obilazak"/)
})

test('emporium: ime na kartici ne ponavlja kvadraturu i ne viče', () => {
  for (const x of k) {
    const i = kratko(x)
    assert.ok(i.length >= 4 && !/^[,:\s]|[,:\s]$|!|  |,,/.test(i), `${x.id}: "${i}"`)
    assert.doesNotMatch(i, /^(NOVA PONUDA|ZA INVESTITORE)/, i)
  }
  assert.equal(kratko({ n: 'NOVA PONUDA! Stanovi u izgradnji' }), 'Stanovi u izgradnji')
})

test('emporium: stranica nekretnine se crta cijela iz prve', () => {
  const s = izvor('src/StranaNekretnina.jsx'), css = izvor('src/nekretnina.css')
  // Čeka se i lista i oglas (zajedno se traže), a visina fotografije ne zavisi od toga kad stigne.
  assert.match(s, /if \(!x \|\| !d\) return/)
  assert.match(izvor('index.html'), /rel=preload as=fetch/)
  assert.match(css, /height:min\(66\.7vw,62svh\)/)
  // Ono što krupno piše iznad opisa ne ponavlja se u podacima.
  assert.match(s, /uKl\.includes\(a\)/)
})

test('emporium: na papiru nema dugmadi ni praznih traka oko fotografije', () => {
  const papir = izvor('src/nekretnina.css').split('@media print{')[1]
  const skriveno = papir.match(/([^{}]*)\{display:none!important\}/)[1]
  for (const k of ['.traka-n', '.srce', '.obilazak', '.podijeli', '.slicni', '.put']) assert.ok(skriveno.split(',').some((d) => d.trim() === k), k)
  assert.match(papir, /\.slike-n\{height:auto;min-height:0/)
  assert.match(papir, /\.film-n\{display:block;height:auto/)
})
