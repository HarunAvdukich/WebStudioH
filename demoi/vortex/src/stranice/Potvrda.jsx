import { Link, useParams } from 'react-router-dom'
import { Ikona } from '../dijelovi/Zajednicko.jsx'
import { Stavke } from '../dijelovi/Fioka.jsx'
import { KM, PLACANJA } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import Nema from './Nema.jsx'

const TOK = [['Primljena', 'Narudžba je u shopu.'], ['Potvrda', 'Zovemo Vas oko mjere i štofa.'], ['Izrada', 'Krevet nastaje u radionici u Tešnju.'], ['Isporuka', 'Dostava ili preuzimanje u showroomu.']]

export default function Potvrda() {
  const { broj } = useParams()
  const { narudzbe } = useStanje()
  const n = narudzbe.find((x) => x.broj === broj)
  if (!n) return <Nema />
  return (
    <section className="odjel potvrda">
      <span className="kvaka"><Ikona ime="kvacica" v={40} /></span>
      <h1>Hvala, {n.kupac.ime.trim().split(' ')[0]}. Narudžba je primljena.</h1>
      <p className="broj">Broj narudžbe <b>{n.broj}</b></p>
      <p className="napomena">Ovo je skica shopa: narudžba je ostala samo u Vašem pregledniku i ništa se ne naplaćuje.</p>
      <ol className="tok">
        {TOK.map(([t, o], i) => <li key={t} className={i <= n.status ? 'proslo' : ''}><b>{t}</b><span>{o}</span></li>)}
      </ol>
      <div className="racun">
        <Stavke stavke={n.stavke} />
        <p className="red"><span>{n.nacin === 'dostava' ? `Dostava: ${n.kupac.adresa}, ${n.kupac.grad}` : 'Preuzimanje u showroomu'}</span><span>{PLACANJA[n.placanje]}</span></p>
        <p className="red ukupno"><span>Ukupno</span><b>{KM(n.ukupno)}</b></p>
      </div>
      <div className="radnje">
        <Link className="dugme veliko" to="/za-vortex" viewTransition>Pogledajte kako stiže u Vortex <Ikona ime="strelica" /></Link>
        <Link className="dugme tanko" to="/" viewTransition>Nazad u shop</Link>
      </div>
    </section>
  )
}
