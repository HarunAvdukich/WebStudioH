// Pogled vlasnika: narudžbe napravljene u ovom pregledniku i njihov status.
import { Link } from 'react-router-dom'
import { KM, PLACANJA, STATUSI, opisStavke } from '../podaci.js'
import { useStanje } from '../stanje.jsx'

const kada = (v) => {
  const d = new Date(v)
  return `${d.getDate()}. ${d.getMonth() + 1}. u ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export default function ZaVortex() {
  const { narudzbe, status } = useStanje()
  return (
    <section className="odjel za-vortex">
      <header className="naslov">
        <h1>Narudžbe</h1>
        <p>Pogled za Vortex. U pravom shopu ovo vidite samo Vi, a o svakoj novoj narudžbi stiže obavijest.</p>
      </header>
      {!narudzbe.length && <p>Još nema narudžbi. <Link to="/slozi">Napravite probnu</Link> i pojaviće se ovdje.</p>}
      <ul className="narudzbe">
        {narudzbe.map((n) => (
          <li key={n.broj}>
            <div className="glava">
              <b>{n.broj}</b>
              <span>{kada(n.vrijeme)}</span>
              <strong>{KM(n.ukupno)}</strong>
            </div>
            <p>{n.kupac.ime} · {n.kupac.telefon} · {n.nacin === 'dostava' ? `${n.kupac.adresa}, ${n.kupac.grad}` : 'preuzima u showroomu'} · {PLACANJA[n.placanje]}</p>
            <ul>{n.stavke.map((x) => <li key={x.kljuc}>{x.kol} × <b>{x.ime}</b> {opisStavke(x)}</li>)}</ul>
            <div className="mjere" role="group" aria-label={`Status narudžbe ${n.broj}`}>
              {STATUSI.map((s, i) => <button key={s} type="button" aria-pressed={n.status === i} onClick={() => status(n.broj, i)}>{s}</button>)}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
