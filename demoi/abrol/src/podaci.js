// Katalog ABROL: public/demo-abrol/podaci (pravi ga pripremi.mjs iz PIK-a).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-abrol/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

// Dio bez slike na PIK-u dobije isti crtež, da kartica ne ostane prazna.
const NEMA = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'><rect width='200' height='150' fill='#fff'/><g fill='none' stroke='#9aa0a8' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'><circle cx='100' cy='62' r='26'/><circle cx='100' cy='62' r='9'/><path d='M100 28v8M100 88v8M66 62h8M126 62h8M76 38l6 6M118 80l6 6M124 38l-6 6M82 80l-6 6'/></g><text x='100' y='128' font-family='sans-serif' font-size='13' fill='#6b7078' text-anchor='middle'>Slika na upit</text></svg>")
export function slika(put) {
  if (!put) return NEMA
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
    k.imePod = {}
    for (const g of k.kategorije) for (const p of g.pod) k.imePod[p.id] = p.n
    k.grupa = Object.fromEntries(k.kategorije.map((g) => [g.s, g]))
    k.marka = Object.fromEntries(k.marke.map((m) => [m.s, m]))
    for (const a of k.artikli) {
      a._t = normal(`${a.n} ${a.b || ''} ${a.br || ''} ${a.ot} ${k.imePod[a.k] || ''} ${(a.v || []).map((v) => { const [m, mo] = v.split(':'); return (k.marka[m]?.n || m) + ' ' + (mo || '') }).join(' ')}`)
      a._tk = a._t.replace(/ /g, '')
    }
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

// Svaka riječ upita mora biti u nazivu, vozilu, kataloškom broju ili kategoriji.
// Kataloški broj se traži i bez razmaka i crtica (04465-52140 = 0446552140).
export function trazi(k, upit, granica = 200) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return []
  const out = []
  const spojeno = r.join('')
  for (const a of k.artikli) {
    const sve = r.every((w) => a._t.includes(w))
    const broj = spojeno.length >= 4 && /\d/.test(spojeno) && a._tk.includes(spojeno)
    if (!sve && !broj) continue
    const n = normal(a.n)
    let bod = broj ? 6 : 0
    if (n.startsWith(r[0])) bod += 3
    if (r.every((w) => n.includes(w))) bod += 4
    const rijeci = n.split(' ')
    bod += r.filter((w) => rijeci.includes(w)).length * 3
    if (a.img?.startsWith('slike/')) bod += 1
    out.push([bod, a])
  }
  return out.sort((x, y) => y[0] - x[0]).slice(0, granica).map((x) => x[1])
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
const f2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const km = (c) => (c == null ? '' : (Math.round(c) === c ? f0.format(c) : f2.format(c)) + ' KM')
export const cijena = (a) => (a.up ? 'Na upit' : km(a.c))

// Vozila artikla, složena po marki: [[ime marke, [modeli]]]
export function vozilaPoMarki(k, a) {
  const m = new Map()
  for (const v of a.v || []) {
    const [s, mo] = v.split(':')
    if (!m.has(s)) m.set(s, [])
    if (mo) m.get(s).push(mo)
  }
  return [...m].map(([s, l]) => [k.marka[s]?.n || s, l, s])
}
export function vozilaKratko(k, a, max = 3, voz = null) {
  if (a.sv) return 'Za sva vozila'
  const l = vozilaPoMarki(k, a)
  if (voz?.m) l.sort((x, y) => (y[2] === voz.m) - (x[2] === voz.m))
  if (!l.length) return ''
  const dijelovi = l.map(([n, mo]) => (mo.length ? `${n} ${mo.join(', ')}` : n))
  return dijelovi.slice(0, max).join(' · ') + (dijelovi.length > max ? ` +${dijelovi.length - max}` : '')
}

// Da li artikal odgovara izabranom vozilu: 'da' | 'sva' | 'marka' (ista marka, model nije naveden) | 'ne' | null (nije izabrano)
export function odgovara(a, voz) {
  if (!voz?.m) return null
  if (a.sv) return 'sva'
  const v = a.v || []
  if (voz.mo && v.includes(voz.m + ':' + voz.mo)) return 'da'
  if (!voz.mo && v.some((x) => x.split(':')[0] === voz.m)) return 'da'
  if (v.includes(voz.m)) return 'marka'
  return 'ne'
}
export const imeVozila = (k, voz) => (voz?.m ? `${k?.marka[voz.m]?.n || ''}${voz.mo ? ' ' + voz.mo : ''}` : '')

export const broj = (n, jedan, dva, pet) => {
  const d = n % 10, s = n % 100
  return `${n} ${d === 1 && s !== 11 ? jedan : d >= 2 && d <= 4 && (s < 12 || s > 14) ? dva : pet}`
}
