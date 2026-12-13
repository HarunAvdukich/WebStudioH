import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Zaglavlje from './dijelovi/Zaglavlje.jsx'
import Podnozje from './dijelovi/Podnozje.jsx'
import Ladica from './dijelovi/Ladica.jsx'
import Trazilica from './dijelovi/Trazilica.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import Katalog from './stranice/Katalog.jsx'
import Artikal from './stranice/Artikal.jsx'
import Korpa from './stranice/Korpa.jsx'
import Narudzba from './stranice/Narudzba.jsx'
import Hvala from './stranice/Hvala.jsx'
import Headless from './stranice/Headless.jsx'
import Nema from './stranice/Nema.jsx'
import { useKatalog } from './podaci.js'

export default function App() {
  const { pathname } = useLocation()
  const k = useKatalog()
  // Nova stranica počinje na vrhu (osim kad se samo mijenjaju filteri na istoj stranici).
  useEffect(() => { window.scrollTo(0, 0) }, [pathname, !!k && pathname.startsWith('/artikal')])
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje />
      <main id="sadrzaj" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/prodavnica" element={<Katalog />} />
          <Route path="/artikal/:slug" element={<Artikal />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="/narudzba" element={<Narudzba />} />
          <Route path="/hvala" element={<Hvala />} />
          <Route path="/headless" element={<Headless />} />
          <Route path="*" element={<Nema />} />
        </Routes>
      </main>
      <Podnozje />
      <Ladica />
      <Trazilica />
    </>
  )
}
