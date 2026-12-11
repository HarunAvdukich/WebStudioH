// Izabrani štof (boji stranicu i krevete), korpa i probne narudžbe. Sve se pamti u pregledniku.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { STOFOVI, stof as nadji, zbir, ukupno, brojNarudzbe } from './podaci.js'

const Kontekst = createContext(null)
const citaj = (k, rezerva) => { try { return JSON.parse(localStorage.getItem(k)) ?? rezerva } catch { return rezerva } }
const pisi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* privatni prozor */ } }

// Relativna svjetlina po WCAG-u, da se na štofu uvijek čita tekst.
const svjetlina = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const tinta = (hex) => (1.05 / (svjetlina(hex) + 0.05) >= (svjetlina(hex) + 0.05) / 0.057 ? '#ffffff' : '#121214')

export function Stanje({ children }) {
  const [stofId, setStofId] = useState(() => {
    const iz = new URLSearchParams(location.search).get('s')
    return STOFOVI.some((s) => s.id === iz) ? iz : citaj('vortex-stof', 'petrolej')
  })
  const [korpa, setKorpa] = useState(() => citaj('vortex-korpa', []))
  const [narudzbe, setNarudzbe] = useState(() => citaj('vortex-narudzbe', []))
  const [otvorena, setOtvorena] = useState(false)
  const s = nadji(stofId)

  useEffect(() => {
    pisi('vortex-stof', s.id)
    const k = document.documentElement.style
    k.setProperty('--stof', s.hex)
    k.setProperty('--na-stofu', tinta(s.hex))
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', s.hex)
  }, [s])
  useEffect(() => { pisi('vortex-korpa', korpa) }, [korpa])
  useEffect(() => { pisi('vortex-narudzbe', narudzbe) }, [narudzbe])

  const dodaj = useCallback((stavka, { otvori = true } = {}) => {
    const kljuc = [stavka.slug, stavka.mjera, stavka.madrac, stavka.stof, stavka.boja, stavka.kutije, stavka.jed].join('|')
    setKorpa((u) => (u.some((x) => x.kljuc === kljuc)
      ? u.map((x) => (x.kljuc === kljuc ? { ...x, kol: Math.min(x.kol + 1, 20) } : x))
      : [...u, { ...stavka, kljuc, kol: 1 }]))
    if (otvori) setOtvorena(true)
  }, [])
  const kolicina = useCallback((kljuc, kol) => setKorpa((u) => (kol < 1 ? u.filter((x) => x.kljuc !== kljuc) : u.map((x) => (x.kljuc === kljuc ? { ...x, kol: Math.min(kol, 20) } : x)))), [])

  // Skica: narudžba ostaje u ovom pregledniku, ništa se ne šalje.
  const naruci = useCallback((podaci) => {
    const n = { ...podaci, broj: brojNarudzbe(), vrijeme: Date.now(), stavke: korpa, ukupno: ukupno(korpa, podaci.nacin), status: 0 }
    setNarudzbe((x) => [n, ...x].slice(0, 20))
    setKorpa([])
    return n.broj
  }, [korpa])
  const status = useCallback((broj, st) => setNarudzbe((x) => x.map((n) => (n.broj === broj ? { ...n, status: st } : n))), [])

  const v = useMemo(() => ({
    stof: s, setStof: setStofId, korpa, dodaj, kolicina, naruci, narudzbe, status, otvorena, setOtvorena,
    broj: korpa.reduce((z, x) => z + x.kol, 0), iznos: zbir(korpa),
  }), [s, korpa, dodaj, kolicina, naruci, narudzbe, status, otvorena])
  return <Kontekst.Provider value={v}>{children}</Kontekst.Provider>
}

export const useStanje = () => useContext(Kontekst)
