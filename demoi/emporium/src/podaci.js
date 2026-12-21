// Sav pristup podacima je ovdje. Skica čita katalog (lista, lagan) i stranicu svake nekretnine
// (opis, detalji, karakteristike, sve slike) iz JSON-a koji pravi pripremi.py iz njihovog WordPressa.
// Ako nekretnina nema svoje slike u JSON-u, galerija se čita uživo iz WordPress REST API-ja.
// Za pravi sajt se mijenja samo ovaj fajl.
import poc from './pocetni.json'
import { km } from './rijeci.js'
import { OSNOVA } from './put.js'

export { OSNOVA }
const WP = 'https://emporium-nekretnine.com'
export { poc }

let katalog, gotov = null
export const ucitajKatalog = () => (katalog ||= fetch(`${OSNOVA}/podaci/katalog.json`).then((r) => {
  if (!r.ok) throw new Error('katalog')
  return r.json()
}).then((l) => (gotov = l)).catch((e) => { katalog = null; throw e }))
// Katalog ako je već stigao, da stranica koja se otvori iz liste odmah ima šta pokazati.
export const katalogOdmah = () => gotov

const stranice = new Map()
export const ucitajNekretninu = (id) => {
  if (!stranice.has(id)) stranice.set(id, fetch(`${OSNOVA}/podaci/nekretnine/${id}.json`).then((r) => { if (!r.ok) throw new Error('nekretnina'); return r.json() }).catch((e) => { stranice.delete(id); throw e }))
  return stranice.get(id)
}
// Slike sa njihovog sajta: puna veličina i sličica (143 px) kad postoji.
export const upl = (p) => `${WP}/wp-content/uploads/${p}`

export async function ucitajGaleriju(id, signal) {
  const r = await fetch(`${WP}/wp-json/wp/v2/media?parent=${id}&per_page=40&order=asc&orderby=id&_fields=id,source_url`, { signal })
  if (!r.ok) throw new Error('galerija')
  return (await r.json()).map((x) => x.source_url).filter((u) => /\.(jpe?g|png|webp)$/i.test(u))
}

const VELIKE = new Set(Object.values(poc.stepenice).flat().map((x) => x.id))
export const slika = (x) => `${OSNOVA}/slike/${x.id}.webp`
export const velika = (x) => (VELIKE.has(x.id) ? `${OSNOVA}/velike/${x.id}.webp` : x.i ? `${WP}/wp-content/uploads/${x.i}` : slika(x))
export const srcset = (x) => `${slika(x)} 640w, ${velika(x)} 1200w`
export const naSajtu = (x) => `${WP}/nekretnine/${x.l}/`

export { broj, km, mn, rijec, kolicina, kupatila, sobe, kratko, mjere, VRSTE } from './rijeci.js'
export { POCETNI_FILTER, filtriraj, GRANICE, korak, zaokruzi, zaTajNovac, izUrla, uUrl } from './filter.js'
export const cijena = (x) => (x.c ? km(x.c) + (x.a === 'najam' ? ' mjesečno' : '') : x.p || 'Cijena na upit')
// Zemljište je jeftino po kvadratu, pa ispod 10 KM ide jedna decimala (4,5 KM/m²).
export const poKvadratu = (x) => {
  if (!x.c || !x.m || x.a !== 'prodaja') return ''
  const p = x.c / x.m
  return p < 10 ? `${p.toFixed(1).replace('.', ',')}\u00a0KM/m²` : `${km(p)}/m²`
}
