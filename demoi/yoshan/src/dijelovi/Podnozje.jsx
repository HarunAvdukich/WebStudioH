import { Link } from 'react-router-dom'
import { FIRMA, whatsapp } from '../firma.js'
import { Telefon, Mail, WhatsApp, Pin, Sat } from '../ikone.jsx'
import { useKatalog } from '../podaci.js'
import Logo from './Logo.jsx'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="sirina podnozje-u">
        <div className="pod-firma">
          <Logo velik />
          <p>Mobiteli, računari, kućanski aparati i video nadzor za dom i firmu. Registrovani trgovac na PIK.ba.</p>
          <a className="dugme akc" href={whatsapp('Poštovani, zanima me ponuda.')} target="_blank" rel="noopener"><WhatsApp /> Pišite na WhatsApp</a>
        </div>
        <ul className="pod-kontakt">
          <li><Pin /><span>{FIRMA.adresa}, {FIRMA.grad}</span></li>
          <li><Telefon /><span><a href={`tel:${FIRMA.mobitelTel}`}>{FIRMA.mobitel}</a> · <a href={`tel:${FIRMA.mobitel2Tel}`}>{FIRMA.mobitel2}</a></span></li>
          <li><Mail /><a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a></li>
          <li><Sat /><span>{FIRMA.radnoVrijeme}</span></li>
        </ul>
        <nav className="pod-odjeli" aria-label="Odjeli">
          <h2>Odjeli</h2>
          {k?.odjeli.map((o) => <Link key={o.s} to={`/katalog?odjel=${o.s}`}>{o.n}</Link>)}
        </nav>
      </div>
      <p className="sirina pod-skica">Ovo je skica web shopa koju je izradio <a href="https://hunar.ba" rel="noopener">Hunar</a>. Artikli i cijene su sa YOSHAN-ove PIK trgovine (13. 12. 2026), a ostalo je probno.</p>
    </footer>
  )
}
