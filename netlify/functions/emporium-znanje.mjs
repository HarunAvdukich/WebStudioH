// Stranica za agenciju (hunar.ba/demo-emporium/asistent): šta su posjetioci pitali asistenta i šta je agencija odgovorila.
// GET vraća pitanja i naučene odgovore, POST { radnja: 'sacuvaj' | 'obrisi' | 'ukloni' } ih mijenja. Ulaz je ključ iz linka;
// repo je javan, pa je ovdje samo njegov SHA-256 otisak, a link je u folderu klijenta.
import { getStore } from '@netlify/blobs'
import { createHash, timingSafeEqual } from 'node:crypto'
import { citajPitanja, citajZnanje, imeStorea, izmijeni, urediOdgovor, NAJVISE_ODGOVORA } from '../../demoi/emporium/asistent/znanje.mjs'

const OTISAK = 'eb1de18a8924dbbb2a6cd159fcb4181ca7f63692f83316645c5d3cf291abac92'
const json = (status, tijelo) => new Response(JSON.stringify(tijelo), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } })
function smije(req, otisak) {
  const k = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim()
  return !!k && timingSafeEqual(createHash('sha256').update(k).digest(), Buffer.from(otisak, 'hex'))
}

export function napraviObradu(dajStore, otisak, sad = () => new Date()) {
  return async (req, context) => {
    if (req.method !== 'GET' && req.method !== 'POST') return json(405, { greska: 'metoda' })
    if (!smije(req, otisak)) return json(401, { greska: 'kljuc' })
    const store = dajStore(context), t = sad()
    if (req.method === 'GET') {
      const dana = Math.max(1, Math.min(90, +new URL(req.url).searchParams.get('dana') || 30))
      const [pitanja, znanje] = await Promise.all([citajPitanja(store, dana, t), citajZnanje(store)])
      return json(200, { dana, pitanja, znanje })
    }
    const tekst = await req.text()
    let d = null
    if (tekst.length <= 40000) try { d = JSON.parse(tekst) } catch { /* nije JSON */ }
    if (d?.radnja === 'sacuvaj') {
      const o = urediOdgovor(d, t)
      if (!o) return json(400, { greska: 'prazno' })
      const r = await izmijeni(store, 'znanje', (l) => { const i = l.findIndex((q) => q.id === o.id); return i >= 0 ? l.with(i, o) : l.length >= NAJVISE_ODGOVORA ? null : [o, ...l] })
      return r ? json(200, { znanje: r.n }) : json(409, { greska: 'puno' })
    }
    if (d?.radnja === 'obrisi' && typeof d.id === 'string') {
      const r = await izmijeni(store, 'znanje', (l) => l.filter((q) => q.id !== d.id))
      return r ? json(200, { znanje: r.n }) : json(409, { greska: 'ponovo' })
    }
    if (d?.radnja === 'ukloni' && Array.isArray(d.zapisi)) {
      const po = Object.groupBy(d.zapisi.filter((z) => /^\d{4}-\d\d-\d\d$/.test(z?.dan) && typeof z.id === 'string').slice(0, 500), (z) => z.dan)
      for (const [x, l] of Object.entries(po)) { const id = new Set(l.map((z) => z.id)); await izmijeni(store, `log/${x}`, (q) => q.filter((z) => !id.has(z.id))) }
      return json(200, { ok: true })
    }
    return json(400, { greska: 'radnja' })
  }
}

export default napraviObradu((c) => getStore({ name: imeStorea(c), consistency: 'strong' }), OTISAK)
export const config = { path: '/api/emporium-znanje', rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } }
