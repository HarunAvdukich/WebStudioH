import { Link } from 'react-router-dom'

export default function Nema() {
  return (
    <div className="sirina prazna-stranica">
      <h1>Te stranice nema.</h1>
      <p>Moguće da je artikal prodan ili je adresa pogrešno prepisana.</p>
      <Link className="dugme tamno" to="/dijelovi">Pogledajte sve dijelove</Link>
    </div>
  )
}
