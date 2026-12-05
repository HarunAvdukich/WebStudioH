import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useVozilo } from '../vozilo.jsx'
import { useKatalog, trazi, slika, km, cijena, vozilaKratko, imeVozila } from '../podaci.js'
import BiracVozila from './BiracVozila.jsx'

// Znak ABROL: narandžasta korpa sa njihovog logotipa i riječ ABROL.
export function Znak({ svijetli = false }) {
  return (
    <Link to="/" className={'znak' + (svijetli ? ' svijetli' : '')} aria-label="ABROL autodijelovi, početna">
      <svg className="znak-korpa" viewBox="0 0 40 32" aria-hidden="true"><path d="M2 4h6l4.2 17.5a2 2 0 0 0 2 1.5h17.6a2 2 0 0 0 1.9-1.4L38 9H10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 14h20M15.5 18.5h16.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="15" cy="28" r="2.6" fill="currentColor"/><circle cx="30" cy="28" r="2.6" fill="currentColor"/></svg>
      <span className="znak-tekst"><span className="znak-zaki">ABROL</span><span className="znak-mobil">autodijelovi</span></span>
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
  const rez = k && q.trim().length > 1 ? trazi(k, q, 60) : []
  const prikaz = rez.slice(0, 6)

  useEffect(() => {
    const klik = (e) => { if (!kutija.current?.contains(e.target)) setOtv(false) }
    document.addEventListener('pointerdown', klik)
    return () => document.removeEventListener('pointerdown', klik)
  }, [])
  useEffect(() => setAkt(-1), [q])

  function posalji(e) {
    e.preventDefault()
    if (akt >= 0 && prikaz[akt]) nav('/artikal/' + prikaz[akt].s)
    else if (q.trim()) nav('/dijelovi?q=' + encodeURIComponent(q.trim()))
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
      <label className="sr" htmlFor="trazi-polje">Pretraga dijelova</label>
      <input id="trazi-polje" type="search" value={q} autoComplete="off" placeholder="Naziv dijela, model ili kataloški broj"
        onChange={(e) => { setQ(e.target.value); setOtv(true) }} onFocus={() => setOtv(true)} onKeyDown={tipke}
        role="combobox" aria-expanded={otv && q.trim().length > 1} aria-controls="trazi-lista" aria-activedescendant={akt >= 0 ? 'tr-' + akt : undefined} />
      <button type="submit" className="trazi-dugme">Traži</button>
      {otv && q.trim().length > 1 && (
        <div className="trazi-lista" id="trazi-lista" role="listbox">
          {prikaz.map((a, i) => (
            <Link key={a.id} id={'tr-' + i} role="option" aria-selected={i === akt} className={i === akt ? 'akt' : ''} to={'/artikal/' + a.s} onClick={() => { setOtv(false); onIdi?.() }}>
              <span className="mini-sl"><img src={slika(a.img)} alt="" loading="lazy" /></span>
              <span><b>{a.n}</b><small>{vozilaKratko(k, a, 2) || k.imePod[a.k]}</small></span>
              <em>{cijena(a)}</em>
            </Link>
          ))}
          {!rez.length && <p className="trazi-nema">Nema dijela za „{q}”. Pošaljite nam upit, provjerimo kod dobavljača.</p>}
          {rez.length > 6 && (
            <Link className="trazi-svi" to={'/dijelovi?q=' + encodeURIComponent(q.trim())} onClick={() => { setOtv(false); onIdi?.() }}>
              Svi rezultati ({rez.length === 60 ? '60+' : rez.length}) <Ikona ime="strelica" vel={16} />
            </Link>
          )}
        </div>
      )}
    </form>
  )
}

function MojeVozilo() {
  const k = useKatalog()
  const { voz, setVoz } = useVozilo()
  const d = useRef(null)
  const ime = imeVozila(k, voz)
  return (
    <>
      <button className={'vozilo-dugme' + (voz ? ' izabrano' : '')} onClick={() => d.current?.showModal()} aria-haspopup="dialog">
        <Ikona ime="auto" vel={22} />
        <span><small>{voz ? 'Moje vozilo' : 'Odaberite vozilo'}</small><b>{ime || 'Sva vozila'}</b></span>
      </button>
      <dialog ref={d} className="prozor" onClick={(e) => e.target === d.current && d.current.close()} aria-labelledby="mv-n">
        <div className="prozor-glava">
          <h2 id="mv-n">Moje vozilo</h2>
          <button className="ikona-dugme" onClick={() => d.current.close()} aria-label="Zatvori"><Ikona ime="x" /></button>
        </div>
        <p className="prozor-uvod">Izaberite vozilo i u katalogu vidite samo dijelove koji mu odgovaraju. Izbor pamtimo na ovom uređaju.</p>
        <BiracVozila id="mv" kompaktno onIzbor={() => d.current.close()} />
        {voz && <button className="link-dugme" onClick={() => { setVoz(null); d.current.close() }}>Ukloni vozilo ({ime})</button>}
      </dialog>
    </>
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
          <span><Ikona ime="poruka" vel={15} /> Na upit odgovaramo za par minuta</span>
          <span className="traka-sredina"><Ikona ime="sasija" vel={15} /> Provjera dijela po broju šasije</span>
          <span className="traka-desno"><Ikona ime="lokacija" vel={15} /> Mostar · na PIK-u od 2021.</span>
        </div>
      </div>
      <div className="omot glava">
        <button className="ikona-dugme meni-dugme" aria-label={meni ? 'Zatvori meni' : 'Otvori meni'} aria-expanded={meni} onClick={() => setMeni((m) => !m)}>
          <Ikona ime={meni ? 'x' : 'meni'} />
        </button>
        <Znak />
        <Trazilica />
        <MojeVozilo />
        <button className="korpa-dugme" onClick={() => setOtvorena(true)} aria-label={`Korpa, ${broj} artikala`}>
          <span className="korpa-ik"><Ikona ime="korpa" vel={22} />{broj > 0 && <span className="broj">{broj}</span>}</span>
          <span className="korpa-tekst"><small>Korpa</small><b>{km(ukupno) || '0 KM'}</b></span>
        </button>
      </div>
      <nav className={'kat-nav' + (meni ? ' otvoren' : '')} aria-label="Kategorije">
        <div className="omot kat-red">
          {(k?.kategorije || PRIVREMENO).map((g) => (
            <div className="kat-stavka" key={g.s}>
              <NavLink to={'/kategorija/' + g.s}>{KRATKO[g.s] || g.n}{g.broj ? <small>{g.broj}</small> : null}</NavLink>
              {g.pod?.length > 1 && (
                <div className="kat-pad">
                  {g.pod.slice(0, 12).map((p) => (
                    <Link key={p.id} to={`/kategorija/${g.s}?pod=${p.id}`}>{p.n}<small>{p.broj}</small></Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link to="/#sasija" className="kat-servis"><Ikona ime="sasija" vel={16} /> Upit po šasiji</Link>
        </div>
      </nav>
    </header>
  )
}

const KRATKO = { svjetla: 'Farovi i štopke', ovjes: 'Amortizeri', kvacilo: 'Kvačilo', kocnice: 'Kočnice', karoserija: 'Karoserija', motor: 'Motor', servis: 'Filteri i ulja', kamioni: 'Kamioni', vozila: 'Po modelu', ostalo: 'Ostalo' }
const PRIVREMENO = ['svjetla', 'ovjes', 'kvacilo', 'kocnice', 'karoserija', 'motor', 'servis', 'kamioni', 'vozila', 'ostalo'].map((s) => ({ s, n: KRATKO[s] }))
