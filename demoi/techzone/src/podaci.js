// Izvor podataka za shop. Front ne zna odakle artikli dolaze: svi izvori vraćaju isti oblik kataloga.
//   1) "statično": public/demo-techzone/podaci/katalog.json (skica, 962 artikla sa PIK-a)
//   2) "woocommerce": WooCommerce Store API (/wp-json/wc/store/v1/products), za headless WordPress.
//      Adresa WordPressa se zadaje u VITE_WP_URL ili sa ?wp=https://... u adresi (za probu).
import { useEffect, useState } from 'react'

export const BAZA = '/demo-techzone/'
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

export const slika = (put) => (!put ? '' : put.startsWith('http') ? put : CDN + put)

export function normal(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9.+]+/g, ' ').trim()
}
export const slug = (t) => normal(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

// ---------- WooCommerce Store API -> naš oblik ----------
// Store API vraća cijenu kao tekst u najmanjoj jedinici ("7100" = 71,00 KM, currency_minor_unit = 2).
export function izWooCommerce(lista) {
  const odjeli = new Map(), vrste = {}, brendovi = {}
  const artikli = lista.map((p) => {
    const kat = p.categories || []
    const odjel = kat.find((k) => !k.parent) || kat[0] || { id: 0, name: 'Ostalo', slug: 'ostalo' }
    const vrsta = kat.find((k) => k.parent) || odjel
    odjeli.set(odjel.slug, { s: odjel.slug, n: odjel.name, o: '', br: (odjeli.get(odjel.slug)?.br || 0) + 1 })
    vrste[vrsta.id] = { n: vrsta.name, o: odjel.slug, br: (vrste[vrsta.id]?.br || 0) + 1 }
    const brend = (p.brands?.[0]?.name) || p.attributes?.find((a) => /brend|brand/i.test(a.name))?.terms?.[0]?.name || 'Ostalo'
    brendovi[brend] = (brendovi[brend] || 0) + 1
    const minor = p.prices?.currency_minor_unit ?? 2
    return {
      id: p.id,
      s: p.slug,
      n: p.name,
      b: brend,
      o: odjel.slug,
      v: vrsta.id,
      c: Math.round(Number(p.prices?.price || 0) / 10 ** minor),
      sl: (p.images || []).map((i) => i.src),
      k: (p.attributes || []).filter((a) => a.terms?.length).map((a) => [a.name, a.terms.map((t) => t.name).join(', ')]),
      sku: p.sku || '',
      p: 0,
      d: 0,
    }
  })
  return {
    meta: { izvor: 'WooCommerce Store API', datum: new Date().toISOString().slice(0, 10), ukupnoPik: 0, uzorak: artikli.length },
    odjeli: [...odjeli.values()],
    vrste,
    brendovi: Object.entries(brendovi).sort((a, b) => b[1] - a[1]).map(([n, br]) => ({ n, br })),
    artikli,
  }
}

async function izWordPressa(baza) {
  const lista = []
  for (let str = 1; ; str++) {
    const r = await fetch(`${baza}/wp-json/wc/store/v1/products?per_page=100&page=${str}`)
    if (!r.ok) throw new Error('WooCommerce: ' + r.status)
    lista.push(...(await r.json()))
    if (str >= Number(r.headers.get('X-WP-TotalPages') || 1)) break
  }
  return izWooCommerce(lista)
}

export const WP = (typeof location !== 'undefined' && new URLSearchParams(location.search).get('wp')) || import.meta.env.VITE_WP_URL || ''
export const izvorPodataka = () => (WP ? 'woocommerce' : 'staticno')

// ---------- katalog ----------
let obecanje = null
let katalog = null
export function ucitajKatalog() {
  obecanje ||= (WP ? izWordPressa(WP) : fetch(BAZA + 'podaci/katalog.json').then((r) => r.json())).then((k) => {
    k.poSlugu = new Map(k.artikli.map((a) => [a.s, a]))
    k.poId = new Map(k.artikli.map((a) => [a.id, a]))
    k.odjel = Object.fromEntries(k.odjeli.map((o) => [o.s, o]))
    for (const a of k.artikli) {
      a._t = normal(`${a.b} ${a.n} ${a.sku} ${k.vrste[a.v]?.n || ''} ${k.odjel[a.o]?.n || ''}`)
      a.sl0 = slika(a.sl[0])
    }
    for (const o of k.odjeli) {
      const u = k.artikli.filter((a) => a.o === o.s)
      o.od = Math.min(...u.map((a) => a.c))
      o.slike = [...u].sort((x, y) => y.p - x.p || y.c - x.c).slice(0, 4).map((a) => a.sl0)
    }
    k.max = Math.max(...k.artikli.map((a) => a.c))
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

// Svaka riječ upita mora biti u artiklu; tačan početak naziva ili brenda ide naprijed.
export function trazi(lista, upit) {
  const r = normal(upit).split(' ').filter(Boolean)
  if (!r.length) return lista
  const nadjeno = lista.filter((a) => r.every((w) => a._t.includes(w)))
  const prva = r[0]
  return nadjeno.sort((x, y) => Number(normal(y.b).startsWith(prva)) - Number(normal(x.b).startsWith(prva)))
}

// ---------- formatiranje ----------
const f0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 })
export const km = (c) => (c ? f0.format(Math.round(c)) + ' KM' : 'Na upit')
export const tisuce = (n) => f0.format(n)
export const mnozina = (n, jedan, dva, pet) => {
  const d = n % 10, s = n % 100
  return `${tisuce(n)} ${d === 1 && s !== 11 ? jedan : d >= 2 && d <= 4 && (s < 12 || s > 14) ? dva : pet}`
}
export const artikala = (n) => mnozina(n, 'artikal', 'artikla', 'artikala')

// Viber/telefon poruka za upit o dostupnosti (kako TechZone i traži u svojim oglasima)
export const viber = (a) => `viber://chat?number=${encodeURIComponent('+38765727149')}`
