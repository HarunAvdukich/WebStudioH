// Pušta probna pitanja na pravog asistenta i ocjenjuje odgovore: node demoi/emporium/asistent/proba.mjs <adresa> [od] [do] [izlaz.json]
// Googleov besplatni nivo daje 15 poziva u minuti, a pitanje troši dva, pa se između pitanja čeka.
import { readFileSync, writeFileSync } from 'node:fs'
import { PROBNA, ocijeni } from './probna-pitanja.mjs'

const [, , adresa, od = 0, doo = PROBNA.length, izlaz] = process.argv, RAZMAK = 8600
const samo = String(od).includes(',') && od.split(',').map(Number)   // "3,35," pušta samo ta pitanja
const D = 'public/demo-emporium/podaci/', katalog = JSON.parse(readFileSync(`${D}katalog.json`, 'utf8')), det = (id) => JSON.parse(readFileSync(`${D}nekretnine/${id}.json`, 'utf8'))
const R = new Map(), svi = []; let dobro = 0
for (const [i, p] of PROBNA.entries()) {
  if (samo ? !samo.includes(i) : i < +od || i >= +doo) continue
  const o = p.poslije && R.get(p.poslije), ranije = o ? [{ ja: true, t: p.poslije }, { ja: false, t: o.odgovor, o: o.oglasi }] : [], t0 = Date.now()
  let r = {}; try { r = await (await fetch(`${adresa}/api/emporium-pitanje`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pitanje: p.q, ranije, oglas: p.na || null }) })).json() } catch (e) { r = { odgovor: '', greska: e.message } }
  const ms = Date.now() - t0, z = ocijeni({ ...p, granica: o && Math.min(...o.oglasi.map((id) => katalog.find((x) => x.id === id).c)) }, r, katalog, det, { model: r.nacin === 'ai' })
  R.set(p.q, r); svi.push({ i, q: p.q, na: p.na, ms, z, r }); if (!z.length) dobro++
  console.log(`${z.length ? '✖' : '✔'} ${i} [${r.nacin} ${ms}ms${r.kontakt ? ' kontakt' : ''}] ${p.q}\n   ${r.odgovor}${r.oglasi?.length ? ` {${r.oglasi.join(' ')}}` : ''}${z.length ? `\n   -> ${z.join('; ')}` : ''}`)
  if (izlaz) writeFileSync(izlaz, JSON.stringify(svi))
  await new Promise((s) => setTimeout(s, Math.max(0, RAZMAK - ms)))
}
console.log(`\n${dobro} od ${svi.length} dobro; model: ${svi.filter((x) => x.r.nacin === 'ai').length}; srednje ${svi.map((x) => x.ms).sort((a, b) => a - b)[svi.length >> 1]} ms`)
