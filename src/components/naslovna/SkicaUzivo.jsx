import { useState } from 'react'
import { skicaVrsta, NA_POCETNOJ, slug } from '../../skicaVrste.js'
import './skica-uzivo.css'

// Skica koja se slaže dok kucate: naziv firme i djelatnost daju stranicu u bojama te djelatnosti.
// Boje, naslov, usluge i dugme su isti kao u punoj skici (src/skicaVrste.js).
// Ništa se ne šalje; pravu skicu po mjeri pošaljemo besplatno (dugme vodi na /skica).
// `vrsta` zaključava djelatnost (stranice po djelatnosti), a bez nje se bira.
export default function SkicaUzivo({ vrsta, ime = 'Frizerski salon Aida', izbor = true, dugme = true }) {
  const [id, setId] = useState(vrsta || 'frizer')
  const [naziv, setNaziv] = useState(ime)
  const v = skicaVrsta(id)
  const prikaz = naziv.trim() || 'Vaša firma'
  const adresa = `${slug(prikaz)}.ba`
  const poruka = encodeURIComponent(`Zdravo, želim besplatnu skicu stranice po mjeri za firmu "${prikaz}" (${v.ime.toLowerCase()}).`)
  // Cijela skica u novom prozoru: isti šablon kao hladni mailovi, sa stalnim pozivom na dnu.
  // Statični fajl, da naziv ne pogodi stvarnu skicu neke firme (ona je na /demoskica/<slug>).
  const cijela = `/demoskica.html?${new URLSearchParams({ ime: prikaz, vrsta: id, sablon: '1' })}`
  return (
    <div className="skz">
      {izbor && (
        <div className="skz-forma">
          <label className="skz-polje">
            <span>Naziv Vaše firme</span>
            <input value={naziv} onChange={(e) => setNaziv(e.target.value.slice(0, 40))} maxLength={40} autoComplete="off" />
          </label>
          {!vrsta && (
            <div className="skz-vrste" role="group" aria-label="Čime se bavite">
              {NA_POCETNOJ.map(skicaVrsta).map((x) => (
                <button type="button" key={x.id} className={x.id === id ? 'je-izabran' : ''} aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.kratko || x.ime}</button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="skz-okvir">
        <div className="skz-traka"><i /><i /><i /><span>{adresa}</span></div>
        <div className={`skz-stranica je-${v.pismo}`} style={{ background: v.paleta.bg, color: v.paleta.fg, '--ak': v.paleta.ak, '--ak-tekst': v.paleta.akTekst }}>
          <div className="skz-red"><b>{prikaz}</b><span>Šablon</span></div>
          <p className="skz-naslov">{v.naslov}</p>
          <ul>{v.usluge.slice(0, 4).map(([u]) => <li key={u}>{u}</li>)}</ul>
          <span className="skz-akcija">{v.dugme}</span>
        </div>
      </div>
      {dugme && (
        <>
          <p className="skz-nap">Ovo je šablon. Skicu sa Vašim podacima pravimo besplatno.</p>
          <a className="skz-poziv" href={cijela} target="_blank" rel="noopener" data-bez-zavjese>Otvorite cijelu skicu</a>
        </>
      )}
      <a className="skz-wa" href={`https://wa.me/387603000751?text=${poruka}`} target="_blank" rel="noopener">Tražim besplatnu skicu po mjeri</a>
    </div>
  )
}
