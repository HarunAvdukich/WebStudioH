import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, trazi, slika, km } from '../podaci.js'

export function Znak({ svijetli = false }) {
  return (
    <Link to="/" className={'znak' + (svijetli ? ' svijetli' : '')} aria-label="Auto Bečarević, početna">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="9" fill="currentColor" className="znak-pod" />
        <circle cx="20" cy="20" r="12.5" fill="none" stroke="#F5C400" strokeWidth="5" strokeDasharray="4.2 2.35" />
        <circle cx="20" cy="20" r="5" fill="#F5C400" />
      </svg>
      <span className="znak-tekst"><b>Auto Bečarević</b><small>Gume · Felge · Akumulatori</small></span>
    </Link>
  )
}

const NAV = [['/gume', 'Gume'], ['/felge', 'Felge'], ['/akumulatori', 'Akumulatori'], ['/servis', 'Kočnice i servis']]

function Pretraga({ onGotovo }) {
  const k = useKatalog()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [otv, setOtv] = useState(false)
  const pred = k && q.trim().length >= 2 ? trazi(k, q).slice(0, 6) : []
  function posalji(e) {
    e.preventDefault()
    if (!q.trim()) return
    setOtv(false); onGotovo?.()
    nav('/pretraga?q=' + encodeURIComponent(q.trim()))
  }
  return (
    <form className="pretraga" role="search" onSubmit={posalji} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOtv(false) }}>
      <Ikona ime="trazi" vel={19} />
      <label className="vidljivo-skriveno" htmlFor="pretraga-polje">Pretraga</label>
      <input id="pretraga-polje" type="search" value={q} onChange={(e) => { setQ(e.target.value); setOtv(true) }} onFocus={() => setOtv(true)}
        placeholder="205/55 R16, Michelin, 5x112, 74 Ah…" autoComplete="off" enterKeyHint="search" />
      {otv && pred.length > 0 && (
        <ul className="pretraga-lista">
          {pred.map((a) => (
            <li key={a.id}>
              <Link to={'/artikal/' + a.s} onClick={() => { setOtv(false); setQ(''); onGotovo?.() }}>
                <img src={slika(a.img)} alt="" />
                <span><b>{a.d || a.n}</b><small>{a.d ? a.n : ''}</small></span>
                <em>{km(a.c)}</em>
              </Link>
            </li>
          ))}
          <li className="pretraga-sve"><button type="submit">Svi rezultati za „{q.trim()}” <Ikona ime="strelica" vel={16} /></button></li>
        </ul>
      )}
    </form>
  )
}

export default function Zaglavlje() {
  const k = useKatalog()
  const { broj, ukupno, setOtvorena } = useKorpa()
  const [meni, setMeni] = useState(false)
  const { pathname } = useLocation()
  const d = useRef(null)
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
        <div className="omot traka-red">
          <span><Ikona ime="kamion" vel={16} />Dostava na cijelu BiH</span>
          <span><Ikona ime="novac" vel={16} />Plaćanje pouzećem ili karticom</span>
          <span className="sakrij-usko"><Ikona ime="lokacija" vel={16} />Preuzimanje u Gračanici</span>
        </div>
      </div>
      <div className="omot glava">
        <button className="ikona-dugme samo-usko" onClick={() => setMeni(true)} aria-label="Otvori meni" aria-expanded={meni}><Ikona ime="meni" /></button>
        <Znak />
        <Pretraga />
        <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} artikala`}>
          <span className="korpa-ikona"><Ikona ime="korpa" vel={22} />{broj > 0 && <i>{broj}</i>}</span>
          <span className="sakrij-usko"><small>Korpa</small><b>{km(ukupno)}</b></span>
        </button>
      </div>
      <nav className="omot glavni-meni" aria-label="Odjeli">
        {NAV.map(([to, n]) => (
          <NavLink key={to} to={to}>{n}{k && <small>{k.odjel[to.slice(1)]?.broj}</small>}</NavLink>
        ))}
        <Link to="/#kako-citati" className="meni-pomoc">Kako pročitati oznaku gume</Link>
      </nav>
      <dialog ref={d} className="meni-ladica" onClose={() => setMeni(false)} onClick={(e) => e.target === d.current && setMeni(false)} aria-label="Meni">
        <div className="ladica-glava">
          <Znak />
          <button className="ikona-dugme" onClick={() => setMeni(false)} aria-label="Zatvori meni"><Ikona ime="x" /></button>
        </div>
        <Pretraga onGotovo={() => setMeni(false)} />
        <nav aria-label="Odjeli na telefonu">
          {NAV.map(([to, n]) => <NavLink key={to} to={to}>{n}<small>{k?.odjel[to.slice(1)]?.broj}</small><Ikona ime="desno" vel={18} /></NavLink>)}
        </nav>
      </dialog>
    </header>
  )
}
