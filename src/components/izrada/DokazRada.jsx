import { Link } from 'react-router-dom'
import { poSlugu } from '../../stranice/dokaz.js'
import { recenzije } from '../../recenzije.js'
import { waLink } from '../../lib/whatsapp.js'

// Dokaz na prodajnoj stranici: jedan glavni rad (snimak, brojka i riječi klijenta), jedan uz
// njega i poziv sa porukom koja kaže šta kupac želi. Podaci su iz radovi.js i recenzije.js.
function Citat({ slug }) {
  const k = recenzije[slug]
  return k ? (
    <blockquote>
      <p>{k.bs}</p>
      <cite>{k.cime}</cite>
    </blockquote>
  ) : null
}

export default function DokazRada({ t }) {
  const glavni = poSlugu(t.glavni.slug)
  const drugi = poSlugu(t.drugi.slug)
  return (
    <section className="st-dio iz-dokaz" aria-labelledby="dokaz">
      <div className="st-sirina">
        <h2 className="st-h2" id="dokaz">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
        <article className="iz-rad">
          <img src={glavni.slika.src} width="1200" height="769" alt={glavni.slika.alt} loading="lazy" decoding="async" />
          <div className="iz-rad__tekst">
            <h3>{glavni.ime}</h3>
            {t.glavni.broj && <p className="iz-rad__broj"><b>{t.glavni.broj}</b> {t.glavni.uz}</p>}
            <Citat slug={glavni.slug} />
            <p className="iz-rad__veze">
              <a href={glavni.url} target="_blank" rel="noopener">Otvorite {glavni.url.replace('https://', '')}</a>
              <Link to={`/radovi/${glavni.slug}`}>Kako smo je napravili</Link>
            </p>
          </div>
        </article>
        <article className="iz-rad iz-rad--mali">
          <img src={`/radovi/${drugi.slug}-mala.webp`} width="720" height="461" alt={drugi.slika.alt} loading="lazy" decoding="async" />
          <div className="iz-rad__tekst">
            <h3><Link to={`/radovi/${drugi.slug}`}>{drugi.ime}</Link></h3>
            <p className="iz-rad__opis">{t.drugi.opis}</p>
          </div>
        </article>
        <div className="iz-jos">
          <p><b>I još dosta projekata.</b> {t.jos}</p>
          <a className="ok-dugme" href={waLink(t.poruka)} target="_blank" rel="noopener">{t.dugme}</a>
        </div>
      </div>
    </section>
  )
}
