// AI asistent na skici za Emporium Nekretnine: pretraga po ponudi, odgovori bez modela, zaštite oko modela i ograničenja.
// Model i Blobs su lažni, u memoriji: test ne šalje ništa Googleu i ne treba ključ.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { pripremi, procitaj, trazi, sastavi, uMjestu, uPonudu, jeCentar, pominju, slicnoKao } from '../demoi/emporium/asistent/pretraga.mjs'
import { USLUGE, oAgenciji } from '../demoi/emporium/asistent/cinjenice.mjs'
import { createHash } from 'node:crypto'
import { citajPitanja, nadjiNauceno, pokriva, slicnost, upisiPitanje } from '../demoi/emporium/asistent/znanje.mjs'
import { bezObjasnjenja, tacneTvrdnje } from '../demoi/emporium/asistent/tvrdnje.mjs'
import { napraviObradu as obradaZnanja } from '../netlify/functions/emporium-znanje.mjs'
import { filtriraj, izUrla } from '../demoi/emporium/src/filter.js'
import { MODEL, REZERVNI, napraviObradu, napraviModel, provjeri, bezKontakta, bezLicnog, smijeModel, prebroj, config, PO_POSJETIOCU, UKUPNO, NAJDUZE } from '../netlify/functions/emporium-pitanje.mjs'

const P = 'public/demo-emporium/podaci/'
const katalog = JSON.parse(readFileSync(`${P}katalog.json`, 'utf8'))
const l = pripremi(katalog, (id) => JSON.parse(readFileSync(`${P}nekretnine/${id}.json`, 'utf8')))
const pitaj = (q) => { const { u } = procitaj(q); return trazi(l, u) }
const SAD = new Date('2026-12-28T10:00:00+01:00')

function lazniStore() {
  const m = new Map(); let v = 0
  return {
    m,
    async getWithMetadata(k) { const z = m.get(k); return z ? { data: JSON.parse(z.d), etag: z.e } : null },
    async setJSON(k, d, { onlyIfMatch, onlyIfNew } = {}) {
      const z = m.get(k)
      if ((onlyIfNew && z) || (onlyIfMatch && z?.e !== onlyIfMatch)) return { modified: false }
      m.set(k, { d: JSON.stringify(d), e: String(++v) }); return { modified: true }
    },
    async list() { return { blobs: [...m.keys()].map((key) => ({ key })) } },
    async delete(k) { m.delete(k) },
  }
}
const zahtjev = (tijelo, h = {}, metoda = 'POST') => new Request('https://hunar.ba/api/emporium-pitanje', { method: metoda, headers: h, body: metoda === 'POST' ? (typeof tijelo === 'string' ? tijelo : JSON.stringify(tijelo)) : undefined })
const BIH = { ip: '1.2.3.4', geo: { country: { code: 'BA' } } }
// Lažni model: prvi poziv vrati uslove, drugi odgovor; pamti šta je dobio.
const laznModel = (uslovi, odgovor) => { const poziv = []; const m = async (u, p) => { poziv.push({ u, p }); return poziv.length % 2 ? uslovi : odgovor }; m.poziv = poziv; return m }
const USLOVI = { namjera: 'trazi', a: 'prodaja', v: 'stan', do: 150000, od: null, m: null, mdo: null, spavace: null, struktura: 'dvosoban', mjesto: 'centar', osobine: [], oglasi: [], red: 'nije_navedeno', dan: false }
const obrada = (model, store = lazniStore()) => napraviObradu({ store: () => store, model: () => model, tajna: () => 'tajna', sad: () => SAD })
const odgovori = async (o, tijelo, k = BIH) => (await o(zahtjev(tijelo), k)).json()

test('asistent: primjer klijenta daje samo dvosobne stanove do 150.000 KM u centru', () => {
  const r = pitaj('Ima li dvosoban stan do 150.000 KM u centru?')
  assert.ok(r.tacno.length)
  for (const { x, n } of r.tacno) assert.ok(x.v === 'stan' && x.a === 'prodaja' && x.c <= 150000 && /dvosob/.test(n), x.n)
  for (const { x } of r.slicno) assert.ok(x.v === 'stan' && x.c <= 150000 && !r.tacno.some((z) => z.x.id === x.id))
  assert.match(sastavi(r), new RegExp(`${r.tacno.length} dvosobn`))
})

