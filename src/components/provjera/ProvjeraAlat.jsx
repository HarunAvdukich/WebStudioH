import { useState } from 'react'
import { Link } from 'react-router-dom'
import { normalizirajAdresu, rijecOcjene } from '../../lib/provjera.js'
import { pageSpeed } from '../stranica/dijelovi.jsx'
import { waLink, popuni } from '../../lib/whatsapp.js'
import { prati } from '../../lib/statistika.js'

// Besplatna provjera sajta: upiše se adresa, funkcija /api/provjera vrati nalaze, a ovdje se
// pokažu kao ocjena, spisak "popravite prvo" i spisak onoga što je u redu. Bez JavaScripta
// stranica pokazuje samo objašnjenje (alat se crta u pregledniku).
export default function ProvjeraAlat({ t }) {
  const [unos, setUnos] = useState('')
  const [stanje, setStanje] = useState('unos') // unos | radim | gotovo | greska
  const [poruka, setPoruka] = useState('')
  const [izvjestaj, setIzvjestaj] = useState(null)

  async function posalji(e) {
    e.preventDefault()
    const adresa = normalizirajAdresu(unos)
    if (!adresa) {
      setStanje('greska')
      setPoruka(t.alat.nepravilna)
      return
    }
    setStanje('radim')
    setPoruka('')
    try {
      const r = await fetch(`/api/provjera?url=${encodeURIComponent(adresa)}`)
      const podaci = await r.json().catch(() => ({}))
      if (!r.ok) {
        setStanje('greska')
        setPoruka(podaci.greska === 'nedostupno' || podaci.greska === 'status' ? t.alat.nedostupno : podaci.greska === 'nije-stranica' ? t.alat.nijeStranica : podaci.greska === 'adresa' ? t.alat.nepravilna : t.alat.greska)
        return
      }
      setIzvjestaj(podaci)
      setStanje('gotovo')
      prati('Provjera sajta')
    } catch {
      setStanje('greska')
      setPoruka(t.alat.greska)
    }
  }

  const r = t.alat.rezultat
  const popraviti = izvjestaj?.nalazi.filter((n) => n.stanje === 'popravi').sort((a, b) => b.tezina - a.tezina) || []
  const uredu = izvjestaj?.nalazi.filter((n) => n.stanje === 'ok') || []
  const adresaZaPrikaz = izvjestaj ? izvjestaj.adresa.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''

  return (
    <div className="pv">
      <form className="pa pv-forma" onSubmit={posalji} noValidate>
        <label htmlFor="pv-adresa">{t.alat.oznaka}</label>
        <input id="pv-adresa" value={unos} onChange={(e) => { setUnos(e.target.value); if (stanje === 'greska') setStanje('unos') }} inputMode="url" autoComplete="off" placeholder={t.alat.prazno} aria-describedby="pv-poruka" />
        <div className="pa-akcije">
          <button className="ok-dugme" type="submit" disabled={stanje === 'radim'}>{stanje === 'radim' ? t.alat.radim : t.alat.dugme}</button>
        </div>
        <p id="pv-poruka" className={stanje === 'greska' ? 'pa-nap pv-greska' : 'pa-nap'} role={stanje === 'greska' ? 'alert' : undefined}>{stanje === 'greska' ? poruka : t.alat.napomena}</p>
      </form>

      {stanje === 'gotovo' && izvjestaj && (
        <div className="pv-izvjestaj" aria-live="polite">
          <header className="pv-vrh">
            <div className="pv-ocjena" style={{ '--o': izvjestaj.ocjena }} role="img" aria-label={`${r.ocjena} ${izvjestaj.ocjena} ${r.od}`}>
              <strong>{izvjestaj.ocjena}</strong>
              <span>{r.od}</span>
            </div>
            <div>
              <p className="st-nad">{r.nad} {adresaZaPrikaz}</p>
              <h3>{rijecOcjene(izvjestaj.ocjena)}</h3>
              <p>{popuni(r.sazetak, { u: izvjestaj.uredu, n: izvjestaj.ukupno, p: izvjestaj.popraviti })}</p>
            </div>
          </header>

          {popraviti.length > 0 && (
            <section>
              <h4>{r.popraviti}</h4>
              <ul className="pv-lista pv-lista--popravi">
                {popraviti.map((n) => (
                  <li key={n.id}><strong>{n.naslov}</strong><span>{n.nalaz}</span></li>
                ))}
              </ul>
            </section>
          )}
          {uredu.length > 0 && (
            <section>
              <h4>{r.uredu}</h4>
              <ul className="pv-lista pv-lista--ok">
                {uredu.map((n) => (
                  <li key={n.id}><strong>{n.naslov}</strong><span>{n.nalaz}</span></li>
                ))}
              </ul>
            </section>
          )}

          <p className="pa-nap">{r.mjerenje}</p>
          <div className="pa-akcije">
            <Link className="ok-dugme" to="/skica">{r.skica}</Link>
            <a className="ox-link" href={pageSpeed(izvjestaj.adresa, 'mobile')} target="_blank" rel="noopener">{r.brzina}</a>
            <a className="ox-link" href={waLink(`Zdravo, provjerio sam stranicu ${adresaZaPrikaz} i dobio ${izvjestaj.ocjena} od 100. Možete li mi reći šta prvo popraviti?`)} target="_blank" rel="noopener">{r.posalji}</a>
          </div>
        </div>
      )}
    </div>
  )
}
