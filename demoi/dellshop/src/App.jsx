import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Zaglavlje from './dijelovi/Zaglavlje.jsx'
import Podnozje from './dijelovi/Podnozje.jsx'
import MiniKorpa from './dijelovi/MiniKorpa.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import Kategorija from './stranice/Kategorija.jsx'
import Artikal from './stranice/Artikal.jsx'
import Pretraga from './stranice/Pretraga.jsx'
import Korpa from './stranice/Korpa.jsx'
import Hvala from './stranice/Hvala.jsx'
import Nema from './stranice/Nema.jsx'

export default function App() {
  // Umami sam broji promjene rute (history), pa ovdje samo vraćamo na vrh.
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje />
      <main id="sadrzaj" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/kategorija/:grupa" element={<Kategorija />} />
          <Route path="/artikal/:slug" element={<Artikal />} />
          <Route path="/pretraga" element={<Pretraga />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="/narudzba" element={<Hvala />} />
          <Route path="*" element={<Nema />} />
        </Routes>
      </main>
      <Podnozje />
      <MiniKorpa />
    </>
  )
}
