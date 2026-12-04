import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, trazi, slika, km, naziv, jedanPoVarijanti } from '../podaci.js'

export function Znak() {
  return (
    <Link to="/" className="znak" aria-label="DELLSHOP, početna">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path d="M9 8h6.5a8 8 0 0 1 0 16H9z" fill="none" stroke="var(--lime)" strokeWidth="3.2" />
        <circle cx="24.5" cy="22.5" r="2.4" fill="var(--lime)" />
      </svg>
      <span><b>DeLL</b>shop</span>
    </Link>
  )
}

function Trazilica({ onIdi }) {
  const k = useKatalog()
  const [q, setQ] = useState('')
  const [otv, setOtv] = useState(false)
  const [akt, setAkt] = useState(-1)
  const nav = useNavigate()
  const kutija = useRef(null)
  const rez = k && q.trim().length > 1 ? jedanPoVarijanti(trazi(k, q, 60)) : []
  const prikaz = rez.slice(0, 6)

  useEffect(() => {
    const klik = (e) => { if (!kutija.current?.contains(e.target)) setOtv(false) }
    document.addEventListener('pointerdown', klik)
    return () => document.removeEventListener('pointerdown', klik)
  }, [])
  useEffect(() => setAkt(-1), [q])

  function posalji(e) {
    e.preventDefault()
    if (akt >= 0 && prikaz[akt]) { nav('/artikal/' + prikaz[akt].s) } else if (q.trim()) nav('/pretraga?q=' + encodeURIComponent(q.trim()))
    setOtv(false); onIdi?.()
  }
  function tipke(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAkt((a) => Math.min(a + 1, prikaz.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setAkt((a) => Math.max(a - 1, -1)) }
    if (e.key === 'Escape') setOtv(false)
  }

  return (
    <form className="trazi" role="search" onSubmit={posalji} ref={kutija}>
      <Ikona ime="trazi" vel={19} />
      <label className="sr" htmlFor="trazi-polje">Pretraga artikala</label>
      <input id="trazi-polje" type="search" value={q} autoComplete="off" placeholder="Traži među preko 2.000 artikala: iPhone 17, CF259A, usisivač…"
        onChange={(e) => { setQ(e.target.value); setOtv(true) }} onFocus={() => setOtv(true)} onKeyDown={tipke}
        role="combobox" aria-expanded={otv && q.trim().length > 1} aria-controls="trazi-lista" aria-activedescendant={akt >= 0 ? 'tr-' + akt : undefined} />
      <button type="submit" className="trazi-dugme">Traži</button>
      {otv && q.trim().length > 1 && (
        <div className="trazi-lista" id="trazi-lista" role="listbox">
          {prikaz.map((a, i) => (
            <Link key={a.id} id={'tr-' + i} role="option" aria-selected={i === akt} className={i === akt ? 'akt' : ''} to={'/artikal/' + a.s} onClick={() => { setOtv(false); onIdi?.() }}>
              <span className="mini-sl"><img src={slika(a.img)} alt="" loading="lazy" /></span>
              <span><b>{naziv(a)}</b><small>{k.imePod[a.k]}</small></span>
              <em>{km(a.c)}</em>
            </Link>
          ))}
          {!rez.length && <p className="trazi-nema">Nema artikla za „{q}”. Probajte kraće, npr. samo model.</p>}
          {rez.length > 6 && (
            <Link className="trazi-svi" to={'/pretraga?q=' + encodeURIComponent(q.trim())} onClick={() => { setOtv(false); onIdi?.() }}>
              Svi rezultati ({rez.length === 60 ? '60+' : rez.length}) <Ikona ime="strelica" vel={16} />
            </Link>
          )}
        </div>
      )}
    </form>
  )
}

export default function Zaglavlje() {
  const k = useKatalog()
  const { broj, ukupno, setOtvorena } = useKorpa()
  const [meni, setMeni] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setMeni(false), [pathname])
  useEffect(() => {
    document.body.classList.toggle('zakljucano', meni)
    const esc = (e) => e.key === 'Escape' && setMeni(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [meni])

  return (
    <header className="zaglavlje">
      <div className="traka">
        <div className="omot traka-red">
          <span><Ikona ime="kamion" vel={15} /> Šaljemo BH Poštom na cijelu BiH</span>
          <span className="traka-sredina"><Ikona ime="novac" vel={15} /> Plaćate kad paket stigne</span>
          <span className="traka-desno"><Ikona ime="lokacija" vel={15} /> Vitez · na OLX-u od 2014.</span>
        </div>
      </div>
      <div className="omot glava">
        <button className="ikona-dugme meni-dugme" aria-label={meni ? 'Zatvori meni' : 'Otvori meni'} aria-expanded={meni} onClick={() => setMeni((m) => !m)}>
          <Ikona ime={meni ? 'x' : 'meni'} />
        </button>
        <Znak />
        <Trazilica />
        <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} artikala`}>
          <span className="korpa-ik"><Ikona ime="korpa" vel={22} />{broj > 0 && <span className="broj">{broj}</span>}</span>
          <span className="korpa-tekst"><small>Korpa</small><b>{km(ukupno) || '0 KM'}</b></span>
        </button>
      </div>
      <nav className={'kat-nav' + (meni ? ' otvoren' : '')} aria-label="Kategorije">
        <div className="omot kat-red">
          {(k?.kategorije || PRIVREMENO).map((g) => (
            <div className="kat-stavka" key={g.s}>
              <NavLink to={'/kategorija/' + g.s}>{g.n}{g.broj ? <small>{g.broj}</small> : null}</NavLink>
              {g.pod && (
                <div className="kat-pad">
                  {g.pod.slice(0, 12).map((p) => (
                    <Link key={p.id} to={`/kategorija/${g.s}?pod=${p.id}`}>{p.n}<small>{p.broj}</small></Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <NavLink to="/kategorija/mobiteli?stanje=polovno" className="kat-polovni">Polovni iPhone</NavLink>
        </div>
      </nav>
    </header>
  )
}

const PRIVREMENO = [
  { s: 'mobiteli', n: 'Mobiteli i satovi' }, { s: 'racunari', n: 'Laptopi i računari' }, { s: 'mreza', n: 'Mreža i nadzor' },
  { s: 'toneri', n: 'Toneri i tinte' }, { s: 'tv', n: 'TV i kuhinja' }, { s: 'dom', n: 'Dom i klima' }, { s: 'biznis', n: 'Za radnje i ugostitelje' },
]
