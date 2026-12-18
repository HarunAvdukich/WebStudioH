// Katalog NP Originali Nino: public/demo-nino1805/podaci (pravi ga pripremi.mjs iz PIK-a).
// Sav pristup podacima je u ovom fajlu: lista je katalog.json, a jedan artikal artikli/<id>.json.
// Za pravi shop ove dvije funkcije zamijene pozivi WooCommerce REST-a (wp-json/wc/store/v1/products).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-nino1805/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

export function slika(put, vel) {
  if (!put) return ''
  if (put.startsWith('~')) return CDN + (vel === 'sm' ? put.slice(1).replace('/lg/', '/sm/') : put.slice(1))
  return BAZA + put
}

export const ODJECA = ['S', 'M', 'L', 'XL', '2XL', '3XL']
export const OBUCA = ['37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48']
export const POL = { muskarci: 'Za muškarce', zene: 'Za žene' }

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

let obecanje = null
let katalog = null
export function ucitajKatalog() {
  obecanje ||= fetch(BAZA + 'podaci/katalog.json').then((r) => r.json()).then((k) => {
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    k.poId = new Map(k.artikli.map((a) => [a.id, a]))
    k.odjel = Object.fromEntries(k.odjeli.map((o) => [o.s, o]))
    k.brend = Object.fromEntries(k.brendovi.map((b) => [b.s, b]))
    k.sBrenda = new Map(k.brendovi.map((b) => [b.n, b.s]))
    for (const a of k.artikli) {
      a.m = k.odjel[a.o].m
      a.bs = k.sBrenda.get(a.b) || ''
      a.pun = [a.b, a.n].filter(Boolean).join(' ')
      a._t = normal(`${a.pun} ${a.d || ''} ${k.odjel[a.o].n} ${a.bo || ''} ${a.p === 'zene' ? 'zenske zenska za zene' : a.p === 'muskarci' ? 'muske muska za muskarce' : ''} ${a.v.join(' ')}`)
    }
    katalog = k
    return k
  })
  return obecanje
}

export function useKatalog() {
  const [k, setK] = useState(katalog)
  useEffect(() => { if (!k) ucitajKatalog().then(setK) }, [k])
  return k
}

const kes = new Map()
export function useDetalj(id) {
  const [d, setD] = useState(kes.get(id) || null)
  useEffect(() => {
    if (!id) return
    let ziv = true
    if (kes.has(id)) { setD(kes.get(id)); return }
    setD(null)
    fetch(BAZA + `podaci/artikli/${id}.json`).then((r) => r.json()).then((j) => { kes.set(id, j); if (ziv) setD(j) }).catch(() => ziv && setD({ id, sl: [] }))
    return () => { ziv = false }
  }, [id])
  return d
}

// Da li komad ima kupčev broj: true, false, ili null kad broja nema (torbica) ili ga kupac nije izabrao.
export function uBroju(a, mj) {
  if (!a.m || !a.v.length) return null
  const moj = a.m === 'obuca' ? mj.b : mj.o
  if (!moj) return null
  return a.v.includes(moj)
}

export function trazi(lista, upit) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return []
  return lista.filter((a) => r.every((w) => (w.length < 3 ? (' ' + a._t + ' ').includes(' ' + w + ' ') : a._t.includes(w))))
}

const RED = ['XS', ...ODJECA]
export function poredaj(v) {
  const t = (x) => (RED.includes(x) ? RED.indexOf(x) : 10 + parseFloat(x.replace(',5', '.5').replace(' 1/3', '.33')))
  return [...v].sort((a, b) => t(a) - t(b))
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
export const km = (c) => (c == null ? '' : f0.format(c) + ' KM')
export const brojka = (n) => f0.format(n)
export const komada = (n) => {
  const d = n % 10, s = n % 100
  return `${f0.format(n)} ${d === 1 && s !== 11 ? 'komad' : d >= 2 && d <= 4 && (s < 12 || s > 14) ? 'komada' : 'komada'}`
}
export const sortiraj = (lista, s) => (s === 'jeftinije' ? [...lista].sort((x, y) => x.c - y.c) : s === 'skuplje' ? [...lista].sort((x, y) => y.c - x.c) : lista)
