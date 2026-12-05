// Katalog Auto Bečarević: public/demo-autobecarevic/podaci (pravi ga pripremi.mjs iz OLX-a).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-autobecarevic/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

export function slika(put) {
  if (!put) return ''
  if (put.startsWith('~')) return CDN + put.slice(1)
  if (put.startsWith('http')) return put
  return BAZA + put
}

export const SEZONE = {
  zimske: { n: 'Zimske', jed: 'Zimska', boja: 'zima' },
  ljetne: { n: 'Ljetne', jed: 'Ljetna', boja: 'ljeto' },
  cjelogodisnje: { n: 'Cjelogodišnje', jed: 'Cjelogodišnja', boja: 'cijela' },
}

// Kratka oznaka artikla za korpu i naslove (215/65 R17, 19" 5×112, 60 Ah)
export function oznaka(a) {
  if (a.g) return `${a.g.sir}/${a.g.vis} R${a.g.pr}${a.g.c ? 'C' : ''}`
  if (a.f) return `${a.f.inc}" ${a.f.ras}`
  if (a.a) return `${a.a.ah} Ah`
  return ''
}
export const punoIme = (a) => (a.g ? `${a.n} ${oznaka(a)}` : a.a ? `${a.n} ${oznaka(a)}` : a.n)

let obecanje = null
let katalog = null
export function ucitajKatalog() {
  obecanje ||= fetch(BAZA + 'podaci/katalog.json').then((r) => r.json()).then((k) => {
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    k.odjel = Object.fromEntries(k.odjeli.map((o) => [o.s, o]))
    for (const a of k.artikli) {
      // Količina 1 je na OLX-u podrazumijevana, pa je ne prikazujemo kao stvarno stanje.
      if (a.q != null && a.q <= 1) a.q = null
      a.d = oznaka(a)
      const dod = a.g ? `${a.g.sir} ${a.g.vis} ${a.g.pr} r${a.g.pr} ${a.g.sir}${a.g.vis}${a.g.pr} ${a.g.sir}${a.g.vis}r${a.g.pr} ${SEZONE[a.g.sez].n} ${a.g.br}`
        : a.f ? `felge felga ${a.f.inc} ${a.f.ras} ${(a.f.v || []).map((m) => k.marke[m]).join(' ')} ${a.f.za}`
          : a.a ? `akumulator ${a.a.ah}ah ${a.a.ah} ah ${a.a.br} ${a.a.tip}` : ''
      a._t = normal(`${a.n} ${a.ot} ${dod}`)
      a._tk = a._t.replace(/ /g, '')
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
export function useOpis(a) {
  const [o, setO] = useState(() => (a && opisi[a.o]?.[a.id]) || null)
  useEffect(() => {
    if (!a) return
    if (opisi[a.o]) { setO(opisi[a.o][a.id] || null); return }
    let ziv = true
    fetch(BAZA + `podaci/opis-${a.o}.json`).then((r) => r.json()).then((j) => { opisi[a.o] = j; if (ziv) setO(j[a.id] || null) })
    return () => { ziv = false }
  }, [a?.id])
  return o
}

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/×/g, 'x').replace(/[^a-z0-9.]+/g, ' ').replace(/(\D)\.|\.(\D)/g, '$1 $2').trim()
}

// Svaka riječ upita mora biti u artiklu; "2055516" i "205/55 R16" nalaze istu gumu.
export function trazi(k, upit) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return []
  const spojeno = r.join('')
  const out = []
  for (const a of k.artikli) {
    const sve = r.every((w) => a._t.includes(w))
    const broj = spojeno.length >= 5 && /\d/.test(spojeno) && a._tk.includes(spojeno)
    if (!sve && !broj) continue
    let bod = broj ? 4 : 0
    if (normal(a.n).startsWith(r[0])) bod += 2
    out.push([bod, a])
  }
  return out.sort((x, y) => y[0] - x[0]).map((x) => x[1])
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
const f2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const km = (c) => (c == null ? '' : (Math.round(c) === c ? f0.format(c) : f2.format(c)) + ' KM')

export const broj = (n, jedan, dva, pet) => {
  const d = n % 10, s = n % 100
  return `${n} ${d === 1 && s !== 11 ? jedan : d >= 2 && d <= 4 && (s < 12 || s > 14) ? dva : pet}`
}

// Standardne tablice (ETRTO): indeks nosivosti u kg po gumi i indeks brzine u km/h.
const NOS = { 60: 250, 65: 290, 70: 335, 71: 345, 72: 355, 73: 365, 74: 375, 75: 387, 76: 400, 77: 412, 78: 425, 79: 437, 80: 450, 81: 462, 82: 475, 83: 487, 84: 500, 85: 515, 86: 530, 87: 545, 88: 560, 89: 580, 90: 600, 91: 615, 92: 630, 93: 650, 94: 670, 95: 690, 96: 710, 97: 730, 98: 750, 99: 775, 100: 800, 101: 825, 102: 850, 103: 875, 104: 900, 105: 925, 106: 950, 107: 975, 108: 1000, 109: 1030, 110: 1060, 111: 1090, 112: 1120, 113: 1150, 114: 1180, 115: 1215, 116: 1250, 117: 1285, 118: 1320, 119: 1360, 120: 1400, 121: 1450 }
const BRZ = { J: 100, K: 110, L: 120, M: 130, N: 140, P: 150, Q: 160, R: 170, S: 180, T: 190, U: 200, H: 210, V: 240, W: 270, Y: 300, Z: 240 }
export const nosivost = (li) => NOS[String(li).split('/')[0]] || null
export const brzina = (si) => BRZ[si] || null
// Vanjski promjer gume u mm: felga + dva boka
export const promjerGume = (g) => Math.round(g.pr * 25.4 + 2 * g.sir * g.vis / 100)

export const sortiraj = (lista, s) => {
  const l = [...lista]
  if (s === 'jeftinije') l.sort((x, y) => x.c - y.c)
  else if (s === 'skuplje') l.sort((x, y) => y.c - x.c)
  return l
}
