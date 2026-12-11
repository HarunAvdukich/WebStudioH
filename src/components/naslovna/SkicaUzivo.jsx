import { useState } from 'react'
import { skicaVrste, slug } from '../../skicaVrste.js'
import './skica-uzivo.css'

// Skica koja se slaže dok kucate: naziv firme i djelatnost daju stranicu u bojama te djelatnosti.
// Ništa se ne šalje; pravu skicu po mjeri pošaljemo besplatno (dugme vodi na /skica).
// `vrsta` zaključava djelatnost (stranice po djelatnosti), a bez nje se bira.
export default function SkicaUzivo({ vrsta, ime = 'Frizerski salon Aida', izbor = true, dugme = true }) {
  const [id, setId] = useState(vrsta || 'frizer')
  const [naziv, setNaziv] = useState(ime)
  const v = skicaVrste.find((x) => x.id === id) || skicaVrste[0]
  const prikaz = naziv.trim() || 'Vaša firma'
  const adresa = `hunar.ba/demoskica/${slug(prikaz)}`
  const poruka = encodeURIComponent(`Zdravo, želim besplatnu skicu stranice za firmu "${prikaz}" (${v.ime.toLowerCase()}).`)
  return (
    <div className="su">
      {izbor && (
        <div className="su-forma">
          <label className="su-polje">
            <span>Naziv Vaše firme</span>
            <input value={naziv} onChange={(e) => setNaziv(e.target.value.slice(0, 40))} maxLength={40} autoComplete="off" />
          </label>
          {!vrsta && (
            <div className="su-vrste" role="group" aria-label="Čime se bavite">
              {skicaVrste.map((x) => (
                <button type="button" key={x.id} className={x.id === id ? 'je-izabran' : ''} aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.ime}</button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="su-okvir">
        <div className="su-traka"><i /><i /><i /><span>{adresa}</span></div>
        <div className="su-stranica" style={{ background: v.bg, color: v.fg, '--ak': v.ak }}>
          <div className="su-red"><b>{prikaz}</b><span>Skica</span></div>
          <p className="su-naslov">{v.naslov}</p>
          <ul>{v.usluge.map((u) => <li key={u}>{u}</li>)}</ul>
          <span className="su-akcija">{v.dugme}</span>
        </div>
      </div>
      {dugme && (
        <a className="su-poziv" href={`/skica?vrsta=${id}`}>
          Pošaljite mi pravu skicu
        </a>
      )}
      <a className="su-wa" href={`https://wa.me/387603000751?text=${poruka}`} target="_blank" rel="noopener">ili tražite na WhatsAppu</a>
    </div>
  )
}
