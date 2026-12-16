import { Link } from 'react-router-dom'
import Znak from './Znak.jsx'
import { FIRMA } from '../firma.js'
import { useKatalog } from '../podaci.js'

export default function Podnozje() {
  const k = useKatalog()
  return (
    <footer className="podnozje">
      <div className="omot podnozje-mreza">
        <div className="podnozje-o"><Znak /><p>Nova brendirana garderoba, obuća i torbice iz uvoza. Cijena na etiketi je fiksna.</p></div>
        <div>
          <h2>Ponuda</h2>
          <ul className="dvije">{(k?.odjeli || []).map((o) => <li key={o.s}><Link to={'/odjel/' + o.s}>{o.n}</Link></li>)}<li><Link to="/brendovi">Brendovi</Link></li></ul>
        </div>
        <div>
          <h2>Kontakt</h2>
          <ul><li>{FIRMA.grad}, {FIRMA.adresa}</li><li>{FIRMA.telefon}</li><li>{FIRMA.radno}</li></ul>
        </div>
      </div>
      <div className="omot podnozje-dno">
        <p>© 2026 NP Originali Nino</p>
        <p>Artikli, slike i cijene su iz PIK trgovine NINO1805, {FIRMA.pik.datum} Skicu je napravio <a href="https://hunar.ba">Hunar</a>.</p>
      </div>
    </footer>
  )
}
