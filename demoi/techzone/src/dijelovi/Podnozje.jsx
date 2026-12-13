import Veza from './Veza.jsx'
import { useKatalog } from '../podaci.js'
import { FIRMA } from '../firma.js'
import { Znak, Telefon, Vanjski } from '../ikone.jsx'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="podnozje__mreza">
        <div className="podnozje__marka">
          <p className="logo logo--svijetli"><Znak velicina={38} /><span className="logo__ime">Tech<b>Zone</b></span></p>
          <p>Računari, komponente, gaming, mreža i video nadzor. Novo, u originalnom pakovanju, sa garancijom.</p>
          <a className="podnozje__tel" href={`tel:${FIRMA.telefonLink}`}><Telefon /> {FIRMA.telefon}</a>
          <p className="podnozje__sitno">Viber dostupan za bržu komunikaciju.</p>
        </div>
        <nav aria-label="Odjeli">
          <h2 className="mali-naslov">Odjeli</h2>
          <ul>
            {k?.odjeli.map((o) => <li key={o.s}><Veza to={`/prodavnica?odjel=${o.s}`}>{o.n}</Veza></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mali-naslov">Kupovina</h2>
          <ul>
            <li>Isključivo online</li>
            <li>Dostava poštom, {FIRMA.dostava}</li>
            <li>Cijene su okvirne, dostupnost se potvrđuje</li>
            <li><a href={FIRMA.pik} target="_blank" rel="noreferrer">TechZone na PIK-u <Vanjski /></a></li>
          </ul>
        </div>
        <div>
          <h2 className="mali-naslov">Ova skica</h2>
          <ul>
            <li><Veza to="/headless">Kako radi sa WordPressom</Veza></li>
            <li><Veza to="/prodavnica">Svi artikli</Veza></li>
          </ul>
        </div>
      </div>
      <div className="podnozje__dno">
        <p>© TechZone · {FIRMA.grad}</p>
        <p>Skicu izradio <a href="https://hunar.ba" target="_blank" rel="noreferrer">Hunar</a>. Artikli, slike i cijene su sa TechZone profila na PIK-u; narudžba u skici ništa ne šalje.</p>
      </div>
    </footer>
  )
}
