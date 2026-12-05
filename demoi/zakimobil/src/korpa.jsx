import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'zakimobil-korpa'

export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { return [] }
  })
  const [poruka, setPoruka] = useState(null)
  const [otvorena, setOtvorena] = useState(false)

  useEffect(() => { localStorage.setItem(KLJUC, JSON.stringify(stavke)) }, [stavke])

  const dodaj = useCallback((a, kol = 1) => {
    setStavke((s) => {
      const i = s.findIndex((x) => x.id === a.id)
      const nova = { id: a.id, n: a.n, s: a.s, c: a.c, img: a.img, kol }
      if (i < 0) return [...s, nova]
      const k = [...s]; k[i] = { ...k[i], kol: Math.min(k[i].kol + kol, 20) }; return k
    })
    setPoruka({ a, t: Date.now() })
  }, [])
  const postavi = useCallback((id, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.id !== id) : s.map((x) => (x.id === id ? { ...x, kol: Math.min(kol, 20) } : x)))), [])
  const isprazni = useCallback(() => setStavke([]), [])

  useEffect(() => {
    if (!poruka) return
    const t = setTimeout(() => setPoruka(null), 3200)
    return () => clearTimeout(t)
  }, [poruka])

  const v = useMemo(() => ({
    stavke, dodaj, postavi, isprazni, poruka, setPoruka, otvorena, setOtvorena,
    broj: stavke.reduce((z, x) => z + x.kol, 0),
    ukupno: stavke.reduce((z, x) => z + x.kol * x.c, 0),
  }), [stavke, dodaj, postavi, isprazni, poruka, otvorena])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useKorpa = () => useContext(Kontekst)
