import { Link } from 'react-router-dom'

export default function Nema() {
  return (
    <div className="omot stranica"><div className="prazno">
      <h1>Ovoga više nema</h1>
      <p>Komad je možda prodat. Potražite ga po brendu ili pogledajte šta je novo stiglo.</p>
      <Link to="/sve" className="dugme">Cijela ponuda</Link>
    </div></div>
  )
}
