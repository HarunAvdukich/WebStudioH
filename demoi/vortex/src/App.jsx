import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Ikona } from './dijelovi/Zajednicko.jsx'
import { FIRMA, KATEGORIJE, proizvod } from './podaci.js'
import { useStanje } from './stanje.jsx'
import { slika } from './slike.js'

function Zaglavlje() {
  const { broj } = useStanje()
  const [meni, setMeni] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setMeni(false) }, [pathname])
  return (
    <header className="zaglavlje" onKeyDown={(e) => { if (e.key === 'Escape') setMeni(false) }}>
      <Link to="/" viewTransition className="etiketa" aria-label="Vortex namještaj, početna">
        <img src={slika('logo-natpis')} alt="VORTEX" width="800" height="180" />
      </Link>
      <button type="button" className="meni-dugme" aria-expanded={meni} aria-controls="meni" onClick={() => setMeni(!meni)}>
        <Ikona ime={meni ? 'zatvori' : 'meni'} v={24} /><span className="sr">Meni</span>
      </button>
      <nav id="meni" className={meni ? 'otvoren' : ''} aria-label="Glavni meni">
        {KATEGORIJE.map((k) => <NavLink key={k.id} to={`/ponuda/${k.id}`} viewTransition>{k.ime}</NavLink>)}
        <NavLink to="/slozi" viewTransition>Složite krevet</NavLink>
        <Link to="/#radionica">Showroom</Link>
      </nav>
      <NavLink to="/upit" viewTransition className="upit-dugme">
        <Ikona ime="upit" />Upit <b aria-label={`${broj} stavki`}>{broj}</b>
      </NavLink>
    </header>
  )
}

function Dodano() {
  const { dodano, zatvoriDodano } = useStanje()
  const t = useRef(0)
  const naUpitu = useLocation().pathname === '/upit'
  useEffect(() => {
    if (!dodano) return undefined
    t.current = setTimeout(zatvoriDodano, 5000)
    return () => clearTimeout(t.current)
  }, [dodano])
  return (
    <div className="dodano" role="status">
      {dodano && !naUpitu && (
        <div key={dodano.n}>
          <Ikona ime="kvacica" /><span><b>{dodano.ime}</b> je u upitu.</span>
          <Link to="/upit" viewTransition onClick={zatvoriDodano}>Pošaljite</Link>
          <button type="button" onClick={zatvoriDodano} aria-label="Zatvori"><Ikona ime="zatvori" v={16} /></button>
        </div>
      )}
    </div>
  )
}

function Podnozje() {
  return (
    <footer className="podnozje">
      <div>
        <span className="etiketa"><img src={slika('logo')} alt="VORTEX namještaj" width="980" height="244" loading="lazy" /></span>
        <p className="slogan">{FIRMA.slogan}</p>
      </div>
      <div>
        <p>{FIRMA.adresa}<br />{FIRMA.radno}</p>
        <p>{FIRMA.mobiteli.map((t) => <a key={t.e164} href={`tel:+${t.e164}`}>{t.prikaz}</a>)}</p>
      </div>
      <div>
        <p><a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a><br /><a href={FIRMA.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></p>
        <p className="sitno">Skica web shopa. Izradio <a href="https://hunar.ba" target="_blank" rel="noopener">Hunar</a>. Slike i opisi su iz kataloga 2026 i s Facebooka.</p>
      </div>
    </footer>
  )
}

function naslov(put) {
  const [, dio, id] = put.split('/')
  const ime = dio === 'proizvod' ? proizvod(id)?.ime
    : dio === 'ponuda' ? KATEGORIJE.find((k) => k.id === id)?.ime
      : { slozi: 'Složite svoj krevet', upit: 'Vaš upit' }[dio]
  return ime ? `${ime} · VORTEX namještaj` : 'VORTEX namještaj · Kreveti i madraci po mjeri · Tešanj'
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => { document.title = naslov(pathname) }, [pathname])
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
  }, [pathname, hash])
  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje />
      <main id="sadrzaj" tabIndex={-1}><Outlet /></main>
      <Podnozje />
      <Dodano />
      <ScrollRestoration />
    </>
  )
}
