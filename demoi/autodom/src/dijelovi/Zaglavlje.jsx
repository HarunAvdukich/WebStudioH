import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Lupa, Kolica, Telefon } from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, BAZA } from '../podaci.js'
import { useVozilo, imeVozila } from '../vozilo.jsx'
import { FIRMA } from '../firma.js'

export default function Zaglavlje() {
  const k = useKatalog()
  const { broj, setOtvorena } = useKorpa()
  const { vozilo } = useVozilo()
  const [par] = useSearchParams()
  const { pathname } = useLocation()
  const idi = useNavigate()
  const [q, setQ] = useState('')
  useEffect(() => { setQ(pathname === '/dijelovi' ? par.get('q') || '' : '') }, [pathname, par.get('q')])
  const odjel = pathname === '/dijelovi' ? par.get('odjel') || k?.vrste[par.get('vrsta')]?.o : null

  return (
    <header className="zaglavlje">
      <div className="red sirina">
        <Link to="/" className="logo"><img src={BAZA + 'slike/logo.webp'} alt="AUTODOM, početna" width="168" height="25" /></Link>
        <form className="trazi" role="search" onSubmit={(e) => { e.preventDefault(); idi(`/dijelovi${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`) }}>
          <Lupa />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="far Golf 7, patosnice Octavia, 195/65 R15" aria-label="Pretraga dijelova" enterKeyHint="search" />
          <button type="submit">Traži</button>
        </form>
        <a className="tel" href={`tel:${FIRMA.mobitelTel}`}><Telefon /><span><b>{FIRMA.mobitel}</b><small>{FIRMA.radnoVrijeme}</small></span></a>
        <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} artikala`}>
          <Kolica /><span>Korpa</span>{broj > 0 && <i>{broj}</i>}
        </button>
      </div>
      <nav className="odjeli" aria-label="Odjeli">
        <div className="sirina">
          {k?.odjeli.map((o) => <Link key={o.s} to={`/dijelovi?odjel=${o.s}`} aria-current={odjel === o.s ? 'page' : undefined}>{o.n}</Link>)}
          {vozilo.marka && k && <Link className="moje" to="/dijelovi">Moje vozilo: <b>{imeVozila(k, vozilo)}</b></Link>}
        </div>
      </nav>
    </header>
  )
}
