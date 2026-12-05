import { Link } from 'react-router-dom'

export default function Nema() {
  return (
    <div className="omot stranica">
      <div className="prazno veliko">
        <h1>Ovu stranicu nemamo</h1>
        <p>Model je možda prodat. Potražite ga po imenu ili boji, ili pogledajte sve modele.</p>
        <Link to="/sve" className="dugme">Svi modeli</Link>
      </div>
    </div>
  )
}
