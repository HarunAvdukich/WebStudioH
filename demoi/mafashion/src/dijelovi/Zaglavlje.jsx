import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Znak from './Znak.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, trazi, slika, km } from '../podaci.js'

const NAV = [['/muske', 'Muške'], ['/zenske', 'Ženske'], ['/model/tn', 'Air Max TN'], ['/model/9060', 'New Balance 9060'], ['/model/shox', 'Shox TL'], ['/model/ugg', 'UGG']]

function Pretraga({ onIzaberi }) {
  const k = useKatalog()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [otv, setOtv] = useState(false)
  const pr = k && q.trim().length > 1 ? trazi(k, q).slice(0, 6) : []
  function posalji(e) {
    e.preventDefault()
    if (!q.trim()) return
    setOtv(false); onIzaberi?.()
    nav('/pretraga?q=' + encodeURIComponent(q.trim()))
  }
  return (
    <form className="pretraga" role="search" onSubmit={posalji} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOtv(false)}>
      <Ikona ime="trazi" vel={18} />
      <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOtv(true) }} onFocus={() => setOtv(true)} placeholder="Model ili boja, npr. TN Triple Black" aria-label="Pretraga patika" />
      {otv && pr.length > 0 && (
        <ul className="prijedlozi">
          {pr.map((a) => (
            <li key={a.id}>
              <Link to={'/patike/' + a.s} onClick={() => { setOtv(false); setQ(''); onIzaberi?.() }}>
                <img src={slika(a.img, 'sm')} alt="" /><span><b>{a.n}</b><small>{a.cw}</small></span><em>{km(a.c)}</em>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default function Zaglavlje() {
  const { broj, setOtvorena } = useKorpa()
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

  return (
    <header className="zaglavlje">
      <div className="traka">
        <p><Ikona ime="kutija" vel={15} />Originalna kutija i tag</p>
        <p><Ikona ime="sat" vel={15} />Naručeno do 13 h, šaljemo isti dan</p>
        <p><Ikona ime="oko" vel={15} />Paket otvarate pre plaćanja</p>
      </div>
      <div className="glava omot">
        <button className="ikona-dugme samo-mob" onClick={() => setMeni(true)} aria-label="Otvori meni"><Ikona ime="meni" vel={22} /></button>
        <nav className="glavni-nav" aria-label="Glavni meni">
          {NAV.slice(0, 4).map(([to, n]) => <NavLink key={to} to={to}>{n.replace('New Balance ', '')}</NavLink>)}
          <NavLink to="/model/ugg">UGG</NavLink>
        </nav>
        <Link to="/" className="logo-link" aria-label="M&A Fashion, početna"><Znak /></Link>
        <div className="glava-desno">
          <Pretraga />
          <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} artikala`}>
            <Ikona ime="torba" vel={22} />{broj > 0 && <span className="znacka">{broj}</span>}
          </button>
        </div>
      </div>

      <dialog ref={d} className="ladica lijevo" onClose={() => setMeni(false)} onClick={(e) => e.target === d.current && setMeni(false)} aria-label="Meni">
        <div className="ladica-glava"><Znak mali /><button className="ikona-dugme" onClick={() => setMeni(false)} aria-label="Zatvori meni"><Ikona ime="x" /></button></div>
        <Pretraga onIzaberi={() => setMeni(false)} />
        <ul className="mob-nav">
          {[...NAV, ['/model/scorpion', 'Air Max Scorpion'], ['/sve', 'Svi modeli']].map(([to, n]) => <li key={to}><Link to={to}>{n}<Ikona ime="desno" vel={18} /></Link></li>)}
        </ul>
      </dialog>
    </header>
  )
}
