// "Moja garaža": izabrano vozilo (marka i model) pamti se u pregledniku,
// a katalog po njemu označava i filtrira dijelove. Tu je i stanje forme za upit.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'zakimobil-vozilo'

export function VoziloProvider({ children }) {
  const [voz, setVozStanje] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || null } catch { return null }
  })
  const [upit, setUpit] = useState(null) // { dio, a } kad je forma za upit otvorena
  useEffect(() => { voz ? localStorage.setItem(KLJUC, JSON.stringify(voz)) : localStorage.removeItem(KLJUC) }, [voz])
  const setVoz = useCallback((v) => setVozStanje(v?.m ? { m: v.m, mo: v.mo || '' } : null), [])
  const v = useMemo(() => ({ voz, setVoz, upit, otvoriUpit: (x = {}) => setUpit(x), zatvoriUpit: () => setUpit(null) }), [voz, setVoz, upit])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useVozilo = () => useContext(Kontekst)