test('asistent: cijena, najam, površina i osobine kako ih ljudi pišu', () => {
  const svi = (q, f) => { const r = pitaj(q); assert.ok(r.tacno.length, q); for (const z of r.tacno) assert.ok(f(z.x, z), `${q}: ${z.x.n}`) }
  svi('trazim kucu do 200 hiljada', (x) => x.v === 'kuca' && x.c <= 200000 && x.a === 'prodaja')
  svi('stan do 150', (x) => x.v === 'stan' && x.c <= 150000 && x.a === 'prodaja')
  svi('stan za najam do 600 KM', (x) => x.a === 'najam' && !x.dan && x.c <= 600)
  svi('stan na dan', (x) => x.dan)
  svi('stan od 80.000 do 120.000 KM', (x) => x.c >= 80000 && x.c <= 120000)
  svi('plac za gradnju kuće do 50.000 KM', (x) => x.v === 'zemljiste' && x.c <= 50000)
  svi('zemljište preko 1000 m2', (x) => x.v === 'zemljiste' && x.m >= 1000)
  svi('poslovni prostor u centru za izdavanje', (x) => x.v === 'poslovni' && x.a === 'najam')
  svi('trosoban stan sa liftom', (x, z) => z.st === 3 && /lift/.test(`${z.karB} ${z.n} ${z.o}`))
  assert.equal(procitaj('imam 100000 eura, kuca').u.do, 195583)
  assert.equal(procitaj('najjeftiniji stan').u.red, 'jeftino')
  assert.equal(pitaj('oglas 2855/EN').tacno[0].x.id, 48020)
})

test('asistent: "blizu centra" nije u centru, a mjesto se nađe u svakom padežu', () => {
  assert.ok(jeCentar('u centru') && jeCentar('strogi centar') && !jeCentar('Kolobara'))
  for (const z of l) if (uMjestu(z, 'centar') === 2) assert.match(z.n, /centr|centar/)
  const z = { n: 'stan u blizini centra', o: 'nalazi se 2 km od centra' }
  assert.equal(uMjestu(z, 'centar'), 0)
  const ids = (m) => l.filter((q) => uMjestu(q, m)).map((q) => q.x.id).join()
  assert.ok(ids('Kolobara') && ids('Kolobara') === ids('Kolobari'))
})

test('asistent: link na ponudu samo kad tamo piše isti broj', () => {
  const r = pitaj('kuća do 200.000 KM'), j = uPonudu(katalog, r.u, r.tacno.length)
  assert.equal(filtriraj(katalog, izUrla(j.u)).length, r.tacno.length)
  const b = uPonudu(katalog, pitaj('kuća sa bazenom').u, 9)   // bazen ponuda ne filtrira, pa link ima svoj natpis i svoj broj
  assert.equal(b.t, `Sve kuće u prodaji (${filtriraj(katalog, izUrla(b.u)).length})`)
})

test('asistent: bez modela odgovara i o agenciji i o otvorenom oglasu, a ono što ne zna upućuje na agenciju', async () => {
  const o = obrada(null)
  assert.match((await odgovori(o, { pitanje: 'kad radite?' })).odgovor, /9 do 17/)
  assert.match((await odgovori(o, { pitanje: 'gdje se nalazite' })).odgovor, /Ive Andrića 11/)
  assert.match((await odgovori(o, { pitanje: 'koliko košta', oglas: 48020 })).odgovor, /145\.000 KM/)
  assert.match((await odgovori(o, { pitanje: 'ima li lift?', oglas: 48020 })).odgovor, /ne piše: lift/)
  const n = await odgovori(o, { pitanje: 'kakvo je vrijeme' })
  assert.ok(n.kontakt && !n.oglasi.length && n.nacin === 'pretraga')
  for (const q of ['kolika je provizija', 'koliko se zaradi na stanu', 'želim prodati kuću', 'može li cijena niže']) assert.doesNotMatch((await odgovori(o, { pitanje: q })).odgovor, /proviz|zarad|avans/i, q)
  assert.equal(oAgenciji('dvosoban stan u centru'), null)
})

