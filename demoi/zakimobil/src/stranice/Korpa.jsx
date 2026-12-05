import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { useVozilo } from '../vozilo.jsx'
import { slika, km, useKatalog, imeVozila } from '../podaci.js'
import { Mrvice } from './Katalog.jsx'

const POLJA = [
  ['ime', 'Ime i prezime', 'text', 'name'],
  ['telefon', 'Broj telefona', 'tel', 'tel'],
  ['grad', 'Grad', 'text', 'address-level2'],
  ['adresa', 'Ulica i broj', 'text', 'street-address'],
]

export default function Korpa() {
  const k = useKatalog()
  const { voz } = useVozilo()
  const { stavke, postavi, ukupno, isprazni } = useKorpa()
  const nav = useNavigate()
  const [p, setP] = useState({ ime: '', telefon: '', grad: '', adresa: '', email: '', vozilo: '', vin: '', napomena: '', placanje: 'kartica', dostava: 'posta' })
  const [greske, setGreske] = useState({})
  useEffect(() => { document.title = 'Korpa · ZAKIMobil' }, [])
  useEffect(() => { if (k && voz && !p.vozilo) setP((x) => ({ ...x, vozilo: imeVozila(k, voz) })) }, [k, voz])

  function posalji(e) {
    e.preventDefault()
    const g = {}
    if (p.ime.trim().length < 3) g.ime = 'Upišite ime i prezime.'
    if (p.telefon.replace(/\D/g, '').length < 8) g.telefon = 'Upišite broj na koji Vas možemo nazvati.'
    if (p.dostava === 'posta' && !p.grad.trim()) g.grad = 'Upišite grad.'
    if (p.dostava === 'posta' && !p.adresa.trim()) g.adresa = 'Upišite ulicu i broj.'
    if (p.vin && p.vin.replace(/\s/g, '').length !== 17) g.vin = 'Broj šasije ima 17 znakova. Ostavite prazno ako ga nemate.'
    setGreske(g)
    if (Object.keys(g).length) { document.getElementById('p-' + Object.keys(g)[0])?.focus(); return }
    sessionStorage.setItem('zakimobil-narudzba', JSON.stringify({ stavke, ukupno, ime: p.ime.trim().split(' ')[0], dostava: p.dostava, placanje: p.placanje, vozilo: p.vozilo.trim() }))
    isprazni()
    nav('/narudzba')
  }

  if (!stavke.length) {
    return (
      <div className="omot stranica">
        <Mrvice dijelovi={[['Korpa']]} />
        <div className="prazno veliko"><h1>Korpa je prazna</h1><p>Odaberite vozilo, dodajte dijelove iz kataloga, pa se vratite ovdje da naručite.</p><Link to="/dijelovi" className="dugme dugme-crveno">Na katalog <Ikona ime="strelica" vel={18} /></Link></div>
      </div>
    )
  }

  const polje = (ime) => ({
    id: 'p-' + ime, value: p[ime], 'aria-invalid': !!greske[ime], 'aria-describedby': greske[ime] ? 'g-' + ime : undefined,
    onChange: (e) => setP({ ...p, [ime]: ime === 'vin' ? e.target.value.toUpperCase() : e.target.value }),
  })
  const Opcija = ({ ime, v, n, t }) => (
    <label className="opcija"><input type="radio" name={ime} checked={p[ime] === v} onChange={() => setP({ ...p, [ime]: v })} /><span><b>{n}</b><small>{t}</small></span></label>
  )

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[['Korpa i narudžba']]} />
      <h1 className="korpa-naslov">Korpa i narudžba</h1>
      <div className="narudzba">
        <form className="narudzba-forma" onSubmit={posalji} noValidate>
          <fieldset>
            <legend>Vozilo</legend>
            <p className="legenda-uvod">Prije slanja provjerimo da svaki dio odgovara. S brojem šasije provjera je tačna.</p>
            <div className="polja">
              <div className="polje"><label htmlFor="p-vozilo">Marka, model i godište</label><input {...polje('vozilo')} placeholder="npr. VW Golf 5, 2007" /></div>
              <div className="polje"><label htmlFor="p-vin">Broj šasije (VIN) <small>nije obavezno</small></label><input {...polje('vin')} className="mono" maxLength={20} autoComplete="off" />
                {greske.vin && <p className="greska" id="g-vin">{greske.vin}</p>}</div>
            </div>
          </fieldset>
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
              <Opcija ime="dostava" v="posta" n="BH Pošta na adresu" t="Cijela BiH. Poštarinu plaćate pri preuzimanju." />
              <Opcija ime="dostava" v="licno" n="Lično preuzimanje u Brčkom" t="Javimo kad je spremno. Možemo i ugraditi." />
            </div>
          </fieldset>
          <fieldset>
            <legend>Plaćanje</legend>
            <div className="opcije tri">
              <Opcija ime="placanje" v="kartica" n="Karticom" t="Visa i Mastercard, odmah." />
              <Opcija ime="placanje" v="pouzece" n="Pouzećem" t="Gotovinom kad paket stigne." />
              <Opcija ime="placanje" v="racun" n="Na račun" t="Za firme, uz predračun." />
            </div>
          </fieldset>
          <div className="polje">
            <label htmlFor="p-napomena">Napomena <small>(nije obavezno)</small></label>
            <textarea rows={3} {...polje('napomena')} placeholder="npr. motor 1.9 TDI, 77 kW" />
          </div>
          <button className="dugme dugme-crveno veliko puno" type="submit">Naruči za {km(ukupno)} <Ikona ime="strelica" vel={18} /></button>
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
                  <div className="ladica-red"><Kolicina kol={s.kol} onKol={(n) => postavi(s.id, n)} ime={s.n} /><b>{km(s.c * s.kol)}</b></div>
                </div>
              </li>
            ))}
          </ul>
          <div className="ukupno"><span>Dijelovi</span><b>{km(ukupno)}</b></div>
          <div className="ukupno sitni"><span>Dostava</span><span>{p.dostava === 'posta' ? 'po cjenovniku BH Pošte' : 'besplatno'}</span></div>
        </aside>
      </div>
    </div>
  )
}
