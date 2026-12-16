import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Stavka } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { FIRMA } from '../firma.js'
import { km } from '../podaci.js'
import { Mrvice } from './Katalog.jsx'

const POLJA = [
  ['ime', 'Ime i prezime', 'text', 'name'],
  ['telefon', 'Broj telefona', 'tel', 'tel'],
  ['grad', 'Grad i poštanski broj', 'text', 'address-level2'],
  ['adresa', 'Ulica i broj', 'text', 'street-address'],
]

export default function Korpa() {
  const { stavke, ukupno, isprazni } = useKorpa()
  const nav = useNavigate()
  const [p, setP] = useState({ ime: '', telefon: '', grad: '', adresa: '', napomena: '' })
  const [greske, setGreske] = useState({})
  useEffect(() => { document.title = 'Korpa · NP Originali Nino' }, [])
  function posalji(e) {
    e.preventDefault()
    const g = {}
    if (p.ime.trim().length < 3) g.ime = 'Upišite ime i prezime.'
    if (p.telefon.replace(/\D/g, '').length < 8) g.telefon = 'Upišite broj na koji Vas kurir može dobiti.'
    if (!p.grad.trim()) g.grad = 'Upišite grad.'
    if (!p.adresa.trim()) g.adresa = 'Upišite ulicu i broj.'
    setGreske(g)
    if (Object.keys(g).length) { document.getElementById('p-' + Object.keys(g)[0])?.focus(); return }
    sessionStorage.setItem('nino1805-narudzba', JSON.stringify({ stavke, ukupno, ime: p.ime.trim().split(' ')[0] }))
    isprazni()
    nav('/narudzba')
  }
  if (!stavke.length) {
    return (
      <div className="omot stranica"><Mrvice dijelovi={[['Korpa']]} />
        <div className="prazno"><h1>Korpa je prazna</h1><p>Izaberite komad i broj, pa se vratite ovdje da naručite.</p><Link to="/sve" className="dugme">Pogledajte ponudu</Link></div>
      </div>
    )
  }
  const polje = (ime) => ({ id: 'p-' + ime, value: p[ime], 'aria-invalid': !!greske[ime], 'aria-describedby': greske[ime] ? 'g-' + ime : undefined, onChange: (e) => setP({ ...p, [ime]: e.target.value }) })
  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[['Korpa i narudžba']]} />
      <header className="kat-glava"><h1>Korpa i narudžba</h1></header>
      <div className="narudzba">
        <form onSubmit={posalji} noValidate>
          <h2>Gdje šaljemo?</h2>
          <div className="polja">
            {POLJA.map(([ime, n, t, ac]) => (
              <div className="polje" key={ime}><label htmlFor={'p-' + ime}>{n}</label><input type={t} autoComplete={ac} {...polje(ime)} />{greske[ime] && <p className="greska" id={'g-' + ime}>{greske[ime]}</p>}</div>
            ))}
            <div className="polje sire"><label htmlFor="p-napomena">Napomena, ako je potrebna</label><textarea rows={3} {...polje('napomena')} /></div>
          </div>
          <button className="dugme veliko" type="submit">Naruči za {km(ukupno)}</button>
          <p className="sitno">Ovo je skica, pa se narudžba ne šalje nikome.</p>
        </form>
        <aside aria-label="Pregled korpe">
          <h2>U korpi</h2>
          <ul className="ladica-lista">{stavke.map((s) => <Stavka key={s.k} s={s} />)}</ul>
          <div className="ukupno sitni"><span>Dostava</span><span>{FIRMA.dostava}</span></div>
          <div className="ukupno"><span>Ukupno</span><b>{km(ukupno)}</b></div>
        </aside>
      </div>
    </div>
  )
}
