import { useEffect } from 'react'
import { Routes, Route, useLocation, useParams } from 'react-router-dom'
import Zaglavlje from './dijelovi/Zaglavlje.jsx'
import Podnozje from './dijelovi/Podnozje.jsx'
import MiniKorpa from './dijelovi/MiniKorpa.jsx'
import { BrojeviProzor } from './dijelovi/Brojevi.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import Katalog from './stranice/Katalog.jsx'
import Brendovi from './stranice/Brendovi.jsx'
import Artikal from './stranice/Artikal.jsx'
import Korpa from './stranice/Korpa.jsx'
import Hvala from './stranice/Hvala.jsx'
import Nema from './stranice/Nema.jsx'

function Lista({ vrsta }) {
  const { s } = useParams()
  return <Katalog key={vrsta + s} vrsta={vrsta} s={s} />
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <div className="info-traka"><ul className="omot"><li>Uvoz iz Austrije</li><li>Nova roba skoro svaki dan</li><li>Cijena na etiketi je fiksna</li></ul></div>
      <Zaglavlje />
      <main id="sadrzaj" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/sve" element={<Katalog key="sve" vrsta="sve" />} />
          <Route path="/pokloni" element={<Katalog key="pokloni" vrsta="pokloni" />} />
          <Route path="/pretraga" element={<Katalog key="pretraga" vrsta="pretraga" />} />
          <Route path="/odjel/:s" element={<Lista vrsta="odjel" />} />
          <Route path="/brend/:s" element={<Lista vrsta="brend" />} />
          <Route path="/brendovi" element={<Brendovi />} />
          <Route path="/artikal/:slug" element={<Artikal />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="/narudzba" element={<Hvala />} />
          <Route path="*" element={<Nema />} />
        </Routes>
      </main>
      <Podnozje />
      <MiniKorpa />
      <BrojeviProzor />
    </>
  )
}
