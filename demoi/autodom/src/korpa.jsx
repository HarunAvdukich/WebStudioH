import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'autodom-korpa'
const MAX = 10

export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { return [] }
  })
  const [otvorena, setOtvorena] = useState(false)

  useEffect(() => { localStorage.setItem(KLJUC, JSON.stringify(stavke)) }, [stavke])

  const dodaj = useCallback((a, kol = 1) => {
    setStavke((s) => {
      const i = s.findIndex((x) => x.id === a.id)
      if (i < 0) return [...s, { id: a.id, n: a.n, s: a.s, c: a.c, img: a.img, kol: Math.min(kol, MAX) }]
      const k = [...s]; k[i] = { ...k[i], kol: Math.min(k[i].kol + kol, MAX) }; return k
    })
    setOtvorena(true)
  }, [])
  const postavi = useCallback((id, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.id !== id) : s.map((x) => (x.id === id ? { ...x, kol: Math.min(kol, MAX) } : x)))), [])
  const isprazni = useCallback(() => setStavke([]), [])

  const v = useMemo(() => ({
    stavke, dodaj, postavi, isprazni, otvorena, setOtvorena,
    broj: stavke.reduce((z, x) => z + x.kol, 0),
    ukupno: stavke.reduce((z, x) => z + x.kol * x.c, 0),
  }), [stavke, dodaj, postavi, isprazni, otvorena])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useKorpa = () => useContext(Kontekst)
