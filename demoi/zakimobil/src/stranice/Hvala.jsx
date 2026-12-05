import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { km } from '../podaci.js'

export default function Hvala() {
  const [n] = useState(() => { try { return JSON.parse(sessionStorage.getItem('zakimobil-narudzba')) } catch { return null } })
  useEffect(() => { document.title = 'Narudžba · ZAKIMobil' }, [])
  return (
    <div className="omot stranica">
      <div className="hvala">
        <span className="hvala-krug"><Ikona ime="kvacica" vel={34} /></span>
        <h1>{n ? `Hvala, ${n.ime}!` : 'Narudžba'}</h1>
        {n ? (
          <>
            <p>Narudžba od {km(n.ukupno)} je primljena. Provjerimo da dijelovi odgovaraju vozilu{n.vozilo ? ` (${n.vozilo})` : ''}, javimo se da potvrdimo, a paket {n.dostava === 'posta' ? 'šaljemo BH Poštom' : 'spremamo za preuzimanje u Brčkom'}.</p>
            <ul className="hvala-lista">{n.stavke.map((s) => <li key={s.id}><span>{s.kol} × {s.n}</span><b>{km(s.c * s.kol)}</b></li>)}</ul>
          </>
        ) : <p>Nema narudžbe za prikaz.</p>}
        <p className="napomena-skica">Ovo je skica, pa ništa nije poslano. Na pravom shopu narudžba stiže u WooCommerce, Vama na mail i Viber, a kupac dobije potvrdu na mail.</p>
        <Link to="/" className="dugme dugme-crveno">Nazad u katalog <Ikona ime="strelica" vel={18} /></Link>
      </div>
    </div>
  )
}
