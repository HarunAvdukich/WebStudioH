// Stanje skice: ljubimci, termini i rezervacija iz pet shopa. Sve ostaje u
// pregledniku (localStorage); ništa se ne šalje.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { primjerLjubimci } from './podaci.js'

const KLJUC = 'vetanova-skica-v1'
const Kontekst = createContext(null)

function pocetno() {
  try {
    const s = JSON.parse(localStorage.getItem(KLJUC))
    if (s && Array.isArray(s.ljubimci)) return s
  } catch { /* prazno */ }
  return { ljubimci: primjerLjubimci(new Date()), termini: [], korpa: {}, podsjetnik: { whatsapp: true, sms: false, danaPrije: 7 } }
}

export function StanjeProvider({ children }) {
  const [s, setS] = useState(pocetno)
  useEffect(() => { try { localStorage.setItem(KLJUC, JSON.stringify(s)) } catch { /* privatni prozor */ } }, [s])

  const api = useMemo(() => ({
    ...s,
    dodajLjubimca(lj) {
      const id = `${lj.ime.toLowerCase().replace(/[^a-zčćšđž0-9]+/g, '-')}-${Date.now().toString(36)}`
      setS((x) => ({ ...x, ljubimci: [...x.ljubimci, { ...lj, id }] }))
      return id
    },
    izmijeniLjubimca(id, izmjena) {
      setS((x) => ({ ...x, ljubimci: x.ljubimci.map((l) => (l.id === id ? { ...l, ...izmjena } : l)) }))
    },
    obrisiLjubimca(id) { setS((x) => ({ ...x, ljubimci: x.ljubimci.filter((l) => l.id !== id) })) },
    dodajTermin(t) {
      const id = Date.now().toString(36)
      setS((x) => ({ ...x, termini: [...x.termini, { ...t, id }] }))
      return id
    },
    otkaziTermin(id) { setS((x) => ({ ...x, termini: x.termini.filter((t) => t.id !== id) })) },
    postaviPodsjetnik(p) { setS((x) => ({ ...x, podsjetnik: { ...x.podsjetnik, ...p } })) },
    uKorpu(id, pakovanje, kolicina = 1) {
      const k = `${id}|${pakovanje}`
      setS((x) => {
        const n = Math.max(0, (x.korpa[k] || 0) + kolicina)
        const korpa = { ...x.korpa }
        if (n) korpa[k] = n; else delete korpa[k]
        return { ...x, korpa }
      })
    },
    isprazniKorpu() { setS((x) => ({ ...x, korpa: {} })) },
    ispocetka() { localStorage.removeItem(KLJUC); setS(pocetno()) },
  }), [s])

  return <Kontekst.Provider value={api}>{children}</Kontekst.Provider>
}

export const useStanje = () => useContext(Kontekst)
