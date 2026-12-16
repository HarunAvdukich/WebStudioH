import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Kupčevi brojevi (odjeća i obuća) važe za cijelu prodavnicu; "samo" kaže da li se ostalo sakriva.
const Kontekst = createContext(null)
const KLJUC = 'nino1805-broj'

export function MjeraProvider({ children }) {
  const [mj, setMj] = useState(() => {
    try { return { o: '', b: '', samo: true, ...JSON.parse(localStorage.getItem(KLJUC)) } } catch { return { o: '', b: '', samo: true } }
  })
  const [otvoren, setOtvoren] = useState(false)
  useEffect(() => { try { localStorage.setItem(KLJUC, JSON.stringify(mj)) } catch { /* privatni prozor */ } }, [mj])
  const izaberi = useCallback((sta, v) => setMj((m) => ({ ...m, samo: true, [sta]: m[sta] === v ? '' : v })), [])
  const setSamo = useCallback((samo) => setMj((m) => ({ ...m, samo })), [])
  const v = useMemo(() => ({ mj, izaberi, setSamo, ima: !!(mj.o || mj.b), otvoren, setOtvoren }), [mj, izaberi, setSamo, otvoren])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}
export const useMjera = () => useContext(Kontekst)
