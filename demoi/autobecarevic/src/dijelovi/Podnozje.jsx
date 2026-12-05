import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKatalog } from '../podaci.js'
import { Znak } from './Zaglavlje.jsx'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="omot podnozje-mreza">
        <div className="podnozje-o">
          <Znak svijetli />
          <p>Gume, felge i akumulatori iz Gračanice. Sve što vidite je na stanju, a šaljemo na cijelu BiH.</p>
        </div>
        <nav aria-label="Ponuda">
          <h2>Ponuda</h2>
          <ul>{(k?.odjeli || []).map((o) => <li key={o.s}><Link to={'/' + o.s}>{o.n}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Gume po sezoni">
          <h2>Gume po sezoni</h2>
          <ul>
            <li><Link to="/gume?sez=zimske">Zimske gume</Link></li>
            <li><Link to="/gume?sez=ljetne">Ljetne gume</Link></li>
            <li><Link to="/gume?sez=cjelogodisnje">Cjelogodišnje gume</Link></li>
            <li><Link to="/#kako-citati">Kako pročitati oznaku</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Radnja</h2>
          <ul className="podnozje-kontakt">
            <li><Ikona ime="lokacija" vel={18} /><span>Gračanica, [ADRESA]</span></li>
            <li><Ikona ime="sat" vel={18} /><span>[RADNO VRIJEME]</span></li>
            <li><Ikona ime="poruka" vel={18} /><span>[TELEFON] · Viber</span></li>
            <li><Ikona ime="zvijezda" vel={18} /><span>21 pozitivna ocjena kupaca, nijedna negativna</span></li>
          </ul>
        </div>
      </div>
      <div className="omot podnozje-dno">
        <span>© 2026 Auto Bečarević</span>
        <span>Skica web shopa: <a href="https://hunar.ba" target="_blank" rel="noopener">Hunar</a>. Artikli, slike i cijene su iz PIK trgovine AUTOBECAREVIC, 5. 12. 2026.</span>
      </div>
    </footer>
  )
}