test('asistent: model dobija samo nađene oglase, a pokazati može samo njih', async () => {
  const m = laznModel(USLOVI, { odgovor: 'U centru su 2 dvosobna stana, jeftiniji je 65.000 KM.', oglasi: [33888, 38202, 999999], ne_znam: false, obilazak: false })
  const r = await odgovori(obrada(m), { pitanje: 'Ima li dvosoban stan do 150.000 KM u centru? Moj broj je 066 123 456, mail ja@primjer.ba' })
  assert.equal(r.nacin, 'ai')
  assert.deepEqual(r.oglasi, [33888])
  assert.equal(r.ostalo, PO_POSJETIOCU - 1)
  assert.doesNotMatch(JSON.stringify(m.poziv), /066 123 456|ja@primjer/)
  assert.match(m.poziv[1].u, /PODACI:/)
})

test('asistent: odgovor sa brojem kojeg nema u podacima, provizijom ili tuđim telefonom otpada', async () => {
  for (const odgovor of ['Najjeftiniji je 61.500 KM.', 'Provizija je mala.', 'Nazovite 065 111 222.', '']) {
    const r = await odgovori(obrada(laznModel(USLOVI, { odgovor, oglasi: [33888], ne_znam: false, obilazak: false })), { pitanje: 'dvosoban stan do 150.000 KM u centru' })
    assert.equal(r.nacin, 'pretraga', odgovor)
    assert.match(r.odgovor, /dvosobn/)
  }
  assert.equal(provjeri('Stan — **65.000 KM**', '65.000 KM', ''), 'Stan, 65.000 KM')
  assert.equal(provjeri('Do 150 hiljada ima.', '150000', ''), 'Do 150 hiljada ima.')
  assert.equal(bezLicnog('zovite +387 66 123 456'), 'zovite [telefon]')
  assert.equal(bezLicnog('stan do 150.000 KM, 60 m2'), 'stan do 150.000 KM, 60 m2')
})

test('asistent: "a jeftinije od toga?" traži ispod najjeftinijeg pokazanog, sa modelom i bez njega', async () => {
  const ranije = [{ ja: true, t: 'stan do 150.000 KM' }, { ja: false, t: 'Ima ih više.', o: [45982, 48020] }]
  const cijena = (id) => katalog.find((x) => x.id === id).c
  for (const m of [null, laznModel({ ...USLOVI, do: null, mjesto: '', struktura: 'nije_navedena', jeftinije: true }, { odgovor: 'Da, ima jeftinijih od 120.000 KM.', oglasi: [], ne_znam: false, obilazak: false })]) {
    const r = await odgovori(obrada(m), { pitanje: 'a jeftinije od toga?', ranije })
    assert.ok(r.oglasi.length && r.oglasi.every((id) => cijena(id) < 120000), r.nacin)
    assert.match(r.odgovor, /od 120\.000\sKM/)
  }
})

test('asistent: ime i broj agentice prikazuje sajt, a ne tekst modela', async () => {
  assert.equal(bezKontakta('Imamo 2 stana od 65.000 KM. Javite se agentici Gorani na 066 900 222.'), 'Imamo 2 stana od 65.000 KM.')
  assert.equal(bezKontakta('U oglasu ne piše lift. To najbolje zna agentica koja vodi ovaj stan.'), 'U oglasu ne piše lift. To najbolje zna agentica koja vodi ovaj stan.')
  assert.equal(provjeri('Vodi ga Gornana Tanasić.', '', ''), null)
  assert.equal(provjeri('Rade Gorana Tanasić i Ivana Petrović.', '', ''), 'Rade Gorana Tanasić i Ivana Petrović.')
  assert.equal(provjeri('Plac je 30000 KM.', '30.000 KM', ''), 'Plac je 30.000 KM.')
  const r = await odgovori(obrada(laznModel(USLOVI, { odgovor: 'Da, imamo 2 dvosobna stana. Nazovite agenticu Goranu Tanasić na 066 900 222.', oglasi: [], ne_znam: false, obilazak: false })), { pitanje: 'dvosoban stan do 150.000 KM u centru' })
  assert.ok(r.nacin === 'ai' && /^Da, imamo 2 dvosobna stana\.( Tu su i [^\d]*)?$/.test(r.odgovor) && !/Tanasić/.test(r.odgovor) && r.agentica && !r.kontakt)
})

