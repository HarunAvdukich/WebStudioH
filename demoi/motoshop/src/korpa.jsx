import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'motoshop-korpa'
const MAX = 99

// Artikli sa cijenom idu u narudžbu, a oni "Na upit" u upit za ponudu. Oba su u istoj listi.
export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || [] } catch { return [] }
  })
  const [otvorena, setOtvorena] = useState(false)
  const [zadnji, setZadnji] = useState(0)

  useEffect(() => { try { localStorage.setItem(KLJUC, JSON.stringify(stavke)) } catch {} }, [stavke])

  const dodaj = useCallback((a, kol = 1, bezLadice) => {
    setStavke((s) => {
      const i = s.findIndex((x) => x.id === a.id)
      if (i < 0) return [...s, { id: a.id, n: a.n, s: a.s, c: a.c, img: a.img, kol: Math.min(kol, MAX) }]
      const k = [...s]; k[i] = { ...k[i], kol: Math.min(k[i].kol + kol, MAX) }; return k
    })
    setZadnji((z) => z + 1)
    if (!bezLadice) setOtvorena(true)
  }, [])
  const dodajVise = useCallback((lista) => { lista.forEach(([a, kol]) => dodaj(a, kol, true)); setOtvorena(true) }, [dodaj])
  const postavi = useCallback((id, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.id !== id) : s.map((x) => (x.id === id ? { ...x, kol: Math.min(kol, MAX) } : x)))), [])
  const isprazni = useCallback((samoNaruceno) => setStavke((s) => (samoNaruceno ? s.filter((x) => !x.c) : [])), [])

  const v = useMemo(() => {
    const naruci = stavke.filter((x) => x.c)
    const upit = stavke.filter((x) => !x.c)
    return {
      stavke, naruci, upit, dodaj, dodajVise, postavi, isprazni, otvorena, setOtvorena, zadnji,
      broj: stavke.reduce((z, x) => z + x.kol, 0),
      ukupno: naruci.reduce((z, x) => z + x.kol * x.c, 0),
    }
  }, [stavke, dodaj, dodajVise, postavi, isprazni, otvorena, zadnji])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useKorpa = () => useContext(Kontekst)
