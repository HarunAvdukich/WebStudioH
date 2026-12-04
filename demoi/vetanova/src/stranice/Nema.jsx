import { Link } from 'react-router-dom'

export default function Nema() {
  return (
    <section className="stranica">
      <div className="omot omot--usko potvrda">
        <p className="nadnaslov">Greška 404</p>
        <h1>Ova stranica ne postoji</h1>
        <p className="potvrda__opis">Možda je link pogrešno prepisan. Vratite se na početnu ili zakažite pregled.</p>
        <div className="hero__dugmad hero__dugmad--sredina">
          <Link className="dugme dugme--glavno" to="/">Na početnu</Link>
          <Link className="dugme dugme--obrub" to="/zakazivanje">Zakažite pregled</Link>
        </div>
      </div>
    </section>
  )
}
