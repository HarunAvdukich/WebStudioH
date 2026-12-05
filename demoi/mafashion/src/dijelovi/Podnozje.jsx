import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Znak from './Znak.jsx'

export default function Podnozje() {
  return (
    <footer className="podnozje">
      <div className="omot podnozje-mreza">
        <div className="podnozje-o">
          <Znak />
          <p>Originalne patike Nike, New Balance i UGG. Svaki par stiže u originalnoj kutiji sa tagom i računom, a slikamo ga uživo pre nego što ga pošaljemo.</p>
        </div>
        <div>
          <h3>Kupovina</h3>
          <ul>
            <li><Link to="/muske">Muške patike</Link></li>
            <li><Link to="/zenske">Ženske patike</Link></li>
            <li><Link to="/model/ugg">UGG čizme</Link></li>
            <li><Link to="/#kako-naruciti">Kako naručiti</Link></li>
          </ul>
        </div>
        <div>
          <h3>Kontakt</h3>
          <ul className="kontakt">
            <li><Ikona ime="lokacija" vel={17} />Bijeljina, [ADRESA]</li>
            <li><Ikona ime="poruka" vel={17} />Viber i WhatsApp: [TELEFON]</li>
            <li><Ikona ime="instagram" vel={17} />[INSTAGRAM]</li>
          </ul>
        </div>
        <div>
          <h3>Dostava</h3>
          <ul className="kontakt">
            <li><Ikona ime="kamion" vel={17} />Kurirom na celu BiH, za 24 do 48 sati</li>
            <li><Ikona ime="oko" vel={17} />Paket otvarate pre plaćanja</li>
          </ul>
        </div>
      </div>
      <div className="omot podnozje-dno">
        <p>© 2026 M&amp;A Fashion, Bijeljina</p>
        <p>Modeli, slike i cene su iz PIK prodavnice MA_Fashion, 5. 12. 2026. Skicu je napravio <a href="https://hunar.ba">Hunar</a>.</p>
      </div>
    </footer>
  )
}
