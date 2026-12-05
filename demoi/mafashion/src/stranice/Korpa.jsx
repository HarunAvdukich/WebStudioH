import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { Stavka } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { km } from '../podaci.js'
import { Mrvice } from './Katalog.jsx'

const POLJA = [
  ['ime', 'Ime i prezime', 'text', 'name'],
  ['telefon', 'Broj telefona', 'tel', 'tel'],
  ['grad', 'Mesto i poštanski broj', 'text', 'address-level2'],
  ['adresa', 'Ulica i broj', 'text', 'street-address'],
]

export default function Korpa() {
  const { stavke, ukupno, isprazni } = useKorpa()
  const nav = useNavigate()
  const [p, setP] = useState({ ime: '', telefon: '', grad: '', adresa: '', napomena: '', kontakt: 'viber' })
  const [greske, setGreske] = useState({})
  useEffect(() => { document.title = 'Korpa · M&A Fashion' }, [])

  function posalji(e) {
    e.preventDefault()
    const g = {}
    if (p.ime.trim().length < 3) g.ime = 'Upišite ime i prezime.'
    if (p.telefon.replace(/\D/g, '').length < 8) g.telefon = 'Upišite broj za kurira i potvrdu.'
    if (!p.grad.trim()) g.grad = 'Upišite mesto.'
    if (!p.adresa.trim()) g.adresa = 'Upišite ulicu i broj.'
    setGreske(g)
    if (Object.keys(g).length) { document.getElementById('p-' + Object.keys(g)[0])?.focus(); return }
    sessionStorage.setItem('mafashion-narudzba', JSON.stringify({ stavke, ukupno, ime: p.ime.trim().split(' ')[0], kontakt: p.kontakt }))
    isprazni()
    nav('/narudzba')
  }

  if (!stavke.length) {
    return (
      <div className="omot stranica">
        <Mrvice dijelovi={[['Korpa']]} />
        <div className="prazno veliko"><h1>Korpa je prazna</h1><p>Izaberite model i broj, pa se vratite ovde da naručite.</p><Link to="/sve" className="dugme">Svi modeli <Ikona ime="strelica" vel={18} /></Link></div>
      </div>
    )
  }

  const polje = (ime) => ({
    id: 'p-' + ime, value: p[ime], 'aria-invalid': !!greske[ime], 'aria-describedby': greske[ime] ? 'g-' + ime : undefined,
    onChange: (e) => setP({ ...p, [ime]: e.target.value }),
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
            <legend>Podaci za dostavu</legend>
            <div className="polja">
              {POLJA.map(([ime, n, t, ac]) => (
                <div className={'polje' + (ime === 'adresa' ? ' sire' : '')} key={ime}>
                  <label htmlFor={'p-' + ime}>{n}</label>
                  <input type={t} autoComplete={ac} {...polje(ime)} />
                  {greske[ime] && <p className="greska" id={'g-' + ime}>{greske[ime]}</p>}
                </div>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Gde da potvrdimo broj?</legend>
            <div className="opcije tri">
              <Opcija ime="kontakt" v="viber" n="Viber" t="Poruka sa slikom para." />
              <Opcija ime="kontakt" v="whatsapp" n="WhatsApp" t="Poruka sa slikom para." />
              <Opcija ime="kontakt" v="poziv" n="Poziv" t="Nazovemo Vas." />
            </div>
          </fieldset>
          <div className="polje">
            <label htmlFor="p-napomena">Napomena <small>(nije obavezno)</small></label>
            <textarea rows={3} {...polje('napomena')} placeholder="npr. dužina stopala 27 cm, ili drugi broj ako ovaj nema" />
          </div>
          <div className="placanje-info">
            <Ikona ime="oko" vel={22} />
            <p><b>Plaćanje pouzećem.</b> Kurir stiže za 24 do 48 sati, paket otvarate i plaćate kad vidite par.</p>
          </div>
          <button className="dugme veliko puno" type="submit">Naruči za {km(ukupno)} <Ikona ime="strelica" vel={18} /></button>
          <p className="sitno centar">Skica: narudžba se ne šalje nikome.</p>
        </form>

        <aside className="narudzba-pregled" aria-label="Pregled korpe">
          <h2>U korpi</h2>
          <ul className="ladica-lista">{stavke.map((s) => <Stavka key={s.k} s={s} />)}</ul>
          <div className="ukupno"><span>Patike</span><b>{km(ukupno)}</b></div>
          <div className="ukupno sitni"><span>Dostava</span><span>po ceni kurirske službe</span></div>
        </aside>
      </div>
    </div>
  )
}
