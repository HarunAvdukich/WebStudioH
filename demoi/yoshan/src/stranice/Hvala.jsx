import { Link, useLocation } from 'react-router-dom'
import { km } from '../podaci.js'
import { Kvacica } from '../ikone.jsx'
import { FIRMA } from '../firma.js'

export default function Hvala() {
  const { state } = useLocation()
  if (!state?.stavke) {
    return <div className="sirina prazna-stranica"><h1>Nema narudžbe.</h1><Link className="dugme tamno" to="/">Na početnu</Link></div>
  }
  return (
    <div className="sirina prazna-stranica hvala">
      <span className="kvaka"><Kvacica width="34" height="34" strokeWidth="3" /></span>
      <h1>Ovako izgleda primljena narudžba.</h1>
      <p>Ovo je skica, pa ništa nije poslano. U pravom shopu narudžba stiže Vama na email i telefon, a kupac dobije potvrdu.</p>
      <ul>
        {state.stavke.map((x) => <li key={x.id}><span>{x.kol} × {x.n}</span><b>{km(x.c * x.kol)}</b></li>)}
        <li className="zbir"><span>Ukupno, {state.nacin === 'dostava' ? `dostava za ${state.grad}` : `preuzimanje u ${FIRMA.grad}u`}</span><b>{km(state.ukupno)}</b></li>
      </ul>
      <Link className="dugme tamno" to="/">Nazad na shop</Link>
    </div>
  )
}
