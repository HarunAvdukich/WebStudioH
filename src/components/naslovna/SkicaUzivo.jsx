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
  const poruka = encodeURIComponent(`Zdravo, želim besplatnu skicu stranice po mjeri za firmu "${prikaz}" (${v.ime.toLowerCase()}).`)
  // Cijela skica u novom prozoru: isti šablon kao hladni mailovi, sa stalnim pozivom na dnu.
  // Statični fajl, da naziv ne pogodi stvarnu skicu neke firme (ona je na /demoskica/<slug>).
  const cijela = `/demoskica.html?${new URLSearchParams({ ime: prikaz, vrsta: id, sablon: '1' })}`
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
          <div className="su-red"><b>{prikaz}</b><span>Šablon</span></div>
          <p className="su-naslov">{v.naslov}</p>
          <ul>{v.usluge.map((u) => <li key={u}>{u}</li>)}</ul>
          <span className="su-akcija">{v.dugme}</span>
        </div>
      </div>
      {dugme && (
        <>
          <p className="su-nap">Ovo je šablon za {v.ime.toLowerCase()}. Otvorite ga cijelog i probajte, a skicu sa Vašim podacima pravimo besplatno. I šablon i skica su bez obaveze.</p>
          <a className="su-poziv" href={cijela} target="_blank" rel="noopener" data-bez-zavjese>Otvorite cijelu skicu</a>
        </>
      )}
      <a className="su-wa" href={`https://wa.me/387603000751?text=${poruka}`} target="_blank" rel="noopener">Tražim besplatnu skicu po mjeri</a>
    </div>
  )
}
