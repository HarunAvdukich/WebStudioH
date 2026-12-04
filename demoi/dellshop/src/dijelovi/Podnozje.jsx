import { Link } from 'react-router-dom'
import { Znak } from './Zaglavlje.jsx'
import { useKatalog } from '../podaci.js'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="omot podnozje-mreza">
        <div className="podnozje-o">
          <Znak />
          <p>Trgovina elektronike iz Viteza. Mobiteli, laptopi, televizori, kućni aparati, mrežna oprema i toneri, sa dostavom na cijelu BiH.</p>
          <ul className="podnozje-cinjenice">
            <li><b>12 godina</b> prodaje preko OLX-a</li>
            <li><b>18 pozitivnih</b> ocjena kupaca, nijedna negativna</li>
            <li><b>Oko 2 sata</b> do odgovora na poruku</li>
          </ul>
        </div>
        <div>
          <h2>Kategorije</h2>
          <ul>{(k?.kategorije || []).map((g) => <li key={g.s}><Link to={'/kategorija/' + g.s}>{g.n}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Kupovina</h2>
          <ul>
            <li><Link to="/korpa">Korpa i narudžba</Link></li>
            <li><Link to="/kategorija/mobiteli?stanje=polovno">Polovni iPhone</Link></li>
            <li><Link to="/kategorija/toneri">Pronađi toner</Link></li>
          </ul>
          <h2 className="razmak">Dostava</h2>
          <p>BH Pošta, na cijelu BiH. Plaćanje pouzećem ili uplatom na račun.</p>
        </div>
      </div>
      <div className="omot podnozje-dno">
        <span>© {new Date().getFullYear()} DELLSHOP, Vitez</span>
        <span>Demo skica: <a href="https://hunar.ba">Hunar</a>. Artikli, cijene i slike su sa DELLSHOP OLX trgovine; pravljeno da se prenese na WooCommerce.</span>
      </div>
    </footer>
  )
}