test('asistent: posjetiocima iz EU, Švicarske i Britanije i bez poznate zemlje ništa ne ide Googleu', async () => {
  for (const c of ['HR', 'AT', 'DE', 'SI', 'CH', 'GB', 'NO', undefined]) {
    const m = laznModel(USLOVI, {}), r = await odgovori(obrada(m), { pitanje: 'kuća do 200.000 KM' }, { ip: '1', geo: { country: { code: c } } })
    assert.ok(!smijeModel(c) && m.poziv.length === 0 && r.nacin === 'pretraga' && r.oglasi.length, String(c))
  }
  assert.ok(smijeModel('BA') && smijeModel('RS'))
})

test('asistent: kad model padne ili se potroši dan, pretraga i dalje radi', async () => {
  const pad = await odgovori(obrada(async () => { throw new Error('model 429') }), { pitanje: 'kuća do 200.000 KM' })
  assert.ok(pad.nacin === 'pretraga' && pad.oglasi.length === 4)
  const s = lazniStore(), m = laznModel(USLOVI, { odgovor: 'Ima.', oglasi: [], ne_znam: false, obilazak: false }), o = obrada(m, s)
  for (let i = 0; i < PO_POSJETIOCU; i++) assert.equal((await odgovori(o, { pitanje: 'stan' })).nacin, 'ai')
  const n = m.poziv.length, r = await odgovori(o, { pitanje: 'kuća do 200.000 KM' })
  assert.ok(r.nacin === 'potroseno' && r.oglasi.length === 4 && m.poziv.length === n)
  assert.equal((await odgovori(o, { pitanje: 'stan' }, { ...BIH, ip: '5.6.7.8' })).nacin, 'ai')
  assert.ok(!JSON.stringify([...s.m]).includes('1.2.3.4'), 'adresa posjetioca se ne čuva')
})

test('asistent: ukupan dnevni broj, i stari dani se brišu', async () => {
  const s = lazniStore()
  await s.setJSON('2026-12-27', { _: 3 }); await prebroj(s, '1', 't', SAD)
  assert.deepEqual([...s.m.keys()], ['2026-12-28'])
  await s.setJSON('2026-12-28', { _: UKUPNO })
  assert.equal(await prebroj(s, '9', 't', SAD), -1)
  assert.ok(UKUPNO * 2 <= 500, 'dva poziva po pitanju, a besplatno je 500 na dan')
  assert.ok(config.path === '/api/emporium-pitanje' && config.rateLimit.windowLimit <= 30)
})

test('asistent: neispravni zahtjevi se odbijaju', async () => {
  const o = obrada(null)
  assert.equal((await o(zahtjev(null, {}, 'GET'), BIH)).status, 405)
  assert.equal((await o(zahtjev('nije json'), BIH)).status, 400)
  assert.equal((await o(zahtjev({ pitanje: ' ' }), BIH)).status, 400)
  assert.equal((await o(zahtjev({ pitanje: 'a'.repeat(NAJDUZE + 1) }), BIH)).status, 400)
  assert.equal((await o(zahtjev({ pitanje: 'stan' }, { origin: 'https://drugi.ba' }), BIH)).status, 403)
})

test('asistent: poziv Googleu ima ključ u zaglavlju, a ne u adresi', async () => {
  let u, i
  const m = napraviModel('KLJUC', async (a, b) => { u = a; i = b; return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'misao', thought: true }, { text: '{"a":1}' }] } }] })) })
  assert.deepEqual(await m('uputstvo', [{ ja: true, t: 'x' }], {}, 0), { a: 1 })
  assert.ok(!u.includes('KLJUC') && i.headers['x-goog-api-key'] === 'KLJUC')
})

test('asistent: kad je prvi model preopterećen ili kasni, odgovara rezervni', async () => {
  const dobro = () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '{"a":2}' }] } }] }))
  const pada = [], kasni = [], sve = []
  assert.deepEqual(await napraviModel('K', async (a) => { pada.push(a); return a.includes(MODEL) ? new Response('', { status: 503 }) : dobro() })('u', [], {}, 0), { a: 2 })
  assert.ok(pada.length === 2 && pada[1].includes(REZERVNI))
  let prekinut = false
  const spor = (a, b) => { kasni.push(a); return a.includes(MODEL) ? new Promise((_, x) => b.signal.addEventListener('abort', () => { prekinut = true; x(new Error('prekid')) })) : Promise.resolve(dobro()) }
  assert.deepEqual(await napraviModel('K', spor, 10)('u', [], {}, 0), { a: 2 })
  assert.ok(prekinut && kasni.length === 2)
  await napraviModel('K', async (a) => { sve.push(a); return dobro() }, 5)('u', [], {}, 0); await new Promise((r) => setTimeout(r, 20))
  assert.equal(sve.length, 1)   // dok prvi radi, rezervni se ne troši
  await assert.rejects(napraviModel('K', async () => new Response('', { status: 503 }))('u', [], {}, 0), /503.*503/)
})

