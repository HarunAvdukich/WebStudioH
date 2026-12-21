// Skica početne za Emporium Nekretnine (demoi/emporium, gradi se u public/demo-emporium).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { filtriraj, POCETNI_FILTER, korak, zaokruzi, zaTajNovac, izUrla, uUrl } from '../demoi/emporium/src/filter.js'
import { putanja, linkNekretnine } from '../demoi/emporium/src/put.js'
import { radi } from '../demoi/emporium/src/firma.js'
import { kolicina, mjere, kratko, sobe } from '../demoi/emporium/src/rijeci.js'

const D = 'public/demo-emporium'
const html = readFileSync(`${D}/index.html`, 'utf8')
const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('emporium: noindex, unaprijed iscrtan i u budžetu', () => {
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /<h1[^>]*>Šta tražite u Brčkom\?<\/h1>/)
  assert.match(html, /application\/ld\+json/)
  assert.ok(html.length < 65 * 1024, `HTML je ${html.length}`)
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

test('emporium: stepenice cijena na prvom ekranu idu od jeftinije ka skupljoj i imaju velike slike', () => {
  const { stepenice } = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
  for (const [v, l] of Object.entries(stepenice)) {
    assert.ok(l.length >= 10, v)
    assert.deepEqual(l.map((x) => x.c), l.map((x) => x.c).sort((a, b) => a - b), v)
    for (const x of l) assert.ok(x.v === v && x.a === 'prodaja' && x.c < 1e6 && existsSync(`${D}/velike/${x.id}.webp`), `${v} ${x.id}`)
  }
})

test('emporium: krajevi niza na prvom ekranu su istiniti', () => {
  const { stepenice } = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
  const cijene = (v) => k.filter((x) => x.a === 'prodaja' && x.v === v && x.c).map((x) => x.c)
  // Kuće i stanovi idu od stvarno najjeftinije do stvarno najskuplje (sa cijenom).
  for (const v of ['kuca', 'stan']) {
    assert.equal(stepenice[v][0].c, Math.min(...cijene(v)), `${v} početak`)
    assert.equal(stepenice[v].at(-1).c, Math.max(...cijene(v)), `${v} kraj`)
  }
  // Zemljišta počinju najjeftinijim; skuplja (do 4.093.370 KM) su van niza, pa kraj niza vodi na cijelu ponudu.
  assert.equal(stepenice.zemljiste[0].c, Math.min(...cijene('zemljiste')))
  assert.ok(Math.max(...cijene('zemljiste')) > stepenice.zemljiste.at(-1).c)
  // Nigdje se ne tvrdi da je nešto najskuplje ili najjeftinije, i ne nudi se prazan klik.
  const src = readFileSync('demoi/emporium/src/Prvi.jsx', 'utf8')
  assert.doesNotMatch(src, /najskuplje|najjeftinije/)
  assert.match(src, /Pokaži sve/)
  // Broj na dugmetu "Sve kuće do ..." je tačno ono što ponuda pokaže.
  for (const [v, l] of Object.entries(stepenice)) for (const x of l) {
    const c = zaokruzi(x.c)
    if (c) assert.equal(filtriraj(k, { ...POCETNI_FILTER, v, c }).length, x.u, `${v} ${x.c}`)
  }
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

test('emporium: kratka imena na prvom ekranu bez spratnosti i ponovljene kvadrature', () => {
  const { stepenice } = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
  for (const x of Object.values(stepenice).flat()) {
    const i = kratko(x)
    assert.doesNotMatch(i, /\b(Sut|Pr|P)\+|!|,$|\bod$|\bpovršine$/, `${x.id} ${i}`)
    assert.ok(i.length >= 4 && i.length <= 70, `${x.id} ${i}`)
    if (x.m) assert.equal((`${i} ${mjere(x, i)}`.match(new RegExp(`\\b${x.m >= 1000 ? String(x.m).replace(/\B(?=(\d{3})+$)/g, '.') : x.m}\u00a0m²`, 'g')) || []).length, 1, `${x.id} ${i} | ${mjere(x, i)}`)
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

test('emporium: brojčanik u ponudi i "Šta mogu za taj novac"', () => {
  assert.equal(korak('prodaja', null, 1), undefined)
  assert.equal(korak('prodaja', null, -1), 500000)
  assert.equal(korak('prodaja', 500000, 1), null)
  assert.equal(korak('prodaja', 250000, -1), 200000)
  assert.equal(korak('prodaja', 5000, -1), undefined)
  assert.equal(zaokruzi(647500), null)
  // Bez izabranog iznosa nema trojke; sa "Sve" i iznosom su kuća, stan i zemljište do tog iznosa.
  const f = { ...POCETNI_FILTER, c: 250000 }
  assert.deepEqual(zaTajNovac(k, filtriraj(k, POCETNI_FILTER), POCETNI_FILTER), [])
  const t = zaTajNovac(k, filtriraj(k, f), f)
  assert.deepEqual(t.map((q) => q.x.v), ['kuca', 'stan', 'zemljiste'])
  for (const { x } of t) assert.ok(x.c <= 250000 && x.c >= 200000, `${x.v} ${x.c}`)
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
  for (const ime of ['Draginja Radulovic', 'Ljubica Seslic', 'Dejan Misic', 'Nebojsa Kokorus', 'Zorica Blazic', 'Marija Antic', 'Maria Bilic']) assert.ok(html.includes(ime), ime)
  assert.ok(html.includes('Sve pohvale za emporium nekretine. Jako ljubazno osoblje,pomazu i izlaze u susret za sve sto je potrebno. Svima bih preporucio saradnju sa njima.'))
  assert.equal(html.match(/aria-label="Ocjena 5 od 5"/g).length, 7)
  assert.equal(html.match(/aria-label="Google"/g).length, 7)
  assert.match(html, /fill:#fbbc04/)
  // Ukupna ocjena i broj recenzija nisu provjereni, pa se ne pišu.
  assert.doesNotMatch(html, /\d[,.]\d od 5|\d+ recenzij/)
})

test('emporium: bez "Veća slova", meni na telefonu je ikonica', () => {
  const src = ['App.jsx', 'Prvi.jsx', 'Sekcije.jsx', 'stil.css', 'ponuda.css', 'nekretnina.css', 'StranaPonuda.jsx', 'StranaNekretnina.jsx'].map((f) => readFileSync(`demoi/emporium/src/${f}`, 'utf8')).join('\n')
  assert.doesNotMatch(src + html, /veca|Veća slova|emporium-slova/)
  assert.match(html, /<summary aria-label="Meni"><svg/)
  assert.match(html, /\.meni summary\{width:3rem;height:3rem/)
})

test('emporium: duboki link ne vuče sliku početne, prijedlozi prvog ekrana', () => {
  // Slika prvog ekrana je lijena; najavljuje je samo skripta u glavi, i to samo na početnoj bez prijedloga.
  assert.match(html, /<img class="" src="\/demo-emporium\/velike\/\d+\.webp"[^>]*loading="lazy"[^>]*fetchpriority="high"/)
  assert.match(html, /else document\.write\('<link rel="preload" as="image" fetchpriority="high"/)
  assert.match(html, /html\.ruta #app\{display:none\}/)
  // Serifno slovo prijedloga se ne najavljuje na početnoj.
  assert.doesNotMatch(html, /preload[^>]*instrument/)
  const p = readFileSync('demoi/emporium/src/Prijedlog.jsx', 'utf8')
  for (const t of ['Izlog', 'Prospekt', 'Noc']) assert.match(p, new RegExp(`function ${t}`))
  assert.match(readFileSync('demoi/emporium/src/put.js', 'utf8'), /prvi=\(\[abc\]\)/)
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

test('emporium: početna kreće od iznosa sa prvog ekrana i vodi na ponudu', () => {
  const p = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
  const x = p.stepenice.kuca.find((y) => y.id === p.prva)
  assert.equal(p.pocetak.c, zaokruzi(x.c))
  const f = { ...POCETNI_FILTER, c: p.pocetak.c, r: 'skupo' }
  assert.equal(p.pocetak.uk, filtriraj(k, f).length)
  assert.deepEqual(p.pocetak.troje.map((y) => y.id), zaTajNovac(k, filtriraj(k, f), f).map((q) => q.x.id))
  assert.match(html, new RegExp(`Pogledajte svih ${p.pocetak.uk} nekretnin`))
  assert.match(html, /href="\/demo-emporium\/nekretnine\?do=250000&amp;r=skupo"/)
  assert.doesNotMatch(html, /Bez granice, i preko|Prikaži još|Kvadratura, sobe i pretraga/)
  assert.match(html, /href="\/demo-emporium\/nekretnina\/\d+"/)
})

test('emporium: radno vrijeme u Brčkom', () => {
  assert.deepEqual(radi(new Date('2026-12-21T10:00:00Z')), { otvoreno: true, t: 'Otvoreno do 17\u00a0h' })
  assert.equal(radi(new Date('2026-12-21T19:00:00Z')).t, 'Otvaramo sutra u 9\u00a0h')
  assert.equal(radi(new Date('2026-12-26T15:00:00Z')).t, 'Otvaramo u ponedjeljak u 9\u00a0h')
})
