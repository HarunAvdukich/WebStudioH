// Katalog AUTODOM: public/demo-autodom/podaci (pravi ga pripremi.mjs iz OLX-a).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-autodom/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

export function slika(put) {
  if (!put) return ''
  if (put.startsWith('~')) return CDN + put.slice(1)
  if (put.startsWith('http')) return put
  return BAZA + put
}

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9.]+/g, ' ').trim()
}

let obecanje = null
let katalog = null
export function ucitajKatalog() {
  obecanje ||= fetch(BAZA + 'podaci/katalog.json').then((r) => r.json()).then((k) => {
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    for (const a of k.artikli) {
      const v = k.vrste[a.vr]
      a._t = normal(`${a.n} ${a.ot} ${v.n} ${v.j} ${(a.m || []).map((m) => k.marke[m]).join(' ')} ${(a.mo || []).map((m) => m.split(':')[1]).join(' ')} ${a.br || ''} ${a.gu?.dim || ''}`)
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

const opisi = {}
export function useOpis(a, odjel) {
  const [o, setO] = useState(null)
  useEffect(() => {
    if (!a) return
    let ziv = true
    setO(null)
    opisi[odjel] ||= fetch(BAZA + `podaci/opis-${odjel}.json`).then((r) => r.json())
    opisi[odjel].then((j) => { if (ziv) setO(j[a.id] || null) })
    return () => { ziv = false }
  }, [a?.id])
  return o
}

// ---------- vozilo ----------
export const imaModel = (a, marka, model) => (a.mo || []).some((x) => {
  const [m, ime] = x.split(':')
  // "Golf" na artiklu bez generacije odgovara svakom Golfu; godište ga dalje sužava.
  return m === marka && (ime === model || (model.startsWith('Golf ') && ime === 'Golf') || (model === 'Golf' && ime.startsWith('Golf')))
})
export const uGodini = (a, god) => !a.g || (god >= a.g[0] && (a.g[1] == null || god <= a.g[1]))
export function odgovara(a, v) {
  if (!v?.marka) return true
  if (!a.m?.includes(v.marka)) return false
  if (v.model && !imaModel(a, v.marka, v.model)) return false
  if (v.god && !uGodini(a, +v.god)) return false
  return true
}
export const godiste = (g) => (!g ? '' : g[1] == null ? `od ${g[0]}.` : g[0] === g[1] ? `${g[0]}.` : `${g[0]}. do ${g[1]}.`)

// Marke i modeli koji stvarno imaju dijelove, po broju artikala
export function popisVozila(k, marka, model) {
  const marke = {}, modeli = {}
  let od = 9999, dok = 0
  for (const a of k.artikli) {
    for (const m of a.m || []) marke[m] = (marke[m] || 0) + 1
    for (const x of a.mo || []) {
      const [m, ime] = x.split(':')
      if (m === marka) modeli[ime] = (modeli[ime] || 0) + 1
    }
    if (a.g && marka && a.m?.includes(marka) && (!model || imaModel(a, marka, model))) {
      od = Math.min(od, a.g[0]); dok = Math.max(dok, a.g[1] ?? 2026)
    }
  }
  const godine = []
  for (let g = Math.min(dok, 2026); g >= od; g--) godine.push(g)
  return {
    marke: Object.keys(marke).sort((x, y) => marke[y] - marke[x]),
    modeli: Object.keys(modeli).sort((x, y) => x.localeCompare(y, 'bs', { numeric: true })),
    godine,
  }
}

// Svaka riječ upita mora biti u artiklu
export function trazi(lista, upit) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return lista
  return lista.filter((a) => r.every((w) => a._t.includes(w)))
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
const f2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const km = (c) => (!c ? 'Na upit' : (Math.round(c) === c ? f0.format(c) : f2.format(c)) + ' KM')
export const tisuce = (n) => f0.format(n)

export const mnozina = (n, jedan, dva, pet) => {
  const d = n % 10, s = n % 100
  return `${tisuce(n)} ${d === 1 && s !== 11 ? jedan : d >= 2 && d <= 4 && (s < 12 || s > 14) ? dva : pet}`
}
export const dijelova = (n) => mnozina(n, 'dio', 'dijela', 'dijelova')