test('asistent: kad drugi poziv padne, ostaju oglasi po shvaćenom pitanju', async () => {
  let n = 0
  const r = await odgovori(obrada(async () => { if (n++) throw new Error('model 503'); return { ...USLOVI, struktura: 'nije_navedena', mjesto: '', v: 'kuca', do: 180000, osobine: ['dvoriste'] } }), { pitanje: 'nešto za porodicu' })
  assert.match(r.odgovor, /kuć\p{L}+ u prodaji do 180\.000\sKM sa dvorištem/u)
  assert.equal(r.oglasi.length, 4)
})

test('asistent: bez modela razumije i "ovaj stan", eure, "imamo oko" i isplativost', async () => {
  const o = obrada(null), q = async (pitanje, oglas) => odgovori(o, { pitanje, oglas })
  assert.match((await q('Ima li ovaj stan lift i parking?', 48020)).odgovor, /U oglasu ne piše/)
  assert.match((await q('Koliko je to u eurima?', 48020)).odgovor, /74\.137 €/)
  assert.match((await q('Tražimo kuću sa dvorištem, imamo oko 180 hiljada')).odgovor, /do 180\.000\sKM sa dvorištem/)
  assert.match((await q('Isplati li se kupiti stan za izdavanje?')).odgovor, /isplativosti ne mogu/)
})

// Učenje i dnevnik (zahtjev klijenta 28. 12. 2026).
const ODG = { id: 'lekcija-1', pitanja: ['Primate li kućne ljubimce?', 'Može li pas u stan'], odgovor: 'To zavisi od vlasnika stana. Pitajte nas za konkretan stan, odmah provjerimo.', oglas: null }
const saZnanjem = async (l) => { const s = lazniStore(); await s.setJSON('znanje', l); return s }

test('asistent: na naučeno pitanje daje odgovor agencije od riječi do riječi, bez modela', async () => {
  const s = await saZnanjem([ODG]), m = laznModel(USLOVI, {})
  for (const q of ['Primate li kućne ljubimce?', 'primate li KUCNE LJUBIMCE', 'Može li pas u stan?']) {
    const r = await odgovori(obrada(m, s), { pitanje: q })
    assert.ok(r.nacin === 'nauceno' && r.odgovor === ODG.odgovor && r.kontakt, q)
  }
  assert.equal(m.poziv.length, 0)
  const r = await odgovori(obrada(laznModel({ ...USLOVI, namjera: 'agencija', nauceno: 1 }, {}), s), { pitanje: 'imam mačku, je li to problem' })
  assert.ok(r.nacin === 'nauceno' && r.odgovor === ODG.odgovor)
  assert.equal(nadjiNauceno([ODG], 'dvosoban stan do 150.000 KM', null, 0.6), null)
  assert.ok(slicnost('Kad radite?', 'Gdje radite?') === 0 && slicnost('stan do 100.000 KM', 'stan do 200.000 KM') < 0.99)
})

test('asistent: odgovor za jedan oglas ne vrijedi na drugom', async () => {
  const s = await saZnanjem([{ ...ODG, pitanja: ['Ima li lift?'], odgovor: 'Lift se ugrađuje u martu.', oglas: 48020 }]), o = obrada(null, s)
  assert.equal((await odgovori(o, { pitanje: 'ima li lift', oglas: 48020 })).odgovor, 'Lift se ugrađuje u martu.')
  assert.notEqual((await odgovori(o, { pitanje: 'ima li lift', oglas: 45982 })).nacin, 'nauceno')
  const m = laznModel({ ...USLOVI, namjera: 'o_oglasu', nauceno: 1, osobine: ['lift'] }, { odgovor: 'U oglasu ne piše lift.', oglasi: [], ne_znam: true, obilazak: false })
  assert.notEqual((await odgovori(obrada(m, s), { pitanje: 'kako je sa liftom', oglas: 45982 })).nacin, 'nauceno')
})

