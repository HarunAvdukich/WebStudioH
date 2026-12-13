import { Link } from 'react-router-dom'
export default function Nema() {
  return (
    <div className="sirina prazna-stranica">
      <h1>Ovog artikla nema.</h1>
      <p>Možda je prodan ili je adresa pogrešna. Potražite ga u katalogu.</p>
      <Link className="dugme tamno" to="/katalog">Cijeli katalog</Link>
    </div>
  )
}
