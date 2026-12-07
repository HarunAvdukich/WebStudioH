// "Moje vozilo": jednom izabrano vozilo važi na cijelom shopu i pamti se.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const Kontekst = createContext(null)
const KLJUC = 'autodom-vozilo'

export function VoziloProvider({ children }) {
  const [vozilo, setVozilo] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || {} } catch { return {} }
  })
  useEffect(() => { localStorage.setItem(KLJUC, JSON.stringify(vozilo)) }, [vozilo])
  const v = useMemo(() => ({ vozilo, setVozilo }), [vozilo])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useVozilo = () => useContext(Kontekst)
export const imeVozila = (k, v) => (!v?.marka || !k ? '' : [k.marke[v.marka], v.model, v.god && `${v.god}.`].filter(Boolean).join(' '))
