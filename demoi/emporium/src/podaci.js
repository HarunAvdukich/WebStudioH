// Sav pristup podacima je ovdje. Skica čita katalog iz JSON-a koji je napravljen iz njihovog
// WordPressa (pripremi.py), a galeriju svakog oglasa uživo iz WordPress REST API-ja.
// Za pravi sajt se mijenja samo ovaj fajl.
import poc from './pocetni.json'

export const OSNOVA = '/demo-emporium'
const WP = 'https://emporium-nekretnine.com'
export { poc }

let katalog
export const ucitajKatalog = () => (katalog ||= fetch(`${OSNOVA}/podaci/katalog.json`).then((r) => {
  if (!r.ok) throw new Error('katalog')
  return r.json()
}).catch((e) => { katalog = null; throw e }))

export const ucitajOglas = (id) => fetch(`${OSNOVA}/podaci/oglasi/${id}.json`).then((r) => r.json())

export async function ucitajGaleriju(id, signal) {
  const r = await fetch(`${WP}/wp-json/wp/v2/media?parent=${id}&per_page=40&order=asc&orderby=id&_fields=id,source_url`, { signal })
  if (!r.ok) throw new Error('galerija')
  return (await r.json()).map((x) => x.source_url).filter((u) => /\.(jpe?g|png|webp)$/i.test(u))
}

const VELIKE = new Set([...poc.zgrada, ...poc.izdvojene].map((x) => x.id))
export const slika = (x) => `${OSNOVA}/slike/${x.id}.webp`
export const velika = (x) => (VELIKE.has(x.id) ? `${OSNOVA}/velike/${x.id}.webp` : x.i ? `${WP}/wp-content/uploads/${x.i}` : slika(x))
export const srcset = (x) => `${slika(x)} 640w, ${velika(x)} 1200w`
export const naSajtu = (x) => `${WP}/nekretnine/${x.l}/`

// Brojevi i riječi
export const broj = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.')
export const km = (n) => `${broj(n)}\u00a0KM`
export const cijena = (x) => (x.c ? km(x.c) + (x.a === 'najam' ? ' mjesečno' : '') : x.p || 'Cijena na upit')
export const mn = (n, jedna, dvije, pet) => {
  const d = n % 10, s = n % 100
  return d === 1 && s !== 11 ? jedna : d > 1 && d < 5 && (s < 10 || s > 20) ? dvije : pet
}
export const VRSTE = [
  ['sve', 'Sve', 'nekretninu', 'nekretnine', 'nekretnina'],
  ['stan', 'Stan', 'stan', 'stana', 'stanova'],
  ['kuca', 'Kuća', 'kuću', 'kuće', 'kuća'],
  ['zemljiste', 'Zemljište', 'zemljište', 'zemljišta', 'zemljišta'],
  ['poslovni', 'Poslovni', 'poslovni prostor', 'poslovna prostora', 'poslovnih prostora'],
  ['garaza', 'Garaža', 'garažu', 'garaže', 'garaža'],
]
export const kolicina = (n, v) => { const r = VRSTE.find((x) => x[0] === v); return `${broj(n)} ${mn(n, r[2], r[3], r[4])}` }
export const mjere = (x) => [
  x.m && `${broj(x.m)}\u00a0m²`,
  x.s && `${x.s} ${mn(x.s, 'spavaća', 'spavaće', 'spavaćih')}`,
].filter(Boolean).join(', ')
export const poKvadratu = (x) => (x.c && x.m && x.a === 'prodaja' && x.v !== 'zemljiste' ? `${km(x.c / x.m)}/m²` : '')

// Filter. c = najviša cijena, null znači bez granice.
export const GRANICE = { prodaja: { min: 20000, max: 500000, korak: 5000 }, najam: { min: 100, max: 3000, korak: 50 } }
export { POCETNI_FILTER, filtriraj } from './filter.js'

// Šta se dobije za budžet: oglasi do 15% ispod te cijene, tipična (srednja) kvadratura i jedan pravi oglas.
export function budzet(k, v, b) {
  const l = k.filter((x) => x.v === v && x.a === 'prodaja' && x.c && x.c >= b * 0.85 && x.c <= b)
  const sm = l.filter((x) => x.m), ms = sm.map((x) => x.m).sort((a, c) => a - c)
  if (!ms.length) return null
  const m = ms[ms.length >> 1]
  return { n: l.length, m, x: sm.reduce((a, c) => (Math.abs(c.m - m) < Math.abs(a.m - m) ? c : a)) }
}
