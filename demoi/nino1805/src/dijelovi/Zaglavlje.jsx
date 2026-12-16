import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Znak from './Znak.jsx'
import { useKorpa } from '../korpa.jsx'
import { useMjera } from '../mjera.jsx'
import { useKatalog, trazi, slika, km } from '../podaci.js'

function Pretraga({ onIzaberi }) {
  const k = useKatalog()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [otv, setOtv] = useState(false)
  const pr = k && q.trim().length > 1 ? trazi(k.artikli, q).slice(0, 6) : []
  function posalji(e) {
    e.preventDefault()
    if (!q.trim()) return
    setOtv(false); onIzaberi?.()
    nav('/pretraga?q=' + encodeURIComponent(q.trim()))
  }
  return (
    <form className="pretraga" role="search" onSubmit={posalji} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOtv(false)} onKeyDown={(e) => e.key === 'Escape' && setOtv(false)}>
      <Ikona ime="trazi" vel={18} />
      <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOtv(true) }} onFocus={() => setOtv(true)} placeholder="Brend ili komad, npr. Guess torbica" aria-label="Pretraga" />
      {otv && pr.length > 0 && (
        <ul className="prijedlozi">
          {pr.map((a) => (
            <li key={a.id}>
              <Link to={'/artikal/' + a.s} onClick={() => { setOtv(false); setQ(''); onIzaberi?.() }}>
                <img src={slika(a.sl[0], 'sm')} alt="" /><span><b>{a.b || a.n}</b><small>{a.n}{a.v.length ? ' · ' + a.v.join(', ') : ''}</small></span><em>{km(a.c)}</em>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default function Zaglavlje() {
  const k = useKatalog()
  const { broj, setOtvorena } = useKorpa()
  const { mj, ima, setOtvoren } = useMjera()
  const [meni, setMeni] = useState(false)
  const d = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setMeni(false) }, [pathname])
  useEffect(() => {
    const el = d.current
    if (!el) return
    if (meni && !el.open) el.showModal()
    if (!meni && el.open) el.close()
  }, [meni])
  const odjeli = k?.odjeli || []
  return (
    <header className="zaglavlje">
      <div className="glava omot">
        <button className="ikona-dugme samo-mob" onClick={() => setMeni(true)} aria-label="Otvori meni"><Ikona ime="meni" vel={24} /></button>
        <Link to="/" className="logo-link" aria-label="NP Originali Nino, početna"><Znak /></Link>
        <Pretraga />
        <div className="glava-desno">
          <button className="moj-broj" onClick={() => setOtvoren(true)}>
            <Ikona ime="tag" vel={19} />
            {ima ? <span>Vaš broj <b>{[mj.o, mj.b].filter(Boolean).join(' · ')}</b></span> : <span>Vaš broj</span>}
          </button>
          <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, komada: ${broj}`}>
            <Ikona ime="torba" vel={22} />{broj > 0 && <span className="znacka">{broj}</span>}
          </button>
        </div>
      </div>
      <nav className="odjeli omot" aria-label="Odjeli">
        {odjeli.filter((o) => o.s !== 'kuca' && o.s !== 'ves').map((o) => <NavLink key={o.s} to={'/odjel/' + o.s}>{o.n}</NavLink>)}
      </nav>
      <dialog ref={d} className="ladica lijevo" onClose={() => setMeni(false)} onClick={(e) => e.target === d.current && setMeni(false)} aria-label="Meni">
        <div className="ladica-glava"><Znak /><button className="ikona-dugme" onClick={() => setMeni(false)} aria-label="Zatvori meni"><Ikona ime="x" /></button></div>
        <Pretraga onIzaberi={() => setMeni(false)} />
        <ul className="mob-nav">
          {[['/sve', 'Cijela ponuda', k?.artikli.length], ...odjeli.map((o) => ['/odjel/' + o.s, o.n, o.k]), ['/brendovi', 'Brendovi', k?.brendovi.length]].map(([to, n, b]) => (
            <li key={to}><Link to={to} onClick={() => setMeni(false)}>{n}<small>{b}</small></Link></li>
          ))}
        </ul>
      </dialog>
    </header>
  )
}
