import { Link } from 'react-router-dom'
import { FIRMA, whatsapp } from '../firma.js'
import { Telefon, WhatsApp, Pin, Sat } from '../ikone.jsx'
import { useKatalog, tisuce } from '../podaci.js'
import Logo from './Logo.jsx'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="sirina podnozje-u">
        <div className="pod-firma">
          <Logo velik />
          <p>Novi rezervni dijelovi za skutere, motocikle, quadove i cross motore. Registrovani trgovac na PIK.ba, Platinum shop.</p>
          <a className="dugme zuto" href={whatsapp('Zdravo, treba mi dio za moj skuter.')} target="_blank" rel="noopener"><WhatsApp /> Pišite na WhatsApp</a>
        </div>
        <ul className="pod-kontakt">
          <li><Pin /><span>{FIRMA.grad}, lično preuzimanje</span></li>
          <li><Telefon /><a href={`tel:${FIRMA.mobitelTel}`}>{FIRMA.mobitel}</a></li>
          <li><Sat /><span>{FIRMA.radnoVrijeme}</span></li>
        </ul>
        <nav className="pod-odjeli" aria-label="Sistemi vozila">
          <h2>Dijelovi po sistemu</h2>
          {k?.odjeli.map((o) => <Link key={o.s} to={`/katalog?odjel=${o.s}`}>{o.n}</Link>)}
        </nav>
      </div>
      <p className="sirina pod-skica">Ovo je skica web shopa koju je izradio <a href="https://hunar.ba" rel="noopener">Hunar</a>.{k ? ` Prikazano je ${tisuce(k.ukupno)} od ${tisuce(k.naPiku)} oglasa sa MOTOSHOP_MS PIK trgovine (15. 12. 2026), cijene i slike su njihove.` : ''} Ostalo je probno.</p>
    </footer>
  )
}
