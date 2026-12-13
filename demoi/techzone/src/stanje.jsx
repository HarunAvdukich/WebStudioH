// Korpa, favoriti i nedavno gledano. Sve ostaje u pregledniku (localStorage); ništa se ne šalje.
import { createContext, useContext, useEffect, useMemo, useState, useCallback, useRef } from 'react'

const Kontekst = createContext(null)
const MAX = 20
const citaj = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }

export function Stanje({ children }) {
  const [stavke, setStavke] = useState(() => citaj('tz-korpa', []))
  const [fav, setFav] = useState(() => citaj('tz-fav', []))
  const [nedavno, setNedavno] = useState(() => citaj('tz-ned', []))
  const [ladica, setLadica] = useState(false)
  const [trazilica, setTrazilica] = useState(false)
  const [udarac, setUdarac] = useState(0) // raste pri svakom dodavanju, za animaciju značke
  const korpaRef = useRef(null)

  useEffect(() => { localStorage.setItem('tz-korpa', JSON.stringify(stavke)) }, [stavke])
  useEffect(() => { localStorage.setItem('tz-fav', JSON.stringify(fav)) }, [fav])
  useEffect(() => { localStorage.setItem('tz-ned', JSON.stringify(nedavno)) }, [nedavno])

  const dodaj = useCallback((a, kol = 1, otvori = true) => {
    setStavke((s) => {
      const i = s.findIndex((x) => x.id === a.id)
      if (i < 0) return [...s, { id: a.id, n: a.n, b: a.b, s: a.s, c: a.c, img: a.sl[0], kol: Math.min(kol, MAX) }]
      const k = [...s]; k[i] = { ...k[i], kol: Math.min(k[i].kol + kol, MAX) }; return k
    })
    setUdarac((u) => u + 1)
    if (otvori) setTimeout(() => setLadica(true), 520)
  }, [])
  const postavi = useCallback((id, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.id !== id) : s.map((x) => (x.id === id ? { ...x, kol: Math.min(kol, MAX) } : x)))), [])
  const isprazni = useCallback(() => setStavke([]), [])
  const prebaciFav = useCallback((id) => setFav((f) => (f.includes(id) ? f.filter((x) => x !== id) : [id, ...f])), [])
  const vidjen = useCallback((id) => setNedavno((n) => [id, ...n.filter((x) => x !== id)].slice(0, 12)), [])

  const v = useMemo(() => ({
    stavke, dodaj, postavi, isprazni, ladica, setLadica, trazilica, setTrazilica, udarac, korpaRef,
    fav, prebaciFav, nedavno, vidjen,
    broj: stavke.reduce((z, x) => z + x.kol, 0),
    ukupno: stavke.reduce((z, x) => z + x.kol * x.c, 0),
  }), [stavke, dodaj, postavi, isprazni, ladica, trazilica, udarac, fav, prebaciFav, nedavno, vidjen])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useStanje = () => useContext(Kontekst)
