import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Zaglavlje from './dijelovi/Zaglavlje.jsx'
import Podnozje from './dijelovi/Podnozje.jsx'
import DonjaTraka from './dijelovi/DonjaTraka.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import Zakazivanje from './stranice/Zakazivanje.jsx'
import Karton from './stranice/Karton.jsx'
import Shop from './stranice/Shop.jsx'
import ZaAmbulantu from './stranice/ZaAmbulantu.jsx'
import Nema from './stranice/Nema.jsx'

const NASLOVI = {
  '/': 'Veterinarska ambulanta Vetanova · Lukavica, Istočno Sarajevo',
  '/zakazivanje': 'Zakažite pregled · Vetanova',
  '/karton': 'Karton ljubimca i podsjetnici · Vetanova',
  '/shop': 'Pet shop u ambulanti · Vetanova',
  '/za-ambulantu': 'Za ambulantu · Vetanova',
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = NASLOVI[pathname] || NASLOVI['/']
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  const ambulanta = pathname.startsWith('/za-ambulantu')
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje />
      <main id="sadrzaj" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/zakazivanje" element={<Zakazivanje />} />
          <Route path="/karton" element={<Karton />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/za-ambulantu" element={<ZaAmbulantu />} />
          <Route path="*" element={<Nema />} />
        </Routes>
      </main>
      <Podnozje />
      {!ambulanta && <DonjaTraka />}
    </>
  )
}
