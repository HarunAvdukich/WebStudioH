import { useMemo } from 'react'
import Veza from '../dijelovi/Veza.jsx'
import { km } from '../podaci.js'
import { FIRMA } from '../firma.js'
import { Kvaka, Strelica } from '../ikone.jsx'

export default function Hvala() {
  const n = useMemo(() => { try { return JSON.parse(sessionStorage.getItem('tz-narudzba')) } catch { return null } }, [])
  return (
    <div className="prazna-stranica hvala">
      <span className="hvala__kvaka"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="m15 27 8 8 15-17" /></svg></span>
      <h1>{n ? `Hvala, ${n.ime}.` : 'Hvala.'}</h1>
      <p>{n ? <>Narudžba <b className="mono">{n.broj}</b> na iznos od <b>{km(n.ukupno)}</b> je primljena (u skici samo u Vašem pregledniku).</> : 'Ovdje bi se vidjela potvrda narudžbe.'}</p>
      <p>U pravom shopu bi Vas TechZone nazvao na {FIRMA.telefon} da potvrdi dostupnost i cijenu. Isporuka poštom traje {FIRMA.dostava}.</p>
      <Veza to="/prodavnica" className="dugme dugme--tamno dugme--velika">Nastavi kupovinu <Strelica /></Veza>
    </div>
  )
}
