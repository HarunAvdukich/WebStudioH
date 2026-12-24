// Filter ponude, bez uvoza, da ga provjeri i tests/emporium.test.mjs.
// c = najviša cijena (null znači bez granice), od = najniža. m i md: kvadratura od i do. e: Emporium ID.
// ek: samo nekretnine sa oznakom "Ekskluzivno" (ugovor o ekskluzivnom zastupanju), koju agencija stavi u WordPressu.
export const POCETNI_FILTER = { v: 'sve', a: 'prodaja', c: null, od: 0, m: 0, md: 0, s: 0, q: '', e: '', g: '', ek: 0, r: 'novo' }
const bez = (t) => t.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
// Emporium ID kako ga ljudi prepišu: "ID 2867/IP", "Emporium ID: 2867", "2867/ip" i "2867" su isti broj.
export const cistId = (t) => bez(t || '').replace(/\s+/g, '').replace(/^(emporium)?(id)?[:.#-]*/, '')
export function filtriraj(k, f) {
  f = { ...POCETNI_FILTER, ...f }
  // Riječ bez zadnjeg samoglasnika, da "Kolobara" nađe i "u Kolobari".
  const rijeci = bez(f.q).split(/\s+/).filter(Boolean).map((r) => (r.length > 4 ? r.replace(/[aeiou]$/, '') : r)), e = cistId(f.e)
  // Cijeli broj je tačno taj oglas (467 nije i 4671); dok se kuca, vrijedi i početak broja.
  const ceo = e && k.some((x) => cistId(x.e).split('/')[0] === e)
  const l = k.filter((x) => x.a === f.a && (f.v === 'sve' || x.v === f.v) && (!f.c || (x.c && !x.dan && x.c <= f.c)) && (!f.od || (x.c && !x.dan && x.c >= f.od)) &&
    (!f.m || x.m >= f.m) && (!f.md || (x.m && x.m <= f.md)) && (!f.s || x.s >= f.s) && (!f.g || x.g === f.g) && (!f.ek || x.ek) &&
    (!e || (ceo ? cistId(x.e).split('/')[0] === e : cistId(x.e).startsWith(e)) || String(x.id) === e) &&
    (!rijeci.length || rijeci.every((r) => bez(`${x.n} ${x.e}`).includes(r))))
  // Stan na dan nije najjeftiniji mjesečni najam, pa ide iza njih.
  const red = (x) => (x.dan ? 1e8 : x.c || 1e9)
  const po = { jeftino: (a, b) => red(a) - red(b), skupo: (a, b) => (b.c || 0) - (a.c || 0), veliko: (a, b) => (b.m || 0) - (a.m || 0) }[f.r]
  return po ? l.sort(po) : l
}

// Fotografija na prvom ekranu: ono što pretraga trenutno nalazi. Dok ništa nije izabrano, samo izdvojene na početnoj
// (prve), jer su to najbolje fotografije; u najmu izdvojenih nema, pa stoji "Top ponuda".
export function zaZid(k, t, prve = []) {
  const f = zaPonudu(k, t), l = filtriraj(k, f)
  if (f.v !== 'sve' || f.c || f.od || f.m || f.s || f.e) return l
  const i = prve.map((id) => l.find((x) => x.id === id)).filter(Boolean)
  return i.length ? i : l.filter((x) => x.t)
}

// Filter u adresi stranice, da se link može poslati: ?v=stan&do=150000&s=2. Podrazumijevano se ne piše.
const URL_IME = { v: 'v', a: 'a', c: 'do', od: 'od', m: 'm', md: 'mdo', s: 's', q: 'q', e: 'id', g: 'g', ek: 'ek', r: 'r' }
const BROJ = new Set(['c', 'od', 'm', 'md', 's', 'ek'])
export function izUrla(search) {
  const p = new URLSearchParams(search), f = { ...POCETNI_FILTER }
  for (const [k, u] of Object.entries(URL_IME)) {
    const v = p.get(u)
    if (v === null || v === '') continue
    if (BROJ.has(k)) { const n = parseInt(v, 10); if (n > 0) f[k] = n } else f[k] = v
  }
  if (!['prodaja', 'najam'].includes(f.a)) f.a = 'prodaja'
  if (!['sve', 'stan', 'kuca', 'zemljiste', 'poslovni', 'garaza'].includes(f.v)) f.v = 'sve'
  if (!['novo', 'jeftino', 'skupo', 'veliko'].includes(f.r)) f.r = 'novo'
  return f
}
export function uUrl(f) {
  const p = new URLSearchParams()
  for (const [k, u] of Object.entries(URL_IME)) if (f[k] && f[k] !== POCETNI_FILTER[k]) p.set(u, f[k])
  const s = p.toString()
  return s ? `?${s}` : ''
}

// Okrugli iznosi, isti u pretrazi, u budžetu i u ponudi. Klizač u budžetu ide sitnije.
export const GRANICE = {
  prodaja: { max: 500000, korak: 5000, stope: [5000, 10000, 20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 100000, 110000, 120000, 130000, 140000, 150000, 160000, 180000, 200000, 220000, 250000, 300000, 350000, 400000, 450000, 500000] },
  najam: { max: 3000, korak: 50, stope: [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1500, 2000, 2500, 3000] },
}
// Sljedeći iznos u smjeru p. undefined: dalje se ne može. null: bez granice.
export function korak(a, c, p, l = GRANICE[a].stope) {
  if (p > 0) return c === null ? undefined : l.find((q) => q > c) ?? null
  return c === null ? l[l.length - 1] : l.findLast ? l.findLast((q) => q < c) : [...l].reverse().find((q) => q < c)
}

// Spavaće sobe imaju smisla samo za stan i kuću.
export const BEZ_SOBA = new Set(['zemljiste', 'garaza', 'poslovni'])
export const KVADRATI = [30, 40, 50, 60, 70, 80, 100, 120, 150, 200, 300, 500, 1000, 2000, 5000, 10000]
// Pretraga na prvom ekranu nudi samo ono što postoji: za svaku vrstu iznosi, kvadrature i sobe sa bar jednom
// nekretninom. Svaki ponuđeni izbor, sam za sebe, zato ima rezultat. Spisak cijena staje na prvom iznosu koji sve pokrije.
export function moguce(k, a, v) {
  const l = k.filter((x) => x.a === a && (v === 'sve' || x.v === v)), c = l.filter((x) => x.c && !x.dan).map((x) => x.c), naj = Math.max(...c)
  const m = Math.max(0, ...l.map((x) => x.m || 0)), s = BEZ_SOBA.has(v) ? 0 : Math.max(0, ...l.map((x) => x.s || 0))
  const st = GRANICE[a].stope
  return { do: st.filter((q, i) => q >= Math.min(...c) && !(st[i - 1] >= naj)), od: st.filter((q) => q <= naj), m: KVADRATI.filter((q) => q <= m), s: [1, 2, 3, 4, 5].filter((q) => q <= s) }
}
// Šta pretraga preda ponudi. Emporium ID je tačno jedna nekretnina, pa uz njega ostala polja ne važe,
// a ako je u najmu, otvori se najam.
export function zaPonudu(k, t) {
  if (!cistId(t.e)) return { ...t, e: '' }
  const ima = (a) => filtriraj(k, { a, e: t.e }).length > 0, druga = t.a === 'najam' ? 'prodaja' : 'najam'
  return { ...POCETNI_FILTER, a: !ima(t.a) && ima(druga) ? druga : t.a, e: cistId(t.e).toUpperCase() }
}

// Izbor sa prvog ekrana. Vrati novi filter: ono što nova vrsta nema (sobe za plac, 5.000 m² za stan) skine.
export function izaberi(k, t, p, ima = () => true) {
  const n = { ...t, ...p }
  // Uz ID ostala polja ne važe, pa promjena bilo kojeg od njih znači da ID više nije ono što se traži.
  if (!('e' in p)) n.e = ''
  if (p.a && p.a !== t.a) Object.assign(n, { c: null, od: 0, v: ima(p.a, n.v) ? n.v : 'sve' })
  if (BEZ_SOBA.has(n.v)) n.s = 0
  if (p.c && n.od >= p.c) n.od = 0
  if (p.od && n.c && n.c <= p.od) n.c = null
  if (k && (p.a || p.v)) {
    const o = moguce(k, n.a, n.v)
    if (n.c && n.c < o.do[0]) n.c = null
    if (n.od && !o.od.includes(n.od)) n.od = 0
    if (n.m && !o.m.includes(n.m)) n.m = 0
    if (n.s && !o.s.includes(n.s)) n.s = 0
  }
  return n
}

// "Šta mogu za taj novac?" Od svake vrste jedna: ako u posljednjih 15% ispod iznosa ima oglasa sa oznakom
// "Top ponuda", najskuplji od njih, inače onaj koji je najbliži iznosu. Kuća uz njihov auto je već u "Prodajete?".
// Ako takve nema, najjeftinija te vrste, označena sa od: 1. Isto računa i pripremi.py.
const U_PRODAJETE = 46031
export function zaTajNovac(k, rez, f) {
  if (f.v !== 'sve' || !f.c) return []
  const uze = f.m || f.s || f.q || f.g, naj = (l) => l.reduce((n, y) => (!n || y.c > n.c ? y : n), null)
  return (f.a === 'najam' ? ['stan', 'poslovni'] : ['kuca', 'stan', 'zemljiste']).map((v) => {
    const l = rez.filter((y) => y.v === v && y.id !== U_PRODAJETE)
    const x = naj(l.filter((y) => y.t && y.c >= f.c * 0.85)) || naj(l)
    if (x) return { x }
    const od = !uze && k.filter((y) => y.a === f.a && y.v === v && y.c && !y.dan).reduce((n, y) => (!n || y.c < n.c ? y : n), null)
    return od ? { x: od, od: 1 } : null
  }).filter(Boolean)
}
