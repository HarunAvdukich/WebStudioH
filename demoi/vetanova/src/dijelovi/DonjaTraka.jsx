// Na telefonu: stalno dostupan poziv dežurnom i zakazivanje.
import { Link, useLocation } from 'react-router-dom'
import { AMBULANTA } from '../podaci.js'
import { Ikona } from '../ikone.jsx'

export default function DonjaTraka() {
  const { pathname } = useLocation()
  if (pathname === '/zakazivanje') return null
  return (
    <div className="donja-traka">
      <a href={`tel:${AMBULANTA.telefonTel}`} className="donja-traka__poziv"><Ikona ime="telefon" velicina={18} />Pozovite</a>
      <Link to="/zakazivanje" className="donja-traka__zakazi"><Ikona ime="kalendar" velicina={18} />Zakažite pregled</Link>
    </div>
  )
}
