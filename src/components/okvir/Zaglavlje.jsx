import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import Jezik from './Jezik.jsx'
import SkicaLink from './SkicaLink.jsx'
import BrojTelefona from './BrojTelefona.jsx'
import { useOkvir } from '../../lib/useOkvir.js'
import { smjerZaglavlja } from '../../lib/pokreti/racun.js'
import { glatko } from '../../lib/glatkiSkrol.js'

// Isto zaglavlje na svim stranicama, i na početnoj: znak, meni, BS/EN i broj telefona.
// Skloni se dok se skrola dolje, vrati se gore. Do 1100 px meni je ploča ispod zaglavlja.
export default function Zaglavlje() {
  const { pathname } = useLocation()
  const { meni, okvir } = useOkvir()
  const [otvoren, setOtvoren] = useState(false)
  const [skriveno, setSkriveno] = useState(false)
  const zaglavlje = useRef(null)
  const dugme = useRef(null)

  useEffect(() => setOtvoren(false), [pathname])

  useEffect(() => {
    let prije = window.scrollY
    const naSkrol = () => {
      const y = window.scrollY
      const s = smjerZaglavlja(prije, y)
      prije = y
      if (s) setSkriveno(s === 'skrij')
    }
    window.addEventListener('scroll', naSkrol, { passive: true })
    return () => window.removeEventListener('scroll', naSkrol)
  }, [])

  useEffect(() => {
    if (!otvoren) return undefined
    const html = document.documentElement
    const naTipku = (e) => {
      if (e.key !== 'Escape') return
      setOtvoren(false)
      dugme.current?.focus()
    }
    // Dodir ili fokus van zaglavlja zatvara meni (potamnjena stranica ispod menija je dio
    // zaglavlja, pa je cilj ono samo), a prozor širi od 1100 px meni više nema.
    const van = (e) => {
      const z = zaglavlje.current
      if (e.target === z || !z?.contains(e.target)) setOtvoren(false)
    }
    const siroko = window.matchMedia('(min-width: 1101px)')
    const naSirinu = () => setOtvoren(false)
    html.classList.add('ok-meni-otvoren')
    glatko.lenis?.stop()
    document.addEventListener('keydown', naTipku)
    document.addEventListener('pointerdown', van)
    document.addEventListener('focusin', van)
    siroko.addEventListener('change', naSirinu)
    return () => {
      html.classList.remove('ok-meni-otvoren')
      glatko.lenis?.start()
      document.removeEventListener('keydown', naTipku)
      document.removeEventListener('pointerdown', van)
      document.removeEventListener('focusin', van)
      siroko.removeEventListener('change', naSirinu)
    }
  }, [otvoren])

  const klase = ['ok-zaglavlje']
  if (otvoren) klase.push('je-otvoreno')
  else if (skriveno) klase.push('je-skriveno')

  const aktivno = ({ isActive }) => (isActive ? 'je-aktivno' : undefined)
  return (
    <header ref={zaglavlje} className={klase.join(' ')} onFocus={() => setSkriveno(false)}>
      <div className="ok-sirina ok-zaglavlje__red">
        <Link className="ok-logo" to={okvir.pocetna} aria-label={okvir.logo}><Logo /></Link>
        <nav className="ok-meni-red" aria-label={okvir.glavniMeni}>
          {meni.map((m) => <NavLink key={m.put} to={m.put} className={aktivno}>{m.naziv}</NavLink>)}
        </nav>
        <div className="ok-zaglavlje__desno">
          <Jezik />
          <BrojTelefona className="ok-tel" ikona />
          <button
            ref={dugme}
            type="button"
            className="ok-otvori"
            aria-expanded={otvoren}
            aria-controls="ok-meni"
            aria-label={otvoren ? okvir.zatvoriMeni : okvir.otvoriMeni}
            onClick={() => setOtvoren((o) => !o)}
          >
            <i /><i /><i />
          </button>
        </div>
      </div>
      <nav id="ok-meni" className="ok-meni" aria-label={okvir.meniTelefon} hidden={!otvoren}>
        {meni.filter((m) => m.put !== okvir.skica.link).map((m) => (
          <NavLink key={m.put} to={m.put} className={aktivno} onClick={() => setOtvoren(false)}>{m.naziv}</NavLink>
        ))}
        <div className="ok-meni__dugmad">
          <SkicaLink className="ok-dugme" onClick={() => setOtvoren(false)} />
          <BrojTelefona className="ok-dugme ok-dugme--obrub" ikona />
        </div>
      </nav>
    </header>
  )
}
