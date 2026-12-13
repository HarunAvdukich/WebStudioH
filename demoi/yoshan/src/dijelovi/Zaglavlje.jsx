import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Lupa, Kolica, Telefon } from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog } from '../podaci.js'
import { FIRMA } from '../firma.js'
import Logo from './Logo.jsx'

export default function Zaglavlje() {
  const k = useKatalog()
  const { broj, setOtvorena, zadnji } = useKorpa()
  const [par] = useSearchParams()
  const { pathname } = useLocation()
  const idi = useNavigate()
  const [q, setQ] = useState('')
  const [sjena, setSjena] = useState(false)
  useEffect(() => { setQ(pathname === '/katalog' ? par.get('q') || '' : '') }, [pathname, par.get('q')])
  useEffect(() => {
    const f = () => setSjena(window.scrollY > 4)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const odjel = pathname === '/katalog' ? par.get('odjel') || k?.vrste[par.get('vrsta')]?.o : null

  return (
    <>
    <header className={sjena ? 'zaglavlje sjena' : 'zaglavlje'}>
      <div className="red sirina">
        <Link to="/" className="logo" aria-label="YOSHAN, početna"><Logo /></Link>
        <form className="trazi" role="search" onSubmit={(e) => { e.preventDefault(); idi(`/katalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`) }}>
          <Lupa />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Kamera, snimač, DS-7604, Samsung…" aria-label="Pretraga artikala" enterKeyHint="search" autoComplete="off" />
          <button type="submit">Traži</button>
        </form>
        <a className="tel" href={`tel:${FIRMA.mobitelTel}`}><Telefon /><span><b>{FIRMA.mobitel}</b><small>{FIRMA.radnoVrijeme}</small></span></a>
        <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} artikala`}>
          <Kolica /><span>Korpa</span>{broj > 0 && <i key={zadnji}>{broj}</i>}
        </button>
      </div>
    </header>
    <nav className="odjeli" aria-label="Odjeli">
        <div className="sirina">
          {k?.odjeli.map((o) => <Link key={o.s} to={`/katalog?odjel=${o.s}`} aria-current={odjel === o.s ? 'page' : undefined}>{o.n}</Link>)}
        </div>
    </nav>
    </>
  )
}
