import { Link } from 'react-router-dom'
import { AMBULANTA, DANI, RADNO, sat } from '../podaci.js'
import { Znak } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'

export default function Podnozje() {
  const { ispocetka } = useStanje()
  const redoslijed = [1, 2, 3, 4, 5, 6, 0]
  return (
    <footer className="podnozje">
      <div className="omot podnozje__mreza">
        <div className="podnozje__znak">
          <Znak velicina={84} />
          <p>Brinemo o psima, mačkama i drugim ljubimcima iz Lukavice, Istočnog Sarajeva i okoline.</p>
        </div>
        <div>
          <h3>Kontakt</h3>
          <p>{AMBULANTA.adresa}<br />{AMBULANTA.mjesto}</p>
          <p><a href={`tel:${AMBULANTA.telefonTel}`}>{AMBULANTA.telefon}</a> · <a href={`https://wa.me/${AMBULANTA.whatsapp}`}>WhatsApp</a></p>
          <p className="tiho">Dežurni: {AMBULANTA.dezurni.join(' · ')}</p>
        </div>
        <div>
          <h3>Radno vrijeme</h3>
          <dl className="sati sati--malo">
            {redoslijed.map((d) => (
              <div key={d}><dt>{DANI[d]}</dt><dd>{RADNO[d] ? `${sat(RADNO[d][0])} do ${sat(RADNO[d][1])}` : 'zatvoreno'}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Za vlasnike</h3>
          <ul className="podnozje__linkovi">
            <li><Link to="/zakazivanje">Zakažite pregled</Link></li>
            <li><Link to="/karton">Karton i podsjetnici</Link></li>
            <li><Link to="/shop">Pet shop</Link></li>
            <li><Link to="/za-ambulantu">Pogled ambulante</Link></li>
          </ul>
        </div>
      </div>
      <div className="omot podnozje__dno">
        <span>© {new Date().getFullYear()} {AMBULANTA.puno}</span>
        <span className="skica-napomena">
          Skica sajta. Termini i podsjetnici su probni i ostaju samo u Vašem pregledniku.{' '}
          <button type="button" className="link-dugme" onClick={ispocetka}>Vrati primjer</button>
          {' '}· Izradio <a href="https://hunar.ba/?utm_source=demo-vetanova">Hunar</a>
        </span>
      </div>
    </footer>
  )
}
