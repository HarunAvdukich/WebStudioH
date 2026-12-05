import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKatalog } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'
import { Znak } from './Zaglavlje.jsx'

export default function Podnozje() {
  const k = useKatalog()
  const { otvoriUpit } = useVozilo()
  return (
    <footer className="podnozje">
      <div className="omot podnozje-mreza">
        <div className="podnozje-o">
          <Znak svijetli />
          <p>Novi autodijelovi iz Mostara: farovi i štopke, amortizeri, kvačila, kočnice i dijelovi za kamione. Za dio koji ne vidite pošaljite vozilo ili broj šasije.</p>
          <button className="dugme dugme-crveno" onClick={() => otvoriUpit({})}><Ikona ime="poruka" vel={18} /> Pošaljite upit za dio</button>
        </div>
        <nav aria-label="Dijelovi">
          <h2>Dijelovi</h2>
          <ul>{(k?.kategorije || []).slice(0, 10).map((g) => <li key={g.s}><Link to={'/kategorija/' + g.s}>{g.n}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Kupovina">
          <h2>Kupovina</h2>
          <ul>
            <li><Link to="/dijelovi">Svi dijelovi</Link></li>
            <li><Link to="/kategorija/vozila">Dijelovi po modelu</Link></li>
            <li><Link to="/#sasija">Upit po broju šasije</Link></li>
            <li><Link to="/korpa">Korpa</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Radnja</h2>
          <ul className="podnozje-kontakt">
            <li><Ikona ime="lokacija" vel={18} /><span>Mostar, [ADRESA]</span></li>
            <li><Ikona ime="poruka" vel={18} /><span>Telefon i Viber: [TELEFON]</span></li>
            <li><Ikona ime="sat" vel={18} /><span>Radno vrijeme: [RADNO VRIJEME]</span></li>
            <li><Ikona ime="zvijezda" vel={18} /><span>Na PIK-u od 2021, 1.781 oglas</span></li>
          </ul>
        </div>
      </div>
      <div className="omot podnozje-dno">
        <span>© 2026 ABROL d.o.o., Mostar</span>
        <span>Skica web shopa: <a href="https://hunar.ba" target="_blank" rel="noopener">Hunar</a>. Artikli, slike i cijene su iz PIK trgovine ABROLdoo, 5. 12. 2026.</span>
      </div>
    </footer>
  )
}
