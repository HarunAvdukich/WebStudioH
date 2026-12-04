import { Link } from 'react-router-dom'

export default function Nema() {
  return (
    <div className="omot stranica">
      <div className="prazno veliko">
        <h1>Ovu stranicu nemamo</h1>
        <p>Artikal je možda prodan. Pogledajte ponudu ili potražite drugi model.</p>
        <Link to="/" className="dugme dugme-lime">Na početnu</Link>
      </div>
    </div>
  )
}
