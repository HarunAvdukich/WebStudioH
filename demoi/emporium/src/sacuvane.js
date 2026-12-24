// Sačuvane nekretnine: spisak ostaje u pregledniku kupca (localStorage), bez prijave i bez slanja ikome.
import { useSyncExternalStore } from 'react'

const KLJUC = 'emporium-sacuvane', PRAZNO = []
let spisak = null
const slusaoci = new Set()
const citaj = () => {
  if (spisak) return spisak
  try { spisak = JSON.parse(localStorage.getItem(KLJUC)) } catch { /* bez spremišta spisak traje do osvježavanja */ }
  if (!Array.isArray(spisak)) spisak = []
  return spisak
}
const javi = () => slusaoci.forEach((f) => f())
// Promjena u drugoj kartici preglednika.
const izDruge = (e) => { if (e.key === KLJUC || e.key === null) { spisak = null; javi() } }
const prati = (f) => {
  if (!slusaoci.size) addEventListener('storage', izDruge)
  slusaoci.add(f)
  return () => { slusaoci.delete(f); if (!slusaoci.size) removeEventListener('storage', izDruge) }
}
export const useSacuvane = () => useSyncExternalStore(prati, citaj, () => PRAZNO)
export function sacuvaj(id) {
  const l = citaj()
  spisak = l.includes(id) ? l.filter((y) => y !== id) : [id, ...l]
  try { localStorage.setItem(KLJUC, JSON.stringify(spisak)) } catch { /* isto */ }
  javi()
}
