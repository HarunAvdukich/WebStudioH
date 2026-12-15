// Katalog MOTO SHOP MS: public/demo-motoshop/podaci (pravi ga pripremi.mjs iz PIK-a).
// Sav pristup podacima je u ovom fajlu: lista je katalog.json, a jedan artikal je artikli/<id>.json.
// Za pravi shop dovoljno je zamijeniti ove dvije funkcije pozivima WooCommerce REST-a
// (wp-json/wc/store/v1/products), ostatak aplikacije se ne mijenja.
import { useEffect, useState } from 'react'

export const BAZA = '/demo-motoshop/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

// "~81953438/sm/img.jpg" -> CDN; velika: /sm/ u /lg/
export function slika(put, velika) {
  if (!put) return ''
  let u = put.startsWith('~') ? CDN + put.slice(1) : put.startsWith('http') ? put : BAZA + put
  if (velika) u = u.replace('/sm/', '/lg/')
  return u
}

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9.]+/g, ' ').trim()
}

let obecanje = null
let katalog = null
export function ucitajKatalog() {
  obecanje ||= fetch(BAZA + 'podaci/katalog.json').then((r) => r.json()).then((k) => {
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    k.poId = new Map(k.artikli.map((a) => [a.id, a]))
    k.marke = new Map(k.vozila.map((v) => [v.s, v]))
    k.modeli = new Map(k.vozila.flatMap((v) => v.m.map((m) => [m.s, { ...m, marka: v }])))
    for (const a of k.artikli) {
      const v = k.vrste[a.vr]
      const vozila = (a.vm || []).map((s) => k.marke.get(s)?.n).join(' ')
      const modeli = (a.mo || []).map((s) => k.modeli.get(s)?.n).join(' ')
      a._t = normal(`${a.n} ${v.n} ${v.j} ${a.br || ''} ${vozila} ${modeli}`)
      a._c = a._t.replace(/ /g, '')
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

const keš = new Map()
export function useDetalj(id) {
  const [d, setD] = useState(keš.get(id) || null)
  useEffect(() => {
    if (!id) return
    let ziv = true
    if (keš.has(id)) { setD(keš.get(id)); return }
    setD(null)
    fetch(BAZA + `podaci/artikli/${id}.json`).then((r) => r.json()).then((j) => { keš.set(id, j); if (ziv) setD(j) }).catch(() => ziv && setD({ id, sl: [] }))
    return () => { ziv = false }
  }, [id])
  return d
}

// Svaka riječ upita mora biti u artiklu ("liberty remen" nalazi "Remen skuter Piaggio Liberty")
export function trazi(lista, upit) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return lista
  return lista.filter((a) => r.every((w) => a._t.includes(w) || (w.length >= 4 && a._c.includes(w))))
}

// Da li dio odgovara izabranom vozilu: 'da' (marka i model), 'marka' (marka, model nije naveden), 'ne', ili null bez izbora.
export function odgovara(a, g) {
  if (!g?.vm) return null
  if (!a.vm?.includes(g.vm)) return a.vm ? 'ne' : 'opste'
  if (!g.mo) return 'da'
  if (a.mo?.includes(g.mo)) return 'da'
  const modeliMarke = (a.mo || []).filter((m) => m.startsWith(g.vm + '-'))
  return modeliMarke.length ? 'ne' : 'marka'
}

export const SORT = {
  novo: ['Najnovije', null],
  'cijena-up': ['Cijena, rastuće', (a, b) => (a.c || 1e9) - (b.c || 1e9)],
  'cijena-down': ['Cijena, opadajuće', (a, b) => b.c - a.c],
  naziv: ['Naziv A do Z', (a, b) => a.n.localeCompare(b.n, 'bs')],
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
const f2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const km = (c) => (!c ? 'Na upit' : (Math.round(c) === c ? f0.format(c) : f2.format(c)) + ' KM')
export const tisuce = (n) => f0.format(n)
export const mnozina = (n, jedan, dva, pet) => {
  const d = n % 10, s = n % 100
  return `${tisuce(n)} ${d === 1 && s !== 11 ? jedan : d >= 2 && d <= 4 && (s < 12 || s > 14) ? dva : pet}`
}
export const artikala = (n) => mnozina(n, 'dio', 'dijela', 'dijelova')
export const slugBr = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-')
