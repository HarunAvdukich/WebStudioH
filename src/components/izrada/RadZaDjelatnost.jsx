import { Link } from 'react-router-dom'
import DvaTelefona from './DvaTelefona.jsx'
import { poSlugu } from '../../stranice/dokaz.js'
import { SNIMCI } from '../../stranice/gradRadovi.js'
import { recenzije } from '../../recenzije.js'

// Jedan stvaran rad na stranici djelatnosti: rad iz te djelatnosti, a kad ga nema, to piše odmah
// ispod naslova i stoji najsličniji, sa objašnjenjem u čemu je sličan. Tekst je u djelatnostRadovi.js.
export default function RadZaDjelatnost({ t }) {
  const rad = poSlugu(t.rad)
  const { tel, potpis } = SNIMCI[t.rad]
  const citat = recenzije[t.rad]
  const naslov = t.naslov || ['Najbliži rad', 'koji možete otvoriti.']
  return (
    <section className="st-dio dj-rad" id="rad" aria-labelledby="rad-naslov">
      <div className="st-sirina dj-rad__in">
        <div>
          <h2 className="st-h2" id="rad-naslov">{naslov[0]} <span>{naslov[1]}</span></h2>
          {t.nemamo && <p className="dj-rad__nemamo">{t.nemamo}</p>}
          <p className="gr-tekst">{t.tekst}</p>
          <p className="iz-rad__veze">
            <a href={rad.url} target="_blank" rel="noopener">Otvorite {rad.koga || rad.ime}</a>
            <Link to={`/radovi/${rad.slug}`}>Kako smo je napravili</Link>
            {t.veza && <Link to={t.veza.put}>{t.veza.ime}</Link>}
          </p>
        </div>
        <DvaTelefona tel={tel}>{potpis}</DvaTelefona>
        <div className="iz-rad gr-dokaz">
          <p className="iz-rad__broj"><b>{t.broj.broj}</b> {t.broj.uz}</p>
          {citat && (
            <blockquote>
              <p>{citat.bs}</p>
              <cite>{citat.ime}</cite>
            </blockquote>
          )}
          <p className="gr-jos">Radili smo i na još dosta projekata. <Link to="/radovi">Pogledajte radove</Link> ili nas pitajte za primjer iz Vaše branše.</p>
        </div>
      </div>
    </section>
  )
}
