import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { km } from '../podaci.js'

const KANAL = { viber: 'na Viber', whatsapp: 'na WhatsApp', poziv: 'pozivom' }

export default function Hvala() {
  const [n] = useState(() => { try { return JSON.parse(sessionStorage.getItem('mafashion-narudzba')) } catch { return null } })
  useEffect(() => { document.title = 'Narudžba · M&A Fashion' }, [])
  return (
    <div className="omot stranica">
      <div className="hvala">
        <span className="hvala-krug"><Ikona ime="kvacica" vel={34} /></span>
        <h1>{n ? `Hvala, ${n.ime}!` : 'Narudžba'}</h1>
        {n ? (
          <>
            <p>Narudžba od {km(n.ukupno)} je primljena. Javljamo se {KANAL[n.kontakt]} da potvrdimo broj, a paket kreće istog dana ako je narudžba stigla do 13 h.</p>
            <ul className="hvala-lista">{n.stavke.map((s) => <li key={s.k}><span>{s.kol} × {s.n} {s.cw}, broj {s.vel}</span><b>{km(s.c * s.kol)}</b></li>)}</ul>
          </>
        ) : <p>Nema narudžbe za prikaz.</p>}
        <p className="napomena-skica">Ovo je skica, pa ništa nije poslato. Na pravoj prodavnici narudžba stiže Vama na mail i Viber, a kupac dobije potvrdu.</p>
        <Link to="/" className="dugme">Nazad na početnu <Ikona ime="strelica" vel={18} /></Link>
      </div>
    </div>
  )
}
