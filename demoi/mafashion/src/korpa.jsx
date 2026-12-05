import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'mafashion-korpa'

// Stavka je par patika u jednom broju (isti model u dva broja su dvije stavke).
export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { return [] }
  })
  const [poruka, setPoruka] = useState(null)
  const [otvorena, setOtvorena] = useState(false)

  useEffect(() => { localStorage.setItem(KLJUC, JSON.stringify(stavke)) }, [stavke])

  const dodaj = useCallback((a, vel) => {
    const kljuc = a.id + '-' + vel
    setStavke((s) => {
      const i = s.findIndex((x) => x.k === kljuc)
      if (i >= 0) { const k = [...s]; k[i] = { ...k[i], kol: Math.min(k[i].kol + 1, 5) }; return k }
      return [...s, { k: kljuc, id: a.id, n: a.n, cw: a.cw, s: a.s, c: a.c, img: a.img, vel, kol: 1 }]
    })
    setPoruka({ a, vel, t: Date.now() })
  }, [])
  const postavi = useCallback((k, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.k !== k) : s.map((x) => (x.k === k ? { ...x, kol: Math.min(kol, 5) } : x)))), [])
  const isprazni = useCallback(() => setStavke([]), [])

  useEffect(() => {
    if (!poruka) return
    const t = setTimeout(() => setPoruka(null), 3400)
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
