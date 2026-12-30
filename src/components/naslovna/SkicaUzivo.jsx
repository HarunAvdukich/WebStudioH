import { useState } from 'react'
import { skicaVrsta, skicaVrste, NA_POCETNOJ, slug } from '../../skicaVrste.js'
import { prepoznajPosao, uzPosao } from '../../skicaPoslovi.js'
import { skicaVrsteEn } from '../../skicaVrste.en.js'
import { jednomPoPosjeti, prati } from '../../lib/statistika.js'
import './skica-uzivo.css'

// Skica koja se slaže dok kucate: naziv firme i djelatnost daju stranicu u bojama te djelatnosti.
// Boje, naslov, usluge i dugme su isti kao u punoj skici (src/skicaVrste.js).
// Ništa se ne šalje; pravu skicu po mjeri pošaljemo besplatno (dugme vodi na /skica).
// `vrsta` zaključava djelatnost (stranice po djelatnosti), a bez nje se bira.
// `pocetna` samo bira prvu, `sve` nudi cijeli spisak (stranica /skica): tada je to forma, pa bez
// JavaScripta otvori isti šablon, a `naTrazi` prenese naziv i djelatnost u formu za skicu po mjeri.
// Mjeri se da li je neko probao (jednom po posjeti), otvorio cijelu skicu i tražio svoju. Upisani
// naziv firme se nikad ne šalje, samo djelatnost.
// Na engleskom nema pune skice (šablon je na bosanskom), pa dugme vodi na poruku.
const TEKST = {
  bs: {
    ime: 'Frizerski salon Aida', prazno: 'Vaša firma', domena: 'ba', polje: 'Naziv Vaše firme', izbor: 'Čime se bavite', sablon: 'Šablon',
    napomena: 'Ovo je šablon. Skicu sa Vašim podacima pravimo besplatno.', cijela: 'Otvorite cijelu skicu', trazim: 'Tražim besplatnu skicu po mjeri',
    poruka: (f, d) => `Zdravo, želim besplatnu skicu stranice po mjeri za firmu "${f}" (${d}).`,
  },
  en: {
    ime: 'Aida Hair Studio', prazno: 'Your company', domena: 'com', polje: 'Your company name', izbor: 'What you do', sablon: 'Template',
    napomena: 'This is a template. We make a sketch with your details for free.', trazim: 'Ask for a free sketch like this',
    poruka: (f, d) => `Hi, I would like a free sketch of a website for "${f}" (${d}).`,
  },
}
const vrstaNa = (jezik, id, naziv) => {
  const v = skicaVrsta(id)
  if (jezik === 'en') return { ...v, kratko: undefined, ...skicaVrsteEn[id] }
  const p = uzPosao(v, naziv)
  return { ...p, usluge: p.usluge.map((u) => u.naziv || u[0]) }
}

