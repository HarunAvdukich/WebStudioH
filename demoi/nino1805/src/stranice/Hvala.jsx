import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { km } from '../podaci.js'

export default function Hvala() {
  const [n] = useState(() => { try { return JSON.parse(sessionStorage.getItem('nino1805-narudzba')) } catch { return null } })
  useEffect(() => { document.title = 'Narudžba · NP Originali Nino' }, [])
  return (
    <div className="omot stranica"><div className="prazno">
      <h1>{n ? `Hvala, ${n.ime}!` : 'Nema narudžbe za prikaz'}</h1>
      {n && <><p>Narudžba je zabilježena. Javljamo se da potvrdimo broj i dostavu.</p>
        <ul className="hvala-lista">{n.stavke.map((s) => <li key={s.k}><span>{[s.b, s.n].filter(Boolean).join(' ')}{s.vel ? `, broj ${s.vel}` : ''}</span><b>{km(s.c)}</b></li>)}<li><span>Ukupno</span><b>{km(n.ukupno)}</b></li></ul></>}
      <p className="sitno">Ovo je skica, pa ništa nije poslano. Na pravoj prodavnici narudžba odmah stiže trgovini, a kupac dobije potvrdu.</p>
      <Link to="/" className="dugme">Nazad na početnu</Link>
    </div></div>
  )
}
