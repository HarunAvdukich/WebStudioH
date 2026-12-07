import { Link } from 'react-router-dom'
import { useKatalog, BAZA, tisuce } from '../podaci.js'
import { FIRMA, whatsapp, viber } from '../firma.js'
import { WhatsApp } from '../ikone.jsx'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="sirina stupci">
        <div>
          <img src={BAZA + 'slike/logo-zuti.webp'} alt="AUTODOM" width="168" height="25" loading="lazy" />
          <p>Autodijelovi, karoserija i oprema. {FIRMA.grad}.</p>
        </div>
        <div>
          <h2>Dijelovi</h2>
          <ul>{k?.odjeli.map((o) => <li key={o.s}><Link to={`/dijelovi?odjel=${o.s}`}>{o.n}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Kontakt</h2>
          <ul>
            <li><a href={`tel:${FIRMA.mobitelTel}`}>{FIRMA.mobitel}</a> (mobitel, Viber, WhatsApp)</li>
            <li><a href={`tel:${FIRMA.fiksniTel}`}>{FIRMA.fiksni}</a> (fiksni)</li>
            <li><a href={`https://instagram.com/${FIRMA.instagram}`} target="_blank" rel="noopener">Instagram {FIRMA.instagram}</a></li>
            <li>{FIRMA.radnoVrijeme}</li>
          </ul>
        </div>
        <div className="brzo">
          <h2>Pošaljite upit</h2>
          <a className="dugme wa" href={whatsapp('Poštovani, tražim dio za svoje vozilo: ')} target="_blank" rel="noopener"><WhatsApp /> WhatsApp</a>
          <a className="dugme obris" href={viber()}>Viber</a>
        </div>
      </div>
      <div className="sirina dno">
        <p>Skica web shopa: {k ? tisuce(k.ukupno) : ''} artikala iz AUTODOM ponude na PIK-u{k ? `, od njih ${tisuce(k.naPiku)}` : ''}. U finalnoj verziji mogu biti svi. Narudžbe iz skice se ne šalju.</p>
        <p><a href="https://hunar.ba" target="_blank" rel="noopener">Izradio Hunar</a></p>
      </div>
    </footer>
  )
}