test('asistent: dnevnik pamti pitanje i ishod, a telefon, email i adresu ne', async () => {
  const s = lazniStore(), o = obrada(null, s)
  await odgovori(o, { pitanje: 'kakvo je vrijeme, zovite 066 123 456 ili ja@primjer.ba' }); await odgovori(o, { pitanje: 'kuća do 200.000 KM' }); await odgovori(o, { pitanje: 'trosoban stan do 1.000 KM' })
  const l = await citajPitanja(s, 30, SAD)
  assert.deepEqual(l.map((z) => z.s), ['nema', 'ok', 'ne_zna'])
  assert.ok(l[1].u.v === 'kuca' && l[1].u.do === 200000 && l[1].ol.length === 4 && l[1].dan === '2026-12-28')
  assert.doesNotMatch(JSON.stringify([...s.m]), /066 123|ja@primjer|1\.2\.3\.4/)
  await s.setJSON('log/2026-08-01', [{}]); await upisiPitanje(s, { id: 'x' }, new Date('2026-12-29T10:00:00+01:00'))
  assert.ok(!s.m.has('log/2026-08-01') && s.m.has('log/2026-12-28'), 'poslije 90 dana se briše')
})

test('asistent: stranica za agenciju radi samo sa ključem i sprema, mijenja i briše odgovore', async () => {
  const s = lazniStore(), hash = createHash('sha256').update('dobar').digest('hex'), o = obradaZnanja(() => s, hash, () => SAD)
  const zovi = async (metoda, tijelo, k = 'dobar') => { const r = await o(new Request('https://hunar.ba/api/emporium-znanje', { method: metoda, headers: k ? { authorization: `Bearer ${k}` } : {}, body: tijelo && JSON.stringify(tijelo) })); return { s: r.status, d: await r.json() } }
  for (const k of ['', 'los']) for (const m of ['GET', 'POST']) assert.equal((await zovi(m, m === 'POST' ? { radnja: 'sacuvaj' } : undefined, k)).s, 401)
  await odgovori(obrada(null, s), { pitanje: 'primate li pse' })
  const g = await zovi('GET'); assert.ok(g.d.pitanja.length === 1 && g.d.znanje.length === 0)
  assert.equal((await zovi('POST', { radnja: 'sacuvaj', pitanja: [' '], odgovor: 'x' })).s, 400)
  const n = (await zovi('POST', { radnja: 'sacuvaj', pitanja: ['Primate li pse?', 'Primate li pse?'], odgovor: 'Zavisi od vlasnika.' })).d.znanje
  assert.ok(n.length === 1 && n[0].pitanja.length === 1 && n[0].oglas === null)
  assert.equal((await odgovori(obrada(null, s), { pitanje: 'Primate li pse?' })).odgovor, 'Zavisi od vlasnika.')
  assert.equal((await zovi('POST', { radnja: 'sacuvaj', ...n[0], odgovor: 'Novo.' })).d.znanje[0].odgovor, 'Novo.')
  assert.equal((await zovi('POST', { radnja: 'obrisi', id: n[0].id })).d.znanje.length, 0)
  await zovi('POST', { radnja: 'ukloni', zapisi: g.d.pitanja }); assert.equal((await zovi('GET')).d.pitanja.length, 1)
  assert.match(readFileSync('netlify/functions/emporium-znanje.mjs', 'utf8'), /OTISAK = '[0-9a-f]{64}'/)
})

