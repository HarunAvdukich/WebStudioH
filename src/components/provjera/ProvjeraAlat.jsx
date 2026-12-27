import { useState } from 'react'
import { Link } from 'react-router-dom'
import { normalizirajAdresu, rijecOcjene } from '../../lib/provjera.js'
import { pageSpeed, VrhDvoje } from '../stranica/dijelovi.jsx'
import { waLink, popuni } from '../../lib/whatsapp.js'
import { prati } from '../../lib/statistika.js'

const poVaznosti = (nalazi) => nalazi.filter((n) => n.stanje === 'popravi').sort((a, b) => b.tezina - a.tezina)

// Kartica sa ocjenom i tri najvažnije popravke. Dok se ne upiše adresa, pokazuje primjer.
function Sazetak({ r, izvjestaj, naslov }) {
  return (
    <div className="pv-kartica">
      <p className="pv-kartica__ime">{naslov}</p>
      <div className="pv-vrh">
        <div className="pv-ocjena" style={{ '--o': izvjestaj.ocjena }} role="img" aria-label={`${r.ocjena} ${izvjestaj.ocjena} ${r.od}`}>
          <strong>{izvjestaj.ocjena}</strong>
          <span>{r.od}</span>
        </div>
        <div>
          <h2>{rijecOcjene(izvjestaj.ocjena)}</h2>
          <p>{popuni(r.sazetak, { u: izvjestaj.uredu, n: izvjestaj.ukupno, p: izvjestaj.popraviti })}</p>
        </div>
      </div>
      {izvjestaj.popraviti > 0 && (
        <ul className="pv-prvo">
          {poVaznosti(izvjestaj.nalazi).slice(0, 3).map((n) => (
            <li key={n.id}><strong>{n.naslov}</strong><span>{n.nalaz}</span></li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Besplatna provjera sajta: polje je na prvom ekranu, uz naslov. Funkcija /api/provjera
// vrati nalaze, pa kartica desno pokaže ocjenu te stranice, a ispod je cijeli izvještaj.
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
  const popraviti = izvjestaj ? poVaznosti(izvjestaj.nalazi) : []
  const uredu = izvjestaj?.nalazi.filter((n) => n.stanje === 'ok') || []
  const adresaZaPrikaz = izvjestaj ? izvjestaj.adresa.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
  const gotovo = stanje === 'gotovo' && izvjestaj

  return (
    <>
      <VrhDvoje
        {...t.vrh}
        desno={
          <div aria-live="polite">
            <Sazetak r={r} izvjestaj={gotovo ? izvjestaj : t.primjer} naslov={gotovo ? `${r.nad} ${adresaZaPrikaz}` : r.primjer} />
          </div>
        }
      >
      <form className="pa pv-forma" onSubmit={posalji} noValidate>
        <label htmlFor="pv-adresa">{t.alat.oznaka}</label>
        <input id="pv-adresa" value={unos} onChange={(e) => { setUnos(e.target.value); if (stanje === 'greska') setStanje('unos') }} inputMode="url" autoComplete="off" placeholder={t.alat.prazno} aria-describedby="pv-poruka" />
        <div className="pa-akcije">
          <button className="ok-dugme" type="submit" disabled={stanje === 'radim'}>{stanje === 'radim' ? t.alat.radim : t.alat.dugme}</button>
        </div>
        <p id="pv-poruka" className={stanje === 'greska' ? 'pa-nap pv-greska' : 'pa-nap'} role={stanje === 'greska' ? 'alert' : undefined}>{stanje === 'greska' ? poruka : t.alat.napomena}</p>
      </form>
      </VrhDvoje>

      {gotovo && (
        <section className="st-dio pv-cijeli">
        <div className="st-sirina pv-izvjestaj">
          <h2 className="st-h2">{r.cijeli}</h2>

          {popraviti.length > 0 && (
            <section>
              <h3>{r.popraviti}</h3>
              <ul className="pv-lista pv-lista--popravi">
                {popraviti.map((n) => (
                  <li key={n.id}><strong>{n.naslov}</strong><span>{n.nalaz}</span></li>
                ))}
              </ul>
            </section>
          )}
          {uredu.length > 0 && (
            <section>
              <h3>{r.uredu}</h3>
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
            <a className="ox-link" href={waLink(`Zdravo, stranica ${adresaZaPrikaz} je na provjeri dobila ${izvjestaj.ocjena} od 100. Možete li mi reći šta prvo popraviti?`)} target="_blank" rel="noopener">{r.posalji}</a>
          </div>
        </div>
        </section>
      )}
    </>
  )
}
