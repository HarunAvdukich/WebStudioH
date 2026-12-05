import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Zaglavlje from './dijelovi/Zaglavlje.jsx'
import Podnozje from './dijelovi/Podnozje.jsx'
import MiniKorpa from './dijelovi/MiniKorpa.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import Katalog from './stranice/Katalog.jsx'
import Artikal from './stranice/Artikal.jsx'
import Korpa from './stranice/Korpa.jsx'
import Hvala from './stranice/Hvala.jsx'
import Nema from './stranice/Nema.jsx'
import { useKatalog } from './podaci.js'

export default function App() {
  // Umami sam broji promjene rute (history), pa ovdje samo vraćamo na vrh ili na sidro.
  const { pathname, hash } = useLocation()
  const k = useKatalog()
  useEffect(() => {
    if (hash) { const el = document.getElementById(hash.slice(1)); if (el) { el.scrollIntoView(); return } }
    window.scrollTo(0, 0)
  }, [pathname, hash, !!k])
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje />
      <main id="sadrzaj" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Pocetna />} />
          {['gume', 'felge', 'akumulatori', 'servis', 'pretraga'].map((o) => <Route key={o} path={'/' + o} element={<Katalog odjel={o} />} />)}
          <Route path="/artikal/:slug" element={<Artikal />} />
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
