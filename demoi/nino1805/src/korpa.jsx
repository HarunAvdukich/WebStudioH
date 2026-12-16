import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'nino1805-korpa'

// Stavka je jedan komad u jednom broju. Količina ostaje 1, jer trgovina komade uglavnom ima pojedinačno.
export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { return [] }
  })
  const [poruka, setPoruka] = useState(null)
  const [otvorena, setOtvorena] = useState(false)
  useEffect(() => { try { localStorage.setItem(KLJUC, JSON.stringify(stavke)) } catch { /* privatni prozor */ } }, [stavke])

  const dodaj = useCallback((a, vel) => {
    const k = a.id + '-' + (vel || '')
    let vec = false
    setStavke((s) => { vec = s.some((x) => x.k === k); return vec ? s : [...s, { k, id: a.id, b: a.b, n: a.n, s: a.s, c: a.c, img: a.sl[0], vel: vel || '' }] })
    setPoruka({ a, vel, t: Date.now() })
  }, [])
  const ukloni = useCallback((k) => setStavke((s) => s.filter((x) => x.k !== k)), [])
  const isprazni = useCallback(() => setStavke([]), [])
  useEffect(() => {
    if (!poruka) return
    const t = setTimeout(() => setPoruka(null), 4200)
    return () => clearTimeout(t)
  }, [poruka])

  const v = useMemo(() => ({
    stavke, dodaj, ukloni, isprazni, poruka, setPoruka, otvorena, setOtvorena,
    broj: stavke.length, ukupno: stavke.reduce((z, x) => z + x.c, 0),
  }), [stavke, dodaj, ukloni, isprazni, poruka, otvorena])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}
export const useKorpa = () => useContext(Kontekst)
