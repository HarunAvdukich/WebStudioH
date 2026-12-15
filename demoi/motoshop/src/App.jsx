import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Zaglavlje from './dijelovi/Zaglavlje.jsx'
import Podnozje from './dijelovi/Podnozje.jsx'
import MiniKorpa from './dijelovi/MiniKorpa.jsx'
import ListicVozila from './dijelovi/ListicVozila.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import { useKatalog } from './podaci.js'

const Katalog = lazy(() => import('./stranice/Katalog.jsx'))
const Artikal = lazy(() => import('./stranice/Artikal.jsx'))
const Korpa = lazy(() => import('./stranice/Korpa.jsx'))
const Hvala = lazy(() => import('./stranice/Hvala.jsx'))
const Nema = lazy(() => import('./stranice/Nema.jsx'))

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
      <main id="sadrzaj" tabIndex={-1} key={pathname}>
        <Suspense fallback={<div className="ucitava" role="status">Učitavam…</div>}>
          <Routes>
            <Route path="/" element={<Pocetna />} />
            <Route path="/katalog" element={<Katalog />} />
            <Route path="/artikal/:slug" element={<Artikal />} />
            <Route path="/korpa" element={<Korpa />} />
            <Route path="/narudzba" element={<Hvala />} />
            <Route path="*" element={<Nema />} />
          </Routes>
        </Suspense>
      </main>
      <Podnozje />
      <MiniKorpa />
      <ListicVozila />
    </>
  )
}