export default function SkicaUzivo({ vrsta, pocetna, sve = false, jezik = 'bs', ime, izbor = true, dugme = true, napomena = true, naTrazi }) {
  const t = TEKST[jezik]
  const [id, setId] = useState(vrsta || pocetna || 'frizer')
  const [naziv, setNaziv] = useState(ime || t.ime)
  // Dok posjetilac sam ne izabere djelatnost, bira je naziv: "Keramika Hadžić" je majstor.
  const [rucno, setRucno] = useState(false)
  const v = vrstaNa(jezik, id, naziv)
  const probao = (sta, djelatnost) => { if (jednomPoPosjeti('skica-proba')) prati('Skica proba', { sta, djelatnost }) }
  const upisi = (e) => {
    const novi = e.target.value.slice(0, 40)
    const p = !vrsta && !rucno && jezik === 'bs' ? prepoznajPosao(novi) : null
    setNaziv(novi)
    if (p) setId(p.vrsta)
    probao('naziv', p ? p.vrsta : id)
  }
  const izaberi = (x) => { setId(x); setRucno(true); probao('djelatnost', x) }
  // Prepoznata djelatnost koje nema među šest ponuđenih dobije svoje dugme na kraju.
  const ponudene = NA_POCETNOJ.includes(id) ? NA_POCETNOJ : [...NA_POCETNOJ, id]
  const prikaz = naziv.trim() || t.prazno
  const adresa = `${slug(prikaz)}.${t.domena}`
  const poruka = encodeURIComponent(t.poruka(prikaz, v.ime.toLowerCase()))
  // Cijela skica u novom prozoru: isti šablon kao hladni mailovi, sa stalnim pozivom na dnu.
  // Statični fajl, da naziv ne pogodi stvarnu skicu neke firme (ona je na /demoskica/<slug>).
  const cijela = `/demoskica.html?${new URLSearchParams({ ime: prikaz, vrsta: id, sablon: '1' })}`
  const Okvir = sve ? 'form' : 'div'
  const forma = sve ? { action: '/demoskica.html', method: 'get', target: '_blank', onSubmit: () => prati('Skica otvorena', { djelatnost: id }) } : {}
  return (
    <Okvir className="skz" {...forma}>
      {sve && <input type="hidden" name="sablon" value="1" />}
      {izbor && (
        <div className="skz-forma">
          <label className="skz-polje">
            <span>{t.polje}</span>
            <input name={sve ? 'ime' : undefined} value={naziv} onChange={upisi} maxLength={40} autoComplete="off" />
          </label>
          {sve && (
            <label className="skz-polje">
              <span>{t.izbor}</span>
              <select name="vrsta" value={id} onChange={(e) => izaberi(e.target.value)}>
                {skicaVrste.map((x) => <option key={x.id} value={x.id}>{x.izbor}</option>)}
              </select>
            </label>
          )}
          {!vrsta && !sve && (
            <div className="skz-vrste" role="group" aria-label={t.izbor}>
              {ponudene.map((i) => vrstaNa(jezik, i)).map((x) => (
                <button type="button" key={x.id} className={x.id === id ? 'je-izabran' : ''} aria-pressed={x.id === id} onClick={() => izaberi(x.id)}>{x.kratko || x.ime}</button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="skz-okvir">
        <div className="skz-traka"><i /><i /><i /><span>{adresa}</span></div>
        <div className={`skz-stranica je-${v.pismo}`} style={{ background: v.paleta.bg, color: v.paleta.fg, '--ak': v.paleta.ak, '--ak-tekst': v.paleta.akTekst }}>
          <div className="skz-red"><b>{prikaz}</b><span>{t.sablon}</span></div>
          <p className="skz-naslov">{v.naslov}</p>
          <ul>{v.usluge.slice(0, 4).map((u) => <li key={u}>{u}</li>)}</ul>
          <span className="skz-akcija">{v.dugme}</span>
        </div>
      </div>
      {dugme && napomena && <p className="skz-nap">{t.napomena}</p>}
      {sve && <button className="skz-poziv" type="submit">{t.cijela}</button>}
      {dugme && !sve && t.cijela && <a className="skz-poziv" href={cijela} target="_blank" rel="noopener" data-bez-zavjese onClick={() => prati('Skica otvorena', { djelatnost: id })}>{t.cijela}</a>}
      {naTrazi ? (
        <a className="skz-wa" href="#forma" onClick={() => { prati('Skica tražena', { djelatnost: id }); naTrazi({ ime: naziv.trim(), djelatnost: v.usluge && v.oznaka !== skicaVrsta(id).oznaka ? v.oznaka : v.izbor }) }}>{t.trazim}</a>
      ) : (
        <a className={t.cijela ? 'skz-wa' : 'skz-poziv'} href={`https://wa.me/387603000751?text=${poruka}`} target="_blank" rel="noopener" onClick={() => prati('Skica tražena', { djelatnost: id })}>{t.trazim}</a>
      )}
    </Okvir>
  )
}
