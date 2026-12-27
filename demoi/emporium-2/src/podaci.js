// Sav pristup podacima je ovdje. Ista ponuda kao u prvoj skici (demoi/emporium). Skica čita katalog (lista, lagan) i stranicu svake nekretnine
// (opis, detalji, karakteristike, sve slike) iz JSON-a koji pravi pripremi.py iz njihovog WordPressa.
// Ako nekretnina nema svoje slike u JSON-u, galerija se čita uživo iz WordPress REST API-ja.
// Za pravi sajt se mijenja samo ovaj fajl.
import poc from './pocetni.json'
import { km, VRSTE } from '../../emporium/src/rijeci.js'
import { OSNOVA, ZAJEDNO } from './put.js'

export { OSNOVA, ZAJEDNO }
const WP = 'https://emporium-nekretnine.com'
export { poc }

let katalog, gotov = null
export const ucitajKatalog = () => (katalog ||= fetch(`${ZAJEDNO}/podaci/katalog.json`).then((r) => {
  if (!r.ok) throw new Error('katalog')
  return r.json()
}).then((l) => (gotov = l)).catch((e) => { katalog = null; throw e }))
// Katalog ako je već stigao, da stranica koja se otvori iz liste odmah ima šta pokazati.
export const katalogOdmah = () => gotov

const stranice = new Map(), gotove = new Map()
export const ucitajNekretninu = (id) => {
  if (!stranice.has(id)) stranice.set(id, fetch(`${ZAJEDNO}/podaci/nekretnine/${id}.json`).then((r) => { if (!r.ok) throw new Error('nekretnina'); return r.json() }).then((d) => { gotove.set(id, d); return d }).catch((e) => { stranice.delete(id); throw e }))
  return stranice.get(id)
}
// Ako su već stigli (miš je bio na kartici), stranica se nacrta cijela iz prve.
export const nekretninaOdmah = (id) => gotove.get(id) || null
// Slike sa njihovog sajta: puna veličina i sličica (143 px) kad postoji.
export const upl = (p) => `${WP}/wp-content/uploads/${p}`

export async function ucitajGaleriju(id, signal) {
  const r = await fetch(`${WP}/wp-json/wp/v2/media?parent=${id}&per_page=40&order=asc&orderby=id&_fields=id,source_url`, { signal })
  if (!r.ok) throw new Error('galerija')
  return (await r.json()).map((x) => x.source_url).filter((u) => /\.(jpe?g|png|webp)$/i.test(u))
}

export const slika = (x) => `${ZAJEDNO}/slike/${x.id}.webp`
// Fotografija ekskluzivne: smanjena uz sajt ("37027-0") ili, za tek označenu, ravno iz njihovog WordPressa.
export const fotoEks = (f) => (f.includes('/') ? upl(f) : `${ZAJEDNO}/ekskluzivno/${f}.webp`)
// Izlog i velika kartica u Izdvojeno i Najnovije imaju svoje slike od 1200 px; za ostale se velika slika čita sa njihovog sajta.
const VELIKE = new Set([...poc.izlog, poc.izdvojeno[0], poc.najnovije[0]].map((x) => x.id))
export const velika = (x) => (VELIKE.has(x.id) ? `${OSNOVA}/velike/${x.id}.webp` : x.i ? upl(x.i) : slika(x))
export const srcset = (x) => `${slika(x)} 640w, ${velika(x)} 1200w`
// Izlog ide preko cijelog ekrana, pa ima i uvećanu, izoštrenu verziju.
export const srcsetIzlog = (x) => `${srcset(x)}, ${OSNOVA}/velike/${x.id}-1920.webp 1920w`
export const naSajtu = (x) => `${WP}/nekretnine/${x.l}/`

export { broj, km, mn, rijec, kolicina, kupatila, sobe, kratko, mjere, VRSTE } from '../../emporium/src/rijeci.js'
export { POCETNI_FILTER, BEZ_SOBA, KVADRATI, filtriraj, moguce, zaPonudu, izaberi, cistId, GRANICE, korak, zaTajNovac, izUrla, uUrl } from '../../emporium/src/filter.js'
// Najam je mjesečno, a apartman iz kategorije "Stan na dan" po danu.
export const rok = (x) => (!x.c || x.a !== 'najam' ? '' : x.dan ? 'po danu' : 'mjesečno')
export const cijena = (x) => (x.c ? [km(x.c), rok(x)].filter(Boolean).join(' ') : x.p || 'Cijena na upit')
// Koliko je u ponudi, iz pripremi.py, prije nego stigne katalog.
export const uPonudi = (a, v) => (v === 'sve' ? Object.keys(VRSTE).reduce((z, q) => z + (poc.broj[`${a}-${q}`] || 0), 0) : poc.broj[`${a}-${v}`] || 0)
// Zemljište je jeftino po kvadratu, pa ispod 10 KM ide jedna decimala (4,5 KM/m²).
export const poKvadratu = (x) => {
  if (!x.c || !x.m || x.a !== 'prodaja') return ''
  const p = x.c / x.m
  return p < 10 ? `${p.toFixed(1).replace('.', ',')}\u00a0KM/m²` : `${km(p)}/m²`
}
