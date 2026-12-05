import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'becarevic-korpa'

export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { return [] }
  })
  const [poruka, setPoruka] = useState(null)
  const [otvorena, setOtvorena] = useState(false)

  useEffect(() => { localStorage.setItem(KLJUC, JSON.stringify(stavke)) }, [stavke])

  const dodaj = useCallback((a, kol = 1) => {
    const max = a.f ? Math.max(1, Math.floor((a.q || 4) / 4)) : a.q || 20
    setStavke((s) => {
      const i = s.findIndex((x) => x.id === a.id)
      const nova = { id: a.id, n: a.n, s: a.s, c: a.c, img: a.img, d: a.d || '', max, kol: Math.min(kol, max) }
      if (i < 0) return [...s, nova]
      const k = [...s]; k[i] = { ...k[i], kol: Math.min(k[i].kol + kol, max) }; return k
    })
    setPoruka({ a, kol, t: Date.now() })
  }, [])
  const postavi = useCallback((id, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.id !== id) : s.map((x) => (x.id === id ? { ...x, kol: Math.min(kol, x.max || 20) } : x)))), [])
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
