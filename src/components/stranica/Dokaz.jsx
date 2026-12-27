import { Link } from 'react-router-dom'
import { poSlugu } from '../../stranice/dokaz.js'
import './dokaz.css'

// Stvarni radovi na stranicama usluga, gradova i djelatnosti: snimak, šta je urađeno i riječi
// klijenta. `uvod` je rečenica koja rad veže za temu stranice. Podaci su iz src/stranice/radovi.js, a slike se učitaju tek kad dođu na red.
export default function Dokaz({ redoslijed = ['mrt', 'smarttime', 'caneras'], uvod }) {
  return (
    <section className="st-dio dz" aria-labelledby="dokaz">
      <div className="st-sirina">
        <h2 className="st-h2" id="dokaz">Stranice koje smo napravili</h2>
        <p className="st-uvod">{uvod ? <>{uvod} Sve tri stranice možete otvoriti na svom telefonu, a uz njih imamo još dosta projekata.</> : 'Otvorite ih na svom telefonu i provjerite sami. Uz ove imamo još dosta projekata.'}</p>
        <ul className="dz-lista">
          {redoslijed.map(poSlugu).map((r) => (
            <li key={r.slug}>
              <img src={`/radovi/${r.slug}-mala.webp`} width="720" height="461" alt={r.slika.alt} loading="lazy" decoding="async" />
              <h3><Link to={`/radovi/${r.slug}`}>{r.ime}</Link></h3>
              <p>{r.opis}</p>
              {r.citat && (
                <blockquote>
                  <p>{r.citat.tekst}</p>
                  <cite>{r.citat.ko}</cite>
                </blockquote>
              )}
              <a className="dz-van" href={r.url} target="_blank" rel="noopener">Otvorite {r.url.replace('https://', '')}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
