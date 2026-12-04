// Katalog DeLLshopa: public/demo-dellshop/podaci (pravi ga pripremi.mjs iz OLX-a).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-dellshop/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

export function slika(put) {
  if (!put) return ''
  if (put.startsWith('~')) return CDN + put.slice(1)
  if (put.startsWith('http')) return put
  return BAZA + put
}

let katalogObecanje = null
let katalog = null
export function ucitajKatalog() {
  katalogObecanje ||= fetch(BAZA + 'podaci/katalog.json').then((r) => r.json()).then((k) => {
    k.poId = new Map(k.artikli.map((a) => [a.id, a]))
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    k.varijante = new Map()
    for (const a of k.artikli) if (a.v) { if (!k.varijante.has(a.v)) k.varijante.set(a.v, []); k.varijante.get(a.v).push(a) }
    k.imePod = {}
    for (const g of k.kategorije) for (const p of g.pod) k.imePod[p.id] = p.n
    k.grupa = Object.fromEntries(k.kategorije.map((g) => [g.s, g]))
    for (const a of k.artikli) a._t = normal(`${a.nv || a.n} ${a.b} ${a.p || ''} ${k.imePod[a.k] || ''} ${a.tb || ''}`)
    katalog = k
    return k
  })
  return katalogObecanje
}

export function useKatalog() {
  const [k, setK] = useState(katalog)
  useEffect(() => { if (!k) ucitajKatalog().then(setK) }, [k])
  return k
}

const opisi = {}
export function useOpis(a) {
  const [o, setO] = useState(() => (a && opisi[a.g]?.[a.id]) || null)
  useEffect(() => {
    if (!a) return
    if (opisi[a.g]) { setO(opisi[a.g][a.id] || null); return }
    let ziv = true
    fetch(BAZA + `podaci/opis-${a.g}.json`).then((r) => r.json()).then((j) => { opisi[a.g] = j; if (ziv) setO(j[a.id] || null) })
    return () => { ziv = false }
  }, [a?.id])
  return o
}

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim()
}

// Svaka riječ upita mora biti u nazivu, brendu, opisu ili kategoriji.
export function trazi(k, upit, granica = 200) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return []
  const sl = r.map((w) => w.replace(/^0+(?=\d)/, ''))
  const out = []
  for (const a of k.artikli) {
    if (!sl.every((w) => a._t.includes(w) || a._t.replace(/ /g, '').includes(w))) continue
    const n = normal(a.nv || a.n)
    let bod = 0
    if (n.startsWith(sl[0])) bod += 3
    if (normal(a.b) === sl[0]) bod += 2
    if (sl.every((w) => n.includes(w))) bod += 4
    if (a.img?.startsWith('slike/')) bod += 1
    out.push([bod, a])
  }
  return out.sort((x, y) => y[0] - x[0]).slice(0, granica).map((x) => x[1])
}

// Jedan artikal po grupi varijanti (za mreže proizvoda).
export function jedanPoVarijanti(lista) {
  const vidjene = new Set()
  return lista.filter((a) => { if (!a.v) return true; if (vidjene.has(a.v)) return false; vidjene.add(a.v); return true })
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
const f2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const km = (c) => (c == null ? '' : (Math.round(c) === c ? f0.format(c) : f2.format(c)) + ' KM')

export const naziv = (a) => a.nv || a.n
export const boje = (k, a) => (a.v ? k.varijante.get(a.v) : null)
