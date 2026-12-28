// Šta je agencija naučila asistenta i šta su posjetioci pitali. Naučen odgovor se daje od riječi do riječi: model smije samo
// prepoznati da je pitanje isto, a ne i mijenjati odgovor. Sve stoji u Netlify Blobs (nikad u gitu): "znanje" je spisak
// odgovora, a "log/<dan>" pitanja tog dana, bez adrese posjetioca, telefona i emaila. Pitanja se brišu poslije 90 dana.
import { bez } from './pretraga.mjs'

export const CUVA_DANA = 90, NAJVISE_ODGOVORA = 200, NAJVISE_DNEVNO = 500
// Probe na pregledu ne miješaju se sa pitanjima na pravoj adresi.
export const imeStorea = (context) => (context?.deploy?.context === 'production' ? 'emporium-asistent' : 'emporium-asistent-proba')
export const dan = (sad) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Sarajevo' }).format(sad)

const SUVISNE = new Set('je li da a i u na za se su sam ima imate imam imaju mi vi vas vam vasa vase vasu vasi nas ko kako sta sto koja koji koje moze mogu mozete moguce mozemo bi bih od do sa s o po iz ili to ovo taj ta te ovaj ova ovog ove ovu molim zanima me jel dal ako pa ali treba trebam hocu zelim kod kada'.split(' '))
const UPITNE = ['kad', 'gdje', 'koliko', 'zasto']
const korijen = (r) => (/\d/.test(r) ? r : r.length < 4 ? r : r.replace(/(ovima|evima|ama|ima|om|em|oj|og|im|ih|[aeiou])$/, '').slice(0, 6))
const rijeci = (t) => bez(t).replace(/(\d)[.\s](?=\d{3}\b)/g, '$1').match(/[a-z0-9]+/g) || []
export const korijeni = (t) => new Set(rijeci(t).map((r) => (/^kolik/.test(r) ? 'koliko' : r === 'kada' ? 'kad' : /^(pas|ps[aieu]|psom|psima|mack\w*|mac[ae]k|ljubimc\w*|ljubimac)$/.test(r) ? 'ljubimac' : r)).filter((r) => !SUVISNE.has(r)).map((r) => (UPITNE.includes(r) ? r : korijen(r))))

// 1: iste riječi bez obzira na padež i red, 0: ništa zajedničko. Različita upitna riječ (kad, gdje) znači drugo pitanje.
export function slicnost(p, q) {
  const a = korijeni(p), b = korijeni(q)
  if (!a.size || !b.size) return 0
  const ua = UPITNE.filter((r) => a.has(r)), ub = UPITNE.filter((r) => b.has(r))
  if (ua.length && ub.length && !ua.some((r) => ub.includes(r))) return 0
  const zajedno = [...a].filter((r) => b.has(r)).length
  return zajedno / (a.size + b.size - zajedno)
}
// Uslov iz pretrage ("pas") na koji je agencija već odgovorila cijelim pitanjem ("Primate li kućne ljubimce?"). Pitanja sa
// koliko, kad i slično ne važe: cijena parkinga ne kaže da parking ima.
export const pokriva = (znanje, uslov, oglas) => { const u = [...korijeni(uslov)]
  return (u.length && znanje.find((o) => (!o.oglas || o.oglas === oglas) && o.pitanja.some((p) => { const k = korijeni(p); return !UPITNE.some((r) => k.has(r)) && u.every((r) => k.has(r)) }))) || null }
const najbolja = (o, pitanje) => Math.max(...o.pitanja.map((p) => slicnost(p, pitanje)))

// Odgovor vezan za oglas vrijedi samo na tom oglasu, a prednost ima nad opštim.
export function nadjiNauceno(znanje, pitanje, oglas, prag) {
  const l = znanje.filter((o) => !o.oglas || o.oglas === oglas).map((o) => [o, najbolja(o, pitanje)]).filter(([, s]) => s >= prag)
  return l.sort(([a, s], [b, t]) => t - s || (b.oglas ? 1 : 0) - (a.oglas ? 1 : 0))[0]?.[0] || null
}
export const zaModel = (znanje, pitanje) => [...znanje].map((o) => [o, najbolja(o, pitanje)]).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([o]) => o)

export async function citajZnanje(store) { return (await store.getWithMetadata('znanje', { type: 'json' }))?.data || [] }
// Mijenja jedan zapis u Blobs i ponovi ako ga je u međuvremenu promijenio neko drugi. f vraća novu vrijednost ili null da stane.
export async function izmijeni(store, kljuc, f, prazno = []) {
  for (let i = 0; i < 6; i++) {
    const z = await store.getWithMetadata(kljuc, { type: 'json' }), n = f(z?.data || prazno)
    if (n === null) return null
    if ((await store.setJSON(kljuc, n, z ? { onlyIfMatch: z.etag } : { onlyIfNew: true })).modified) return { novo: !z, n }
  }
  return null
}

export async function upisiPitanje(store, zapis, sad) {
  const d = dan(sad), r = await izmijeni(store, `log/${d}`, (l) => (l.length >= NAJVISE_DNEVNO ? null : [...l, zapis]))
  if (!r?.novo) return
  const granica = `log/${dan(new Date(sad.getTime() - CUVA_DANA * 864e5))}`
  for (const b of (await store.list()).blobs) if (b.key.startsWith('log/') && b.key < granica) await store.delete(b.key)
}
export async function citajPitanja(store, dana, sad) {
  const granica = `log/${dan(new Date(sad.getTime() - Math.min(dana, CUVA_DANA) * 864e5))}`
  const k = (await store.list()).blobs.map((b) => b.key).filter((q) => q.startsWith('log/') && q >= granica).sort().reverse()
  const l = await Promise.all(k.map(async (q) => ((await store.getWithMetadata(q, { type: 'json' }))?.data || []).map((z) => ({ ...z, dan: q.slice(4) })).reverse()))
  return l.flat().slice(0, 3000)   // odgovor funkcije mora stati u 6 MB
}

// Šta stigne sa stranice za agenciju: bez praznog, predugog i nepoznatih polja. null: nije ispravno.
export function urediOdgovor(d, sad) {
  const cist = (t, n) => String(typeof t === 'string' ? t : '').replace(/\r/g, '').trim().slice(0, n)
  const pitanja = [...new Set((Array.isArray(d?.pitanja) ? d.pitanja : []).map((p) => cist(p, 300).replace(/\s+/g, ' ')).filter((p) => korijeni(p).size))].slice(0, 12), odgovor = cist(d?.odgovor, 800)
  if (!pitanja.length || odgovor.length < 2) return null
  return { id: /^[\w-]{6,40}$/.test(d.id || '') ? d.id : crypto.randomUUID(), pitanja, odgovor, oglas: Number.isInteger(d.oglas) ? d.oglas : null, kad: sad.toISOString() }
}
