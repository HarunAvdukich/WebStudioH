import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useKorpa } from '../korpa.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { slika, km, useKatalog } from '../podaci.js'
import { useVozilo, imeVozila } from '../vozilo.jsx'

export default function Korpa() {
  const { stavke, ukupno, isprazni } = useKorpa()
  const k = useKatalog()
  const { vozilo } = useVozilo()
  const idi = useNavigate()
  const [nacin, setNacin] = useState('dostava')

  if (!stavke.length) {
    return (
      <div className="sirina prazna-stranica">
        <h1>Korpa je prazna.</h1>
        <p>Kliknite dio na autu ili ga potražite po nazivu.</p>
        <Link className="dugme tamno" to="/">Na početnu</Link>
      </div>
    )
  }
  const posalji = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const narudzba = { ...f, stavke, ukupno }
    isprazni()
    idi('/narudzba', { state: narudzba })
  }
  const polje = (ime, tekst, props) => <label><span>{tekst}</span><input name={ime} required {...props} /></label>
  return (
    <div className="sirina korpa-str">
      <section aria-labelledby="h-korpa">
        <h1 id="h-korpa">Vaša korpa</h1>
        <ul className="stavke">
          {stavke.map((x) => (
            <li key={x.id}>
              <img src={slika(x.img)} alt="" width="88" height="88" />
              <div><Link to={`/artikal/${x.s}`}>{x.n}</Link><small>Šifra {x.id}</small></div>
              <Kolicina x={x} />
              <b>{km(x.c * x.kol)}</b>
            </li>
          ))}
        </ul>
        <p className="zbir"><span>Ukupno za artikle</span><strong>{km(ukupno)}</strong></p>
      </section>
      <form onSubmit={posalji} className="naplata">
        <h2>Podaci za isporuku</h2>
        <fieldset className="nacin">
          <legend className="sr">Način preuzimanja</legend>
          {[['dostava', 'Dostava, plaćanje pouzećem'], ['preuzimanje', 'Preuzimanje u Sarajevu']].map(([v, t]) => (
            <label key={v}><input type="radio" name="nacin" value={v} checked={nacin === v} onChange={() => setNacin(v)} /> {t}</label>
          ))}
        </fieldset>
        {polje('ime', 'Ime i prezime', { autoComplete: 'name' })}
        {polje('telefon', 'Telefon', { type: 'tel', autoComplete: 'tel' })}
        {nacin === 'dostava' && <>{polje('adresa', 'Adresa', { autoComplete: 'street-address' })}{polje('grad', 'Grad', { autoComplete: 'address-level2' })}</>}
        <label><span>Vozilo ili broj šasije, da provjerimo da dio odgovara</span><input name="vozilo" defaultValue={imeVozila(k, vozilo)} /></label>
        <button className="dugme tamno" type="submit">Naruči</button>
        <p className="napomena">Ovo je skica: narudžba se ne šalje nikome i podaci se ne čuvaju.</p>
      </form>
    </div>
  )
}
