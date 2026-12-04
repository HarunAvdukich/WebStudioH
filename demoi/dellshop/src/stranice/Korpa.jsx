import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { slika, km } from '../podaci.js'
import { Mrvice } from './Kategorija.jsx'

const POLJA = [
  ['ime', 'Ime i prezime', 'text', 'name'],
  ['telefon', 'Broj telefona', 'tel', 'tel'],
  ['grad', 'Grad', 'text', 'address-level2'],
  ['adresa', 'Ulica i broj', 'text', 'street-address'],
]

export default function Korpa() {
  const { stavke, postavi, ukupno, isprazni } = useKorpa()
  const nav = useNavigate()
  const [p, setP] = useState({ ime: '', telefon: '', grad: '', adresa: '', email: '', napomena: '', placanje: 'pouzece', dostava: 'posta' })
  const [greske, setGreske] = useState({})
  useEffect(() => { document.title = 'Korpa · DELLSHOP' }, [])

  function posalji(e) {
    e.preventDefault()
    const g = {}
    if (p.ime.trim().length < 3) g.ime = 'Upišite ime i prezime.'
    if (p.telefon.replace(/\D/g, '').length < 8) g.telefon = 'Upišite broj na koji Vas možemo nazvati.'
    if (p.dostava === 'posta' && !p.grad.trim()) g.grad = 'Upišite grad.'
    if (p.dostava === 'posta' && !p.adresa.trim()) g.adresa = 'Upišite ulicu i broj.'
    setGreske(g)
    if (Object.keys(g).length) { document.getElementById('p-' + Object.keys(g)[0])?.focus(); return }
    sessionStorage.setItem('dellshop-narudzba', JSON.stringify({ stavke, ukupno, ime: p.ime.trim().split(' ')[0], dostava: p.dostava, placanje: p.placanje }))
    isprazni()
    nav('/narudzba')
  }

  if (!stavke.length) {
    return (
      <div className="omot stranica">
        <Mrvice dijelovi={[['Korpa']]} />
        <div className="prazno veliko"><h1>Korpa je prazna</h1><p>Dodajte artikle iz ponude, pa se vratite ovdje da naručite.</p><Link to="/" className="dugme dugme-lime">Na početnu <Ikona ime="strelica" vel={18} /></Link></div>
      </div>
    )
  }

  const polje = (ime) => ({
    id: 'p-' + ime, value: p[ime], 'aria-invalid': !!greske[ime], 'aria-describedby': greske[ime] ? 'g-' + ime : undefined,
    onChange: (e) => setP({ ...p, [ime]: e.target.value }),
  })

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[['Korpa i narudžba']]} />
      <h1 className="korpa-naslov">Korpa i narudžba</h1>
      <div className="narudzba">
        <form className="narudzba-forma" onSubmit={posalji} noValidate>
          <fieldset>
            <legend>Vaši podaci</legend>
            <div className="polja">
              {POLJA.map(([ime, n, t, ac]) => (
                <div className={'polje' + (ime === 'adresa' ? ' sire' : '')} key={ime} hidden={p.dostava === 'licno' && (ime === 'grad' || ime === 'adresa')}>
                  <label htmlFor={'p-' + ime}>{n}</label>
                  <input type={t} autoComplete={ac} {...polje(ime)} />
                  {greske[ime] && <p className="greska" id={'g-' + ime}>{greske[ime]}</p>}
                </div>
              ))}
              <div className="polje sire">
                <label htmlFor="p-email">E-mail <small>(nije obavezno, za potvrdu narudžbe)</small></label>
                <input type="email" autoComplete="email" {...polje('email')} />
              </div>
            </div>
          </fieldset>
          <fieldset>
            <legend>Dostava</legend>
            <div className="opcije">
              <label className="opcija"><input type="radio" name="dostava" checked={p.dostava === 'posta'} onChange={() => setP({ ...p, dostava: 'posta' })} />
                <span><b>BH Pošta na adresu</b><small>Cijela BiH. Poštarinu plaćate pri preuzimanju.</small></span></label>
              <label className="opcija"><input type="radio" name="dostava" checked={p.dostava === 'licno'} onChange={() => setP({ ...p, dostava: 'licno' })} />
                <span><b>Lično preuzimanje u Vitezu</b><small>Javimo kad je spremno.</small></span></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Plaćanje</legend>
            <div className="opcije">
              <label className="opcija"><input type="radio" name="placanje" checked={p.placanje === 'pouzece'} onChange={() => setP({ ...p, placanje: 'pouzece' })} />
                <span><b>Pouzećem</b><small>Gotovinom poštaru, kad paket stigne.</small></span></label>
              <label className="opcija"><input type="radio" name="placanje" checked={p.placanje === 'racun'} onChange={() => setP({ ...p, placanje: 'racun' })} />
                <span><b>Uplatom na račun</b><small>Podatke za uplatu šaljemo uz potvrdu.</small></span></label>
            </div>
          </fieldset>
          <div className="polje">
            <label htmlFor="p-napomena">Napomena <small>(nije obavezno)</small></label>
            <textarea rows={3} {...polje('napomena')} placeholder="npr. zovite poslije 16 h" />
          </div>
          <button className="dugme dugme-lime veliko puno" type="submit">Naruči za {km(ukupno)} <Ikona ime="strelica" vel={18} /></button>
          <p className="sitno centar">Skica: narudžba se ne šalje nikome.</p>
        </form>

        <aside className="narudzba-pregled" aria-label="Pregled korpe">
          <h2>U korpi</h2>
          <ul className="ladica-lista">
            {stavke.map((s) => (
              <li key={s.id}>
                <Link to={'/artikal/' + s.s} className="mini-sl"><img src={slika(s.img)} alt="" /></Link>
                <div>
                  <Link to={'/artikal/' + s.s} className="ladica-ime">{s.n}</Link>
                  <div className="ladica-red"><Kolicina kol={s.kol} onKol={(k) => postavi(s.id, k)} ime={s.n} /><b>{km(s.c * s.kol)}</b></div>
                </div>
              </li>
            ))}
          </ul>
          <div className="ukupno"><span>Artikli</span><b>{km(ukupno)}</b></div>
          <div className="ukupno sitni"><span>Dostava</span><span>{p.dostava === 'posta' ? 'po cjenovniku BH Pošte' : 'besplatno'}</span></div>
        </aside>
      </div>
    </div>
  )
}
