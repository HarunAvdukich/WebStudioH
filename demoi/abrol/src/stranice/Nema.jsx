import { Link } from 'react-router-dom'

export default function Nema() {
  return (
    <div className="omot stranica">
      <div className="prazno veliko">
        <h1>Ovu stranicu nemamo</h1>
        <p>Dio je možda prodan. Potražite ga po nazivu ili kataloškom broju, ili nam pošaljite upit.</p>
        <Link to="/" className="dugme dugme-crveno">Na početnu</Link>
      </div>
    </div>
  )
}
