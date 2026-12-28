import { Link } from 'react-router-dom'
import { useOkvir } from '../../lib/useOkvir.js'
import Logo from './Logo.jsx'
import Jezik from './Jezik.jsx'
import TekstOkoZnaka from './TekstOkoZnaka.jsx'
import BrojTelefona from './BrojTelefona.jsx'
import ViberLink from './ViberLink.jsx'
import { naVrh } from '../../lib/glatkiSkrol.js'

// Isto podnožje na svim stranicama, i na početnoj. Na velikom ekranu uz njega stoji znak sa
// tekstom oko slova, a na telefonu samo logo, da podnožje bude kratko.
export default function Podnozje() {
  const { whatsappLink, okvir } = useOkvir()
  const { podnozje } = okvir
  return (
    <footer className="ok-podnozje">
      <div className="ok-sirina">
        <div className="ok-podnozje__mreza">
          <div className="ok-podnozje__o">
            <TekstOkoZnaka />
            <Link className="ok-logo" to={okvir.pocetna} aria-label={okvir.logo}><Logo /></Link>
            <p>{podnozje.opis} {podnozje.ko}</p>
          </div>
          <nav className="ok-podnozje__meni" aria-label={okvir.podnozjeMeni}>
            {podnozje.stupci.map((s) => (
              <div key={s.ime}>
                <h2>{s.ime}</h2>
                <ul>{s.linkovi.map((l) => <li key={l.put}><Link to={l.put}>{l.naziv}</Link></li>)}</ul>
              </div>
            ))}
          </nav>
          <div className="ok-podnozje__kontakt">
            <h2>{podnozje.kontakt}</h2>
            <ul>
              <li><a href={whatsappLink} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><ViberLink>Viber</ViberLink></li>
              <li><BrojTelefona className="ok-broj" /></li>
              <li><a href={`mailto:${okvir.email}`}>{okvir.email}</a></li>
            </ul>
            <p>{podnozje.vrijeme}</p>
          </div>
        </div>
        <div className="ok-podnozje__dno">
          <p>© 2026 Hunar <Link to={okvir.privatnost.put}>{okvir.privatnost.naziv}</Link></p>
          <button type="button" className="ok-podnozje__vrh" onClick={naVrh}>
            <span>{okvir.nazadNaVrh}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </button>
          <Jezik />
        </div>
      </div>
    </footer>
  )
}
