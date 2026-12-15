import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Lupa, Kolica, Telefon, Kamion } from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useGaraza } from '../garaza.jsx'
import { useKatalog } from '../podaci.js'
import { FIRMA } from '../firma.js'
import Logo from './Logo.jsx'
import Tablica from './Tablica.jsx'

export default function Zaglavlje() {
  const k = useKatalog()
  const g = useGaraza()
  const { broj, setOtvorena, zadnji } = useKorpa()
  const [par] = useSearchParams()
  const { pathname } = useLocation()
  const idi = useNavigate()
  const [q, setQ] = useState('')
  useEffect(() => { setQ(pathname === '/katalog' ? par.get('q') || '' : '') }, [pathname, par.get('q')])
  const odjel = pathname === '/katalog' ? par.get('odjel') || k?.vrste[par.get('vrsta')]?.o : null

  return (
    <>
      <div className="traka-gore">
        <div className="sirina">
          <span><Kamion width="16" height="16" /> Dostava širom BiH, plaćanje pouzećem, isporuka za 24 do 48 sati</span>
          <a href={`tel:${FIRMA.mobitelTel}`}><Telefon width="16" height="16" /> {FIRMA.mobitel}<small>{FIRMA.radnoVrijeme}</small></a>
        </div>
      </div>
      <header className="zaglavlje">
        <div className="red sirina">
          <Link to="/" className="logo" aria-label="MOTO SHOP MS, početna"><Logo /></Link>
          <form className="trazi" role="search" onSubmit={(e) => { e.preventDefault(); idi(`/katalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`) }}>
            <Lupa />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Remen, rolnice, Liberty, Tomos APN…" aria-label="Pretraga dijelova" enterKeyHint="search" autoComplete="off" />
            <button type="submit">Traži</button>
          </form>
          <button className="moj-skuter" onClick={() => g.setOtvoren(true)} aria-label={g.ime ? `Izabrano vozilo: ${g.ime}. Promijeni` : 'Izaberite svoje vozilo'}>
            <span>Moj skuter</span>
            <Tablica tekst={g.ime ? g.ime.toUpperCase() : 'IZABERI'} tiha={!g.ime} />
          </button>
          <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} dijelova`}>
            <Kolica /><span>Korpa</span>{broj > 0 && <i key={zadnji}>{broj}</i>}
          </button>
        </div>
      </header>
      <nav className="odjeli" aria-label="Sistemi vozila">
        <div className="sirina">
          {k?.odjeli.map((o) => <Link key={o.s} to={`/katalog?odjel=${o.s}`} aria-current={odjel === o.s ? 'page' : undefined}>{o.n}</Link>)}
        </div>
      </nav>
    </>
  )
}
