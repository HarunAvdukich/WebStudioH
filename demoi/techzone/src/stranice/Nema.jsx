import Veza from '../dijelovi/Veza.jsx'
import { Strelica } from '../ikone.jsx'

export default function Nema() {
  return (
    <div className="prazna-stranica">
      <h1>Ovog artikla nema.</h1>
      <p>Možda je prodat ili je adresa pogrešna. Pogledajte ostale artikle.</p>
      <Veza to="/prodavnica" className="dugme dugme--tamno dugme--velika">Svi artikli <Strelica /></Veza>
    </div>
  )
}