test('asistent: uslov koji ne može provjeriti kaže otvoreno i šalje agentici', async () => {
  const m = laznModel({ ...USLOVI, a: 'najam', do: null, struktura: 'nije_navedena', mjesto: '', ostalo: ['kućni ljubimci'] }, { odgovor: 'Proizvoljno 777.', oglasi: [], ne_znam: false, obilazak: false }), s = lazniStore()
  const r = await odgovori(obrada(m, s), { pitanje: 'stan za najam gdje može pas' })
  assert.match(r.odgovor, /„kućni ljubimci” u oglasima ne piše/); assert.ok(r.kontakt && r.agentica)
  assert.match(m.poziv[1].u, /"ne_zna_se":\["kućni ljubimci"\]/)
  assert.equal((await citajPitanja(s, 1, SAD))[0].s, 'ne_zna')
  const bm = await odgovori(obrada(null), { pitanje: 'vikendica do 80.000' })
  assert.match(bm.odgovor, /pominje „vikendica”/); assert.equal(bm.nacin, 'pretraga')
  const m2 = laznModel({ ...USLOVI, v: 'kuca', do: 80000, struktura: 'nije_navedena', mjesto: '', ostalo: ['vikendica'] }, { odgovor: 'Izmišljam 777.', oglasi: [], ne_znam: false, obilazak: false })
  const v = await odgovori(obrada(m2), { pitanje: 'vikendica do 80.000' })
  assert.match(v.odgovor, /pominje „vikendica”/); assert.ok(v.oglasi.length && v.oglasi.every((id) => l.find((z) => z.x.id === id && /vikendic/.test(z.n + z.o))))
  assert.match(v.jos.t, /^Sve kuće u prodaji do 80\.000\sKM \(\d+\)$/)
  assert.ok(pominju(l, 'pogled na park').length < l.length && pominju(l, 'blizu škole').every((z) => /skol/.test(z.o + z.n + z.karB)))
})

test('asistent: tvrdnja koja nije u oglasu ne prolazi', () => {
  const z = (id) => l.find((q) => q.x.id === id), t = (o, d) => tacneTvrdnje(o, { nadjeni: [z(45982), z(33888)], ...d })
  assert.equal(t('Izdvajamo stan od 60 m² na četvrtom spratu za 120.000 KM.'), '')
  assert.match(t('Stan od 60 m² je na drugom spratu.'), /sprat/)
  assert.match(t('Izdvajamo stan od 60 m² za 65.000 KM.'), /brojevi|par/)
  assert.match(t('Stan ima bazen.'), /osobina/)
  assert.match(t('Sve naše nekretnine su u Brčkom.'), /Brčko/)
  assert.equal(bezObjasnjenja('Stan u Banjoj Luci nemamo u ponudi, jer se sve nalazi u Brčkom. To najbolje zna agentica.', true), 'Stan u Banjoj Luci nemamo u ponudi.')
  const j = { nadjeni: [z(48020)], jedan: true, trazene: ['lift'], poznati: '', okolo: 'ima li lift' }
  assert.match(tacneTvrdnje('Da, zgrada ima lift.', j), /ne piše/)
  assert.equal(tacneTvrdnje('U oglasu ne piše da zgrada ima lift.', j), '')
  assert.match(tacneTvrdnje('U oglasu ne piše da ima klimu.', { ...j, trazene: ['klima'] }), /a piše/)
})

test('asistent: na oba izgleda, bez ključa u kodu i bez zabranjenih riječi na sajtu', () => {
  assert.match(readFileSync('netlify.toml', 'utf8'), /\[functions\."emporium-pitanje"\]\s+included_files = \["public\/demo-emporium\/podaci\/\*\*"\]/)
  for (const d of ['demo-emporium', 'demo-emporium-2']) {
    const f = readdirSync(`public/${d}/app`), js = f.find((n) => /^Asistent-.*\.js$/.test(n))
    assert.ok(js && f.some((n) => /^Asistent-.*\.css$/.test(n)), d)
    const s = readFileSync(`public/${d}/app/${js}`, 'utf8')
    assert.match(s, /\/api\/emporium-pitanje/)
    for (const tekst of ['Razgovarajte s agenticom', 'WhatsApp', 'Pitajte asistenta', '-prikazan']) assert.ok(s.includes(tekst), d + ' ' + tekst)
    assert.doesNotMatch(s, /proviz|zarad|avans|—|–/i)
  }
  for (const f of ['netlify/functions/emporium-pitanje.mjs', 'demoi/emporium/src/Asistent.jsx']) assert.ok(existsSync(f) && !/AIza[\w-]{20}|AQ\.[\w-]{20}/.test(readFileSync(f, 'utf8')))
})

