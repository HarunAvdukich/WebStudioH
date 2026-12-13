import { Link } from 'react-router-dom'
import { Ikona } from '../dijelovi/Zajednicko.jsx'

export default function Nema() {
  return (
    <section className="odjel prazno">
      <h1>Ove stranice nema</h1>
      <p>Možda je model preimenovan. Svi kreveti su na jednom mjestu.</p>
      <Link className="dugme veliko" to="/ponuda/kreveti" viewTransition>Pogledajte krevete <Ikona ime="strelica" /></Link>
    </section>
  )
}
