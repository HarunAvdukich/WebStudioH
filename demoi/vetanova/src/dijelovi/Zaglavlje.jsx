import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AMBULANTA, statusSada } from '../podaci.js'
import { Ikona, Znak } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'

const MENI = [
  { to: '/#usluge', tekst: 'Usluge' },
  { to: '/karton', tekst: 'Karton ljubimca' },
  { to: '/shop', tekst: 'Pet shop' },
  { to: '/#kontakt', tekst: 'Kontakt' },
]

export default function Zaglavlje() {
  const [otvoren, setOtvoren] = useState(false)
  const [status, setStatus] = useState(() => statusSada())
  const { pathname } = useLocation()
  const { korpa } = useStanje()
  const uKorpi = Object.values(korpa).reduce((a, b) => a + b, 0)
  useEffect(() => { setOtvoren(false) }, [pathname])
  useEffect(() => { const t = setInterval(() => setStatus(statusSada()), 60000); return () => clearInterval(t) }, [])
  useEffect(() => { document.body.classList.toggle('zakljucano', otvoren) }, [otvoren])

  return (
    <header className="zaglavlje">
      <div className="dezurni">
        <div className="omot dezurni__red">
          <span className={`status ${status.otvoreno ? 'status--da' : ''}`}><i />{status.tekst}</span>
          <span className="dezurni__hitno">
            <strong>Hitno, i van radnog vremena:</strong>
            {AMBULANTA.dezurni.map((t) => <a key={t} href={`tel:+387${t.replace(/\D/g, '').slice(1)}`}>{t}</a>)}
          </span>
        </div>
      </div>
      <div className="omot zaglavlje__red">
        <Link to="/" className="logo" aria-label="Vetanova, početna">
          <Znak velicina={46} />
          <span className="logo__tekst"><b>Vetanova</b><small>veterinarska ambulanta</small></span>
        </Link>
        <nav className={`meni ${otvoren ? 'meni--otvoren' : ''}`} aria-label="Glavni meni">
          {MENI.map((m) => {
            const Veza = m.to.includes('#') ? Link : NavLink
            return (
              <Veza key={m.to} to={m.to} className="meni__link">
                {m.tekst}
                {m.to === '/shop' && uKorpi > 0 && <span className="znacka">{uKorpi}</span>}
              </Veza>
            )
          })}
          <a className="meni__link meni__tel" href={`tel:${AMBULANTA.telefonTel}`}><Ikona ime="telefon" velicina={18} />{AMBULANTA.telefon}</a>
          <Link to="/zakazivanje" className="dugme dugme--glavno meni__dugme">Zakažite pregled</Link>
        </nav>
        <button className="meni-dugme" aria-expanded={otvoren} aria-label={otvoren ? 'Zatvori meni' : 'Otvori meni'} onClick={() => setOtvoren((x) => !x)}>
          <Ikona ime={otvoren ? 'x' : 'meni'} />
        </button>
      </div>
    </header>
  )
}
