import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Veza from '../dijelovi/Veza.jsx'
import { useStanje } from '../stanje.jsx'
import { km, slika } from '../podaci.js'
import { prijelaz } from '../pokreti.js'
import { FIRMA } from '../firma.js'
import { Strelica, Stit } from '../ikone.jsx'

// Narudžba u skici ništa ne šalje: podaci ostaju u pregledniku, a kupac vidi kako bi izgledala potvrda.
export default function Narudzba() {
  const { stavke, ukupno, broj, isprazni } = useStanje()
  const navigate = useNavigate()
  const [greske, setGreske] = useState({})
  if (!stavke.length) {
    return (
      <div className="prazna-stranica"><h1>Nema šta naručiti.</h1><p>Korpa je prazna.</p><Veza to="/prodavnica" className="dugme dugme--tamno dugme--velika">Pogledajte artikle <Strelica /></Veza></div>
    )
  }
  const posalji = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const g = {}
    if (!f.ime?.trim()) g.ime = 'Upišite ime i prezime.'
    if (!/^[+\d][\d\s/\-]{6,}$/.test(f.telefon?.trim() || '')) g.telefon = 'Upišite broj telefona.'
    if (!f.adresa?.trim()) g.adresa = 'Upišite adresu.'
    if (!f.grad?.trim()) g.grad = 'Upišite grad.'
    setGreske(g)
    if (Object.keys(g).length) { e.currentTarget.querySelector('[aria-invalid="true"]')?.focus(); return }
    const broj_n = 'TZ-' + String(Date.now()).slice(-6)
    sessionStorage.setItem('tz-narudzba', JSON.stringify({ broj: broj_n, ime: f.ime.trim().split(' ')[0], stavke, ukupno }))
    isprazni()
    prijelaz(navigate, '/hvala')
  }
  const polje = (ime, naslov, o = {}) => (
    <label className={`polje${greske[ime] ? ' polje--greska' : ''}`}>
      <span>{naslov}</span>
      <input name={ime} aria-invalid={!!greske[ime]} aria-describedby={greske[ime] ? `g-${ime}` : undefined} {...o} />
      {greske[ime] && <em id={`g-${ime}`}>{greske[ime]}</em>}
    </label>
  )
  return (
    <div className="korpa-stranica">
      <h1>Narudžba</h1>
      <div className="korpa-stranica__trup">
        <form className="forma" onSubmit={posalji} noValidate>
          <h2 className="mali-naslov">Podaci za dostavu</h2>
          <div className="forma__mreza">
            {polje('ime', 'Ime i prezime', { autoComplete: 'name' })}
            {polje('telefon', 'Telefon', { autoComplete: 'tel', inputMode: 'tel', placeholder: '06x xxx xxx' })}
            {polje('adresa', 'Adresa', { autoComplete: 'street-address' })}
            {polje('grad', 'Grad', { autoComplete: 'address-level2' })}
          </div>
          <label className="polje"><span>Napomena (nije obavezno)</span><textarea name="napomena" rows="3" /></label>
          <p className="forma__nap"><Stit /> Kupovina je isključivo online. Dostupnost i tačnu cijenu potvrđujemo prije slanja, a isporuka poštom traje {FIRMA.dostava}.</p>
          <button type="submit" className="dugme dugme--velika dugme--puno">Pošalji narudžbu <Strelica /></button>
          <p className="forma__probno">Ovo je skica: narudžba se nigdje ne šalje, a podaci ostaju u Vašem pregledniku.</p>
        </form>
        <aside className="sazetak">
          <h2 className="mali-naslov">Vaša korpa ({broj})</h2>
          <ul className="sazetak__lista">
            {stavke.map((s) => <li key={s.id}><img src={slika(s.img)} alt="" /><span>{s.n}<small>{s.kol} × {km(s.c)}</small></span><b>{km(s.c * s.kol)}</b></li>)}
          </ul>
          <p className="sazetak__ukupno"><span>Ukupno</span><b>{km(ukupno)}</b></p>
          <p className="sazetak__sitno">Poštarina nije uračunata.</p>
        </aside>
      </div>
    </div>
  )
}
