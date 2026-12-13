import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useKorpa } from '../korpa.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { slika, km } from '../podaci.js'
import { FIRMA, whatsapp, mail } from '../firma.js'
import { WhatsApp, Mail } from '../ikone.jsx'

export default function Korpa() {
  const { stavke, naruci, upit, ukupno, isprazni } = useKorpa()
  const idi = useNavigate()
  const [nacin, setNacin] = useState('dostava')

  if (!stavke.length) {
    return (
      <div className="sirina prazna-stranica">
        <h1>Korpa je prazna.</h1>
        <p>Potražite artikal, ili složite sistem nadzora na početnoj stranici.</p>
        <Link className="dugme tamno" to="/">Na početnu</Link>
      </div>
    )
  }
  const posalji = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    isprazni(true)
    idi('/narudzba', { state: { ...f, stavke: naruci, ukupno } })
  }
  const tekstUpita = `Poštovani, molim ponudu za:\n${upit.map((x) => `- ${x.kol} × ${x.n} (šifra ${x.id})`).join('\n')}\n\nHvala.`
  const polje = (ime, tekst, props) => <label><span>{tekst}</span><input name={ime} required {...props} /></label>
  const red = (x) => (
    <li key={x.id}>
      <img src={slika(x.img)} alt="" width="88" height="88" />
      <div><Link to={`/artikal/${x.s}`}>{x.n}</Link><small>Šifra {x.id}</small></div>
      <Kolicina x={x} />
      <b>{x.c ? km(x.c * x.kol) : 'Na upit'}</b>
    </li>
  )
  return (
    <div className="sirina korpa-str">
      <h1>Vaša korpa</h1>
      {naruci.length > 0 && (
        <section aria-labelledby="h-naruci" className="korpa-blok">
          <h2 id="h-naruci">Za narudžbu</h2>
          <ul className="stavke">{naruci.map(red)}</ul>
          <p className="zbir"><span>Ukupno za artikle</span><strong>{km(ukupno)}</strong></p>
          <form onSubmit={posalji} className="naplata">
            <h3>Podaci za isporuku</h3>
            <fieldset className="nacin">
              <legend className="sr">Način preuzimanja</legend>
              {[['dostava', 'Dostava, plaćanje pouzećem'], ['preuzimanje', `Preuzimanje u ${FIRMA.grad}u`]].map(([v, t]) => (
                <label key={v}><input type="radio" name="nacin" value={v} checked={nacin === v} onChange={() => setNacin(v)} /> {t}</label>
              ))}
            </fieldset>
            {polje('ime', 'Ime i prezime', { autoComplete: 'name' })}
            {polje('telefon', 'Telefon', { type: 'tel', autoComplete: 'tel' })}
            {nacin === 'dostava' && <>{polje('adresa', 'Adresa', { autoComplete: 'street-address' })}{polje('grad', 'Grad', { autoComplete: 'address-level2' })}</>}
            <button className="dugme tamno" type="submit">Naruči</button>
            <p className="napomena">Ovo je skica: narudžba se ne šalje nikome i podaci se ne čuvaju.</p>
          </form>
        </section>
      )}
      {upit.length > 0 && (
        <section aria-labelledby="h-upit" className="korpa-blok">
          <h2 id="h-upit">Za ponudu</h2>
          <p className="uvod-upita">Za ove artikle cijenu javljamo na upit. Jednim dodirom šaljete cijelu listu.</p>
          <ul className="stavke">{upit.map(red)}</ul>
          <div className="upit-akcije">
            <a className="dugme akc" href={whatsapp(tekstUpita)} target="_blank" rel="noopener"><WhatsApp /> Pošalji upit na WhatsApp</a>
            <a className="dugme sekund" href={mail('Upit za ponudu', tekstUpita)}><Mail /> Pošalji emailom</a>
          </div>
        </section>
      )}
    </div>
  )
}
