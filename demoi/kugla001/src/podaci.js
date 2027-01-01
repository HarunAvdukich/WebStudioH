// Izvor podataka. Front ne zna odakle artikli dolaze: oba izvora vraćaju isti oblik.
//   1) statično: public/demo-kugla001/podaci/katalog.json (skica, 570 artikala sa PIK-a)
//   2) WordPress: WooCommerce Store API (/wp-json/wc/store/v1/products), adresa u VITE_WP_URL ili ?wp=https://...
import { useSyncExternalStore } from 'react'

export const BAZA = '/demo-kugla001/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'
export const slika = (p) => (!p ? '' : /^(https?:|data:|blob:|\/)/.test(p) ? p : CDN + p)
export const WP = ((new URLSearchParams(location.search).get('wp') || import.meta.env.VITE_WP_URL || '').replace(/\/+$/, '')).replace(/^(?!https:\/\/|http:\/\/localhost:).+/, '')

export const BOJE = { '': '#ffc21a', zidovi: '#7bd65a', kuca: '#2fcbc0', kuhinja: '#ff8247', ljepota: '#ff86b5', tehnika: '#62adff', djeca: '#b9a0ff', odjeca: '#ff6a78', vani: '#cfe03c' }
export const bojaOdjela = (g) => BOJE[g] || Object.values(BOJE)[1 + ([...String(g)].reduce((z, x) => z + x.charCodeAt(0), 0) % 8)]
// Budžet ide po koracima, jer je razlika od 5 do 10 KM kupcu važnija nego od 200 do 205.
export const KORACI = [5, 10, 15, 20, 25, 30, 40, 60, 9999]

export const normal = (t) => String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/×/g, 'x').replace(/[^a-z0-9.,]+/g, ' ').trim()
export const broj = (c) => (c % 1 ? c.toFixed(2) : String(c)).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')
export const artikala = (n) => `${broj(n)} ${n % 10 === 1 && n % 100 !== 11 ? 'artikal' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'artikla' : 'artikala'}`
export const ploca = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'ploča' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'ploče' : 'ploča'}`
// Tapete se ne šalju ispod 10 komada (piše u oglasima).
export const najmanje = (a) => (a && a.g === 'zidovi' && a.c <= 3.1 && /tapet/i.test(a.n) ? 10 : 1)

const tekst = (h) => new DOMParser().parseFromString(String(h || ''), 'text/html').body.textContent.trim()
// Store API vraća cijenu kao tekst u najmanjoj jedinici ("290" = 2,90 KM kad je currency_minor_unit 2).
export function izWooCommerce(lista) {
  const odjeli = new Map()
  const artikli = lista.filter((p) => p.prices).map((p, i) => {
    const kat = p.categories || [], o = kat.find((x) => !x.parent) || kat[0] || { name: 'Ostalo', slug: 'ostalo' }
    odjeli.set(o.slug, { s: o.slug, n: tekst(o.name), o: '', br: (odjeli.get(o.slug)?.br || 0) + 1 })
    return { id: p.id, n: tekst(p.name), s: p.slug, g: o.slug, c: Number(p.prices.price) / 10 ** (p.prices.currency_minor_unit ?? 2), p: 0, sl: (p.images || []).map((x) => x.src), o: tekst(p.short_description || p.description), k: i < 560 ? i : -1, d: 0 }
  })
  return { meta: { atlas: 25, ukupno: artikli.length, wp: true }, odjeli: [...odjeli.values()], artikli }
}
async function izWordPressa() {
  const sve = []
  for (let str = 1; str < 50; str++) {
    const r = await fetch(`${WP}/wp-json/wc/store/v1/products?per_page=100&page=${str}`)
    if (!r.ok) throw new Error('WooCommerce ' + r.status)
    sve.push(...(await r.json()))
    if (str >= Number(r.headers.get('X-WP-TotalPages') || 1)) break
  }
  return izWooCommerce(sve)
}

// ---------- spremište: katalog + artikli koje je posjetilac sam dodao na stranici "Kako se vodi" ----------
const KLJUC = 'kugla001-moji'
let moji = []
try { moji = JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { moji = [] }
let osnova = null, kat = null, greska = '', obecanje = null
const slusaoci = new Set()
const javi = () => slusaoci.forEach((f) => f())
const slozi = () => {
  if (!osnova) return
  const artikli = [...moji, ...osnova.artikli].map((a) => ({ ...a, t: a.t || normal(a.n + ' ' + (osnova.odjeli.find((o) => o.s === a.g)?.n || '')) }))
  kat = { ...osnova, artikli, odjeli: osnova.odjeli.map((o) => ({ ...o, br: artikli.filter((a) => a.g === o.s).length })), po: new Map(artikli.map((a) => [a.s, a])), poId: new Map(artikli.map((a) => [a.id, a])), poK: new Map(artikli.filter((a) => a.k >= 0).map((a) => [a.k, a])) }
  javi()
}
export function ucitajKatalog() {
  return (obecanje ||= (WP ? izWordPressa() : fetch(BAZA + 'podaci/katalog.json').then((r) => { if (!r.ok) throw new Error('katalog ' + r.status); return r.json() }))
    .then((k) => { osnova = k; slozi() }).catch((e) => { greska = String(e.message || e); obecanje = null; javi(); throw e }))
}
const pretplata = (f) => { slusaoci.add(f); return () => slusaoci.delete(f) }
export const useKatalog = () => useSyncExternalStore(pretplata, () => kat)
export const useGreska = () => useSyncExternalStore(pretplata, () => greska)
export const mojiArtikli = () => moji
export function dodajMoj({ n, c, g, sl }) {
  // Ćelije atlasa 600 do 619 su prazne i čekaju nove artikle.
  const zauzete = new Set(moji.map((m) => m.k)); let k = 600; while (zauzete.has(k) && k < 619) k++
  const id = Date.now(), a = { id, n, c, g, sl: [sl], s: 'novo-' + id, p: 0, o: '', k, moj: 1 }
  moji = [a, ...moji.filter((m) => m.k !== k)]
  try { localStorage.setItem(KLJUC, JSON.stringify(moji)) } catch { /* puno: artikal ostaje do zatvaranja stranice */ }
  slozi(); return a
}
export function obrisiMoje() { moji = []; localStorage.removeItem(KLJUC); slozi() }

export const trazi = (l, q) => { const r = normal(q).split(' ').filter(Boolean); return r.length ? l.filter((a) => r.every((x) => a.t.includes(x))) : l }
