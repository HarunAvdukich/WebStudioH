import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Korpa, Podnozje, Zaglavlje } from './dijelovi.jsx'
import { ucitajKatalog, useGreska, useKatalog } from './podaci.js'
import Pocetna from './stranice/Pocetna.jsx'
import Prodavnica from './stranice/Prodavnica.jsx'
import Artikal from './stranice/Artikal.jsx'
import { Hvala, Narudzba } from './stranice/Narudzba.jsx'
import ZidStranica from './stranice/Zid.jsx'
import Nema from './stranice/Nema.jsx'
const Vodite = lazy(() => import('./stranice/Vodite.jsx'))

const NASLOV = { '/': 'Sve što kući fali, u jednoj kugli', '/prodavnica': 'Prodavnica', '/zid': 'Tapete za zid', '/narudzba': 'Narudžba', '/hvala': 'Hvala', '/kako-se-vodi': 'Kako se vodi' }

export default function App() {
  const { pathname } = useLocation(), g = useGreska(), k = useKatalog(), prvi = useRef(true), ref = useRef(null)
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { if (NASLOV[pathname]) document.title = `${NASLOV[pathname]} · Kugla001`; if (prvi.current) prvi.current = false; else ref.current?.focus({ preventScroll: true }) }, [pathname])
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje />
      <main id="sadrzaj" ref={ref} tabIndex={-1}>
        {g && !k ? <section className="poruka"><h1>Artikli se nisu učitali.</h1><p>Provjerite vezu pa pokušajte ponovo. ({g})</p><button className="dug" type="button" onClick={() => ucitajKatalog().catch(() => {})}>Pokušaj ponovo</button></section> :
          <Suspense fallback={<div className="ceka" />}><Routes>
            <Route path="/" element={<Pocetna />} /><Route path="/prodavnica" element={<Prodavnica />} /><Route path="/artikal/:s" element={<Artikal key={pathname} />} /><Route path="/zid" element={<ZidStranica />} />
            <Route path="/narudzba" element={<Narudzba />} /><Route path="/hvala" element={<Hvala />} /><Route path="/kako-se-vodi" element={<Vodite />} /><Route path="*" element={<Nema />} />
          </Routes></Suspense>}
      </main>
      <Podnozje />
      <Korpa />
    </>
  )
}
