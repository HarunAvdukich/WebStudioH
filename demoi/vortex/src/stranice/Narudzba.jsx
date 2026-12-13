// Naplata na jednoj stranici. U skici se ništa ne šalje, a brojevi kartica se ne traže.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Ikona } from '../dijelovi/Zajednicko.jsx'
import { Stavke } from '../dijelovi/Fioka.jsx'
import { FIRMA, KM, DOSTAVA, ukupno } from '../podaci.js'
import { useStanje } from '../stanje.jsx'

const GRESKE = { ime: 'Upišite ime i prezime.', telefon: 'Upišite broj telefona, npr. 061 123 456.', email: 'Provjerite email adresu.', adresa: 'Upišite ulicu i broj.', grad: 'Upišite grad.' }

export default function Narudzba() {
  const { korpa, kolicina, iznos, naruci } = useStanje()
  const idi = useNavigate()
  const [k, setK] = useState({ ime: '', telefon: '', email: '', adresa: '', grad: '', napomena: '' })
  const [nacin, setNacin] = useState('dostava')
  const [placanje, setPlacanje] = useState('pouzece')
  const [probano, setProbano] = useState(false)
  const [poslano, setPoslano] = useState(false)

  if (!korpa.length && !poslano) {
    return (
      <section className="odjel prazno">
        <h1>Korpa je prazna</h1>
        <p>Složite krevet ili dodajte madrac, pa naručite online.</p>
        <Link className="dugme veliko" to="/slozi" viewTransition>Složite svoj krevet <Ikona ime="strelica" /></Link>
      </section>
    )
  }

  const fali = {
    ime: !k.ime.trim(),
    telefon: !/^[\d\s+/-]{8,}$/.test(k.telefon.trim()),
    email: k.email.trim() !== '' && !/^\S+@\S+\.\S+$/.test(k.email.trim()),
    adresa: nacin === 'dostava' && !k.adresa.trim(),
    grad: nacin === 'dostava' && !k.grad.trim(),
  }
  const potvrdi = (e) => {
    e.preventDefault()
    setProbano(true)
    const prvo = ['ime', 'telefon', 'email', 'adresa', 'grad'].find((x) => fali[x])
    if (prvo) { document.getElementById(`n-${prvo}`).focus(); return }
    setPoslano(true)
    const broj = naruci({ kupac: k, nacin, placanje })
    idi(`/potvrda/${broj}`)
  }
  const polje = (kljuc, naziv, ostalo = {}) => (
    <label className="polje">
      <span>{naziv}</span>
      <input id={`n-${kljuc}`} value={k[kljuc]} onChange={(e) => setK((x) => ({ ...x, [kljuc]: e.target.value }))} aria-invalid={probano && !!fali[kljuc]} {...ostalo} />
      {probano && fali[kljuc] && <small className="greska">{GRESKE[kljuc]}</small>}
    </label>
  )
  const opcija = (ime, vrijednost, trenutna, postavi, naslov, opis, ugaseno) => (
    <label className={`opcija${ugaseno ? ' ugaseno' : ''}`}>
      <input type="radio" name={ime} checked={trenutna === vrijednost} disabled={ugaseno} onChange={() => postavi(vrijednost)} />
      <span><b>{naslov}</b><small>{opis}</small></span>
    </label>
  )

  return (
    <section className="odjel narudzba">
      <header className="naslov"><h1>Online narudžba</h1><p>Tri kratka koraka. Zovemo Vas da potvrdimo mjeru i štof prije izrade.</p></header>
      <form className="naplata" onSubmit={potvrdi} noValidate>
        <div>
          <fieldset>
            <legend>1. Vaši podaci</legend>
            {polje('ime', 'Ime i prezime', { autoComplete: 'name' })}
            <div className="dva">
              {polje('telefon', 'Telefon', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
              {polje('email', 'Email (nije obavezno)', { type: 'email', autoComplete: 'email' })}
            </div>
          </fieldset>
          <fieldset>
            <legend>2. Preuzimanje</legend>
            {opcija('nacin', 'dostava', nacin, setNacin, 'Dostava na adresu', `${KM(DOSTAVA)}, probna cijena`)}
            {opcija('nacin', 'showroom', nacin, setNacin, 'Preuzimam u showroomu', FIRMA.adresa)}
            {nacin === 'dostava' && (
              <>
                {polje('adresa', 'Ulica i broj', { autoComplete: 'street-address' })}
                <div className="dva">
                  {polje('grad', 'Grad', { autoComplete: 'address-level2' })}
                  {polje('napomena', 'Napomena za dostavu', { placeholder: 'Sprat, lift...' })}
                </div>
              </>
            )}
          </fieldset>
          <fieldset>
            <legend>3. Plaćanje</legend>
            {opcija('placanje', 'pouzece', placanje, setPlacanje, 'Pouzećem', 'Plaćate kad preuzmete.')}
            {opcija('placanje', 'racun', placanje, setPlacanje, 'Uplatom na račun', 'Podatke za uplatu dobijete uz potvrdu.')}
            {opcija('placanje', 'kartica', placanje, setPlacanje, 'Karticom online', 'Uključuje se u pravoj verziji shopa.', true)}
          </fieldset>
        </div>

        <aside className="racun">
          <h2>Vaša narudžba</h2>
          <Stavke stavke={korpa} mijenjaj={kolicina} />
          <p className="red"><span>Međuzbir</span><span>{KM(iznos)}</span></p>
          <p className="red"><span>Dostava</span><span>{nacin === 'dostava' ? KM(DOSTAVA) : 'bez naknade'}</span></p>
          <p className="red ukupno"><span>Ukupno</span><b>{KM(ukupno(korpa, nacin))}</b></p>
          <button type="submit" className="dugme veliko">Potvrdite narudžbu <Ikona ime="strelica" /></button>
          <p className="sitno">Skica shopa: ništa se ne šalje i ne naplaćuje. Probne cijene Vortex potvrđuje prije objave.</p>
        </aside>
      </form>
    </section>
  )
}
