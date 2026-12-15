import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { useKatalog } from './podaci.js'

const Kontekst = createContext(null)
const KLJUC = 'motoshop-vozilo'

// "Moj skuter": izabrano vozilo (marka i, ako se zna, model) važi za cijeli shop dok ga kupac ne ukloni.
export function GarazaProvider({ children }) {
  const k = useKatalog()
  const [g, setG] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || { vm: '', mo: '' } } catch { return { vm: '', mo: '' } }
  })
  const [otvoren, setOtvoren] = useState(false)
  useEffect(() => { try { localStorage.setItem(KLJUC, JSON.stringify(g)) } catch {} }, [g])
  const postavi = useCallback((vm, mo = '') => setG({ vm, mo }), [])
  const ocisti = useCallback(() => setG({ vm: '', mo: '' }), [])
  const v = useMemo(() => {
    const marka = k && g.vm ? k.marke.get(g.vm) : null
    const model = k && g.mo ? k.modeli.get(g.mo) : null
    return { ...g, marka, model, ime: marka ? `${marka.n}${model ? ' ' + model.n : ''}` : '', postavi, ocisti, otvoren, setOtvoren }
  }, [g, k, postavi, ocisti, otvoren])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useGaraza = () => useContext(Kontekst)
