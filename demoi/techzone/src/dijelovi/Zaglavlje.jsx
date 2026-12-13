import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Veza from './Veza.jsx'
import { useStanje } from '../stanje.jsx'
import { useKatalog } from '../podaci.js'
import { FIRMA } from '../firma.js'
import { Trazi, Korpa, Srce, Znak, IKONE_ODJELA, Dolje, Telefon } from '../ikone.jsx'

export default function Zaglavlje() {
  const k = useKatalog()
  const { broj, udarac, setLadica, setTrazilica, korpaRef, fav } = useStanje()
  const [sakriveno, setSakriveno] = useState(false)
  const [odmaknuto, setOdmaknuto] = useState(false)
  const [mega, setMega] = useState(false)
  const { pathname } = useLocation()
  const zadnji = useRef(0)

  // Zaglavlje se sakrije pri skrolu dolje, a vrati pri skrolu gore.
  useEffect(() => {
    const na = () => {
      const y = window.scrollY
      setOdmaknuto(y > 8)
      setSakriveno(y > 320 && y > zadnji.current + 4)
      if (y < zadnji.current - 4) setSakriveno(false)
      zadnji.current = y
    }
    window.addEventListener('scroll', na, { passive: true })
    return () => window.removeEventListener('scroll', na)
  }, [])
  useEffect(() => { setMega(false) }, [pathname])

  return (
    <>
      <div className="traka">
        <p>
          <b>Probna skica</b> koju je Hunar napravio za TechZone: {k ? `${k.meta.uzorak} od ${FIRMA.ukupnoNaPiku.toLocaleString('de-DE')}` : '…'} artikala sa PIK-a
        </p>
        <p className="traka__desno">Novo i sa garancijom · dostava {FIRMA.dostava} · <a href={`tel:${FIRMA.telefonLink}`}>{FIRMA.telefon}</a></p>
      </div>
      <header className={`zagl${sakriveno ? ' zagl--skriveno' : ''}${odmaknuto ? ' zagl--spusteno' : ''}`}>
        <div className="zagl__red">
          <Veza to="/" className="logo" aria-label="TechZone, početna">
            <Znak velicina={34} />
            <span className="logo__ime">Tech<b>Zone</b></span>
          </Veza>

          <nav className="zagl__nav" aria-label="Glavni meni" onMouseLeave={() => setMega(false)}>
            <button type="button" className={`zagl__mega-dugme${mega ? ' otvoreno' : ''}`} aria-expanded={mega} onClick={() => setMega((m) => !m)} onMouseEnter={() => setMega(true)}>
              Odjeli <Dolje />
            </button>
            <NavLink to="/prodavnica" end onMouseEnter={() => setMega(false)}>Sve</NavLink>
            <NavLink to="/prodavnica?odjel=komponente" onMouseEnter={() => setMega(false)}>Komponente</NavLink>
            <NavLink to="/prodavnica?odjel=gaming" onMouseEnter={() => setMega(false)}>Gaming</NavLink>
            <NavLink to="/prodavnica?odjel=sigurnost" onMouseEnter={() => setMega(false)}>Nadzor</NavLink>
            {mega && k && (
              <div className="mega" role="menu">
                {k.odjeli.map((o) => {
                  const Ikona = IKONE_ODJELA[o.s]
                  return (
                    <Veza key={o.s} to={`/prodavnica?odjel=${o.s}`} className="mega__stavka" role="menuitem">
                      <span className="mega__ikona">{Ikona && <Ikona />}</span>
                      <span><b>{o.n}</b><small>{o.o}</small></span>
                    </Veza>
                  )
                })}
              </div>
            )}
          </nav>

          <button type="button" className="zagl__trazi" onClick={() => setTrazilica(true)} aria-label="Pretraži artikle">
            <Trazi />
            <span>Pretražite artikle</span>
            <kbd>Ctrl K</kbd>
          </button>

          <div className="zagl__alati">
            <a className="zagl__tel" href={`tel:${FIRMA.telefonLink}`} aria-label={`Pozovite ${FIRMA.telefon}`}><Telefon /><span>{FIRMA.telefon}</span></a>
            <Veza to="/prodavnica?omiljeno=1" className="ikona-dugme" aria-label={`Omiljeni artikli (${fav.length})`}>
              <Srce />{fav.length > 0 && <i className="znacka znacka--mala">{fav.length}</i>}
            </Veza>
            <button type="button" ref={korpaRef} className="ikona-dugme ikona-dugme--korpa" onClick={() => setLadica(true)} aria-label={`Korpa (${broj})`}>
              <Korpa />
              {broj > 0 && <i key={udarac} className="znacka">{broj}</i>}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