test('asistent: kad uz tražene pokaže i slične oglase, to i kaže', async () => {
  const u = { ...USLOVI, struktura: 'jednosoban', mjesto: '', do: 80000 }, r = trazi(l, procitaj('jednosoban stan do 80.000 KM').u)
  assert.ok(r.tacno.length && r.slicno.length)
  const o = (odgovor) => odgovori(obrada(laznModel(u, { odgovor, oglasi: [r.tacno[0].x.id, r.slicno[0].x.id], ne_znam: false, obilazak: false })), { pitanje: 'jednosoban stan do 80.000 KM' })
  assert.match((await o('Imamo jednosoban stan u ponudi.')).odgovor, /u ponudi\. Tu su i /)
  assert.doesNotMatch((await o('Imamo jednosoban stan i jedan sličan.')).odgovor, /Tu su i /)
})

test('asistent: slično kao otvoreni oglas nikad ne vrati taj isti, a nepostojeći broj kaže da ga nema', async () => {
  // Model je prepisao cijeli oglas u uslove, pa bi bez naše provjere našao samo njega.
  const m = () => laznModel({ ...USLOVI, struktura: 'dvoiposoban', do: 145000, m: 55 }, { odgovor: 'Izmišljam 777.', oglasi: [], ne_znam: false, obilazak: false })
  for (const model of [null, m()]) {
    const r = await odgovori(obrada(model), { pitanje: 'Ima li nešto slično, a jeftinije?', oglas: 48020 })
    assert.ok(r.oglasi.length && r.oglasi.every((id) => id !== 48020 && katalog.find((x) => x.id === id).c < 145000), JSON.stringify(r))
  }
  assert.equal(slicnoKao(l.find((z) => z.x.id === 48020), 'Može li jeftinije?'), null)   // pita za popust, a ne za drugi stan
  const r = await odgovori(obrada(m()), { pitanje: 'oglas 99999' })
  assert.match(r.odgovor, /ne nalazim/); assert.ok(!r.oglasi.length && r.kontakt)
})

test('asistent: usluge su od riječi do riječi sa sajta i nikad ne kaže da agencija nešto ne radi', async () => {
  for (const p of ['emporium', 'emporium-2']) { const o = readFileSync(`demoi/${p}/src/StranaONama.jsx`, 'utf8'); for (const t of Object.values(USLUGE)) assert.ok(o.includes(t), `${p}: ${t}`) }
  assert.match(oAgenciji('koliko vrijedi moja kuća'), /procjenjujemo/); assert.match(oAgenciji('Mogu li kupiti stan na kredit?'), /bankama/); assert.equal(oAgenciji('Primate li kreditne kartice?'), null)
  const m = laznModel({ ...USLOVI, namjera: 'agencija' }, { odgovor: 'Ne procjenjujemo vrijednost nekretnina.', oglasi: [], ne_znam: false, obilazak: false })
  assert.match((await odgovori(obrada(m), { pitanje: 'koliko vrijedi moja kuća' })).odgovor, /^Vrijednost procjenjujemo prema tržištu/)
})

test('asistent: uslov iz pretrage nađe odgovor agencije i kad je napisan drugom riječju', () => {
  const o = (p, oglas = null) => ({ id: 'x', pitanja: [p], odgovor: 'Tako je.', oglas }), lj = o('Primate li kućne ljubimce u stanove za najam?')
  for (const t of ['pas', 'psa', 'može pas', 'mačka', 'kućni ljubimci']) assert.equal(pokriva([lj], t, null), lj, t)
  for (const t of ['pa', 'pasoš', 'pogled na rijeku', 'terasa']) assert.equal(pokriva([lj], t, null), null, t)
  assert.equal(pokriva([o('Koliko košta parking mjesto?')], 'parking mjesto', null), null)
  assert.equal(pokriva([o('Ima li zgrada lift?', 48020)], 'lift', 45982), null)
})

test('asistent: porez, notar i advokat idu agentici, osim ako je agencija upisala odgovor', async () => {
  const m = () => laznModel({ ...USLOVI, namjera: 'agencija' }, { odgovor: 'Advokat nije neophodan.', oglasi: [], ne_znam: false, obilazak: false })
  const m1 = m(), r = await odgovori(obrada(m1), { pitanje: 'Trebam li advokata za kupovinu?' })
  assert.match(r.odgovor, /ne znam sa sigurnošću/); assert.ok(r.kontakt); assert.equal(m1.poziv.length, 1)
  assert.match(tacneTvrdnje('Angažovanje advokata nije neophodno.', { nadjeni: [], agencija: true }), /savjet/)
})
