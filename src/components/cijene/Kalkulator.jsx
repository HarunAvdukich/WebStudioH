import { useState } from 'react'
import { DioNaslov } from '../stranica/dijelovi.jsx'
import { waLink, popuni } from '../../lib/whatsapp.js'

// Kalkulator cijene: iznosi dolaze iz `kalkulator` u cijene.js, iste kao u karticama i paketu Plus.
const iznos = (n) => n.toLocaleString('de-DE')

export default function Kalkulator({ t }) {
  const [usluga, setUsluga] = useState(t.usluge[1].id)
  const [paket, setPaket] = useState('osnovno')
  const [odr, setOdr] = useState(false)
  const u = t.usluge.find((x) => x.id === usluga)
  const cijena = u[paket]
  const poruka = popuni(t.poruka, {
    usluga: u.ime.toLowerCase(),
    paket: t.paketi[paket],
    cijena: iznos(cijena),
    odrzavanje: odr ? popuni(t.uzOdrzavanje, { mj: t.odrzavanje.mjesecno }) : '',
  })
  const grupa = (oznaka, lista, vrijednost, postavi) => (
    <fieldset className="kal__grupa">
      <legend>{oznaka}</legend>
      <div className="kal__izbor">
        {lista.map(([id, ime]) => (
          <label key={id} className={`kal__opcija${vrijednost === id ? ' je-izabrano' : ''}`}>
            <input type="radio" name={oznaka} value={id} checked={vrijednost === id} onChange={() => postavi(id)} />
            <span>{ime}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
  return (
    <section className="st-dio ci-kalkulator">
      <div className="st-sirina">
        <DioNaslov nad={t.nad} naslov={t.naslov} uvod={t.uvod} />
        <div className="kal">
          <div className="kal__lijevo">
            {grupa(t.uslugaOznaka, t.usluge.map((x) => [x.id, x.ime]), usluga, setUsluga)}
            {grupa(t.paketOznaka, Object.entries(t.paketi), paket, setPaket)}
            <label className={`kal__odr${odr ? ' je-izabrano' : ''}`}>
              <input type="checkbox" checked={odr} onChange={(e) => setOdr(e.target.checked)} />
              <span>{t.odrzavanje.ime} ({t.odrzavanje.mjesecno} {t.valuta})</span>
            </label>
          </div>
          <div className="kal__desno" aria-live="polite">
            <p className="kal__red">
              <span>{t.jednokratno}</span>
              <strong>{t.od} {iznos(cijena)} {t.valuta}</strong>
            </p>
            <p className="kal__red">
              <span>{t.mjesecno}</span>
              <strong>{odr ? `${t.odrzavanje.mjesecno} ${t.valuta}` : t.nema}</strong>
            </p>
            <p className="kal__napomena">{t.napomena}</p>
            <a className="ok-dugme kal__dugme" href={waLink(poruka)} target="_blank" rel="noopener">{t.dugme}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
