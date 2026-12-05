// Katalog M&A Fashion: public/demo-mafashion/podaci (pravi ga pripremi.mjs iz PIK-a).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-mafashion/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

export function slika(put, vel) {
  if (!put) return ''
  if (put.startsWith('~')) return CDN + (vel === 'sm' ? put.slice(1).replace('/lg/', '/sm/') : put.slice(1))
  return BAZA + put
}

export const POL = { muske: 'Muške', zenske: 'Ženske' }

// Brojevi po polu, sa US i dužinom stopala (Nike i New Balance; UGG ide u cijelim brojevima).
export const TABELA = {
  muske: [['40', '7', '25'], ['40.5', '7.5', '25.5'], ['41', '8', '26'], ['42', '8.5', '26.5'], ['42.5', '9', '27'], ['43', '9.5', '27.5'], ['44', '10', '28'], ['44.5', '10.5', '28.5'], ['45', '11', '29'], ['46', '12', '30']],
  zenske: [['36', '5.5', '22.5'], ['36.5', '6', '23'], ['37.5', '6.5', '23.5'], ['38', '7', '24'], ['38.5', '7.5', '24.5'], ['39', '8', '25'], ['40', '8.5', '25.5'], ['40.5', '9', '26'], ['41', '9.5', '26.5']],
  ugg: [['36', '5', '22.5'], ['37', '6', '23.5'], ['38', '7', '24'], ['39', '8', '25'], ['40', '9', '26'], ['41', '10', '26.5']],
}
export const brojeviZa = (a) => (a.l === 'ugg' ? TABELA.ugg : TABELA[a.p]).map((r) => r[0])

let obecanje = null
let katalog = null
export function ucitajKatalog() {
  obecanje ||= fetch(BAZA + 'podaci/katalog.json').then((r) => r.json()).then((k) => {
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    k.linija = Object.fromEntries(k.linije.map((l) => [l.s, l]))
    for (const a of k.artikli) {
      a.img = a.sl[0]
      a._t = normal(`${a.n} ${a.cw} ${a.bo || ''} ${POL[a.p]} ${a.v} ${a.l === 'tn' ? 'tn plus airmax' : ''}`)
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

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

export function trazi(k, upit) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return []
  return k.artikli.filter((a) => r.every((w) => a._t.includes(w)))
}

const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
export const km = (c) => (c == null ? '' : f0.format(c) + ' KM')

export const broj = (n, jedan, dva, pet) => {
  const d = n % 10, s = n % 100
  return `${n} ${d === 1 && s !== 11 ? jedan : d >= 2 && d <= 4 && (s < 12 || s > 14) ? dva : pet}`
}

export const sortiraj = (lista, s) => {
  const l = [...lista]
  if (s === 'jeftinije') l.sort((x, y) => x.c - y.c)
  else if (s === 'skuplje') l.sort((x, y) => y.c - x.c)
  return l
}
