// Upit umjesto naplate: poruka se sama napiše, kupac je pošalje na WhatsApp, Viber ili email.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Ikona } from '../dijelovi/Zajednicko.jsx'
import { FIRMA, KM, porukaUpita } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import { slika } from '../slike.js'

export default function Upit() {
  const { upit, kolicina, isprazni } = useStanje()
  const [kupac, setKupac] = useState({ ime: '', grad: '', telefon: '', napomena: '' })
  const [probano, setProbano] = useState(false)
  const [kopirano, setKopirano] = useState(false)

  if (!upit.length) {
    return (
      <section className="odjel prazno">
        <h1>Upit je prazan</h1>
        <p>Složite krevet ili dodajte madrac, pa ovdje dobijete gotovu poruku za nas.</p>
        <Link className="dugme veliko" to="/slozi" viewTransition>Složite svoj krevet <Ikona ime="strelica" /></Link>
      </section>
    )
  }

  const fali = { ime: !kupac.ime.trim(), telefon: !/^[\d\s+/-]{8,}$/.test(kupac.telefon.trim()) }
  const poruka = porukaUpita(upit, kupac)
  const posalji = (e) => {
    setProbano(true)
    if (fali.ime || fali.telefon) { e.preventDefault(); document.getElementById(fali.ime ? 'u-ime' : 'u-telefon').focus() }
  }
  const kopiraj = async () => {
    try { await navigator.clipboard.writeText(poruka); setKopirano(true) } catch { document.getElementById('u-poruka').select() }
  }
  const polje = (kljuc, naziv, ostalo = {}, greska) => (
    <label className="polje">
      <span>{naziv}</span>
      <input id={`u-${kljuc}`} value={kupac[kljuc]} onChange={(e) => { setKupac((k) => ({ ...k, [kljuc]: e.target.value })); setKopirano(false) }}
        aria-invalid={probano && fali[kljuc]} {...ostalo} />
      {probano && fali[kljuc] && <small className="greska">{greska}</small>}
    </label>
  )
  const zbir = upit.reduce((z, x) => z + (x.cijena || 0) * x.kol, 0)
  const bezCijene = upit.filter((x) => !x.cijena).length

  return (
    <section className="odjel upit">
      <header className="naslov"><h1>Vaš upit</h1><p>Provjerite stavke, upišite ime i telefon i pošaljite.</p></header>
      <div className="upit-mreza">
        <div>
          <ul className="stavke">
            {upit.map((x) => (
              <li key={x.kljuc}>
                <img src={slika(x.img)} alt="" />
                <div>
                  <Link to={`/proizvod/${x.slug}`} viewTransition>{x.ime}</Link>
                  <p>{[x.mjera, x.madrac && `madrac ${x.madrac}`, x.stof && `štof ${x.stof}`, x.boja, x.kutije].filter(Boolean).join(' · ')}</p>
                  <p><b>{x.cijena ? KM(x.cijena * x.kol) : 'Cijena na upit'}</b></p>
                </div>
                <div className="kolicina">
                  <button type="button" onClick={() => kolicina(x.kljuc, x.kol - 1)} aria-label={x.kol === 1 ? `Ukloni ${x.ime}` : `Manje: ${x.ime}`}><Ikona ime={x.kol === 1 ? 'zatvori' : 'minus'} v={16} /></button>
                  <span aria-live="polite">{x.kol}</span>
                  <button type="button" onClick={() => kolicina(x.kljuc, x.kol + 1)} aria-label={`Još jedan: ${x.ime}`}><Ikona ime="plus" v={16} /></button>
                </div>
              </li>
            ))}
          </ul>
          {zbir > 0 && <p className="zbir">Poznate cijene: <b>{KM(zbir)}</b>{bezCijene ? `, a za ${bezCijene === 1 ? 'jednu stavku' : 'ostale stavke'} šaljemo ponudu.` : '.'}</p>}
          <button type="button" className="veza" onClick={isprazni}>Isprazni upit</button>
        </div>

        <form className="slanje" onSubmit={(e) => e.preventDefault()} noValidate>
          {polje('ime', 'Ime i prezime', { autoComplete: 'name' }, 'Upišite ime.')}
          {polje('telefon', 'Telefon', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' }, 'Upišite broj telefona, npr. 061 123 456.')}
          {polje('grad', 'Grad (za dostavu)', { autoComplete: 'address-level2' })}
          {polje('napomena', 'Napomena', { placeholder: 'Sprat bez lifta, rok, pitanje...' })}
          <label className="polje">
            <span>Poruka koja se šalje</span>
            <textarea id="u-poruka" readOnly rows={Math.min(12, poruka.split('\n').length + 1)} value={poruka} />
          </label>
          <div className="radnje">
            <a className="dugme veliko" href={`https://wa.me/${FIRMA.mobiteli[0].e164}?text=${encodeURIComponent(poruka)}`} target="_blank" rel="noopener noreferrer" onClick={posalji}>Pošalji na WhatsApp</a>
            <a className="dugme tanko" href={`viber://chat?number=%2B${FIRMA.mobiteli[0].e164}&draft=${encodeURIComponent(poruka)}`} onClick={posalji}>Viber</a>
            <a className="dugme tanko" href={`mailto:${FIRMA.mail}?subject=${encodeURIComponent('Upit sa web shopa')}&body=${encodeURIComponent(poruka)}`} onClick={posalji}>Email</a>
            <button type="button" className="dugme tanko" onClick={kopiraj}><Ikona ime={kopirano ? 'kvacica' : 'kopiraj'} />{kopirano ? 'Kopirano' : 'Kopiraj'}</button>
          </div>
          <p className="sitno">Ovo je skica shopa: ništa se ne šalje dok sami ne potvrdite u aplikaciji.</p>
        </form>
      </div>
    </section>
  )
}
