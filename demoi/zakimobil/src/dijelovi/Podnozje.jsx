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
          <p>Autodijelovi i servis vozila u Brčkom. Dijelove šaljemo na cijelu BiH, a u radionici ih i ugradimo.</p>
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
            <li><Link to="/kategorija/felge">Felge i gume</Link></li>
            <li><Link to="/#servis">Servis i ugradnja</Link></li>
            <li><Link to="/korpa">Korpa</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Radnja</h2>
          <ul className="podnozje-kontakt">
            <li><Ikona ime="lokacija" vel={18} /><span>Brčko distrikt</span></li>
            <li><Ikona ime="kamion" vel={18} /><span>Dostava BH Poštom na cijelu BiH</span></li>
            <li><Ikona ime="kartica" vel={18} /><span>Kartica, pouzeće ili uplata</span></li>
            <li><Ikona ime="zvijezda" vel={18} /><span>105 pozitivnih ocjena na OLX-u</span></li>
          </ul>
        </div>
      </div>
      <div className="omot podnozje-dno">
        <span>© 2026 Zaki Mobil d.o.o.</span>
        <span>Skica web shopa: <a href="https://hunar.ba" target="_blank" rel="noopener">Hunar</a>. Artikli i cijene su iz OLX trgovine ZakiMobil, 5. 12. 2026.</span>
      </div>
    </footer>
  )
}
