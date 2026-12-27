import { ZnakPetlja } from '../pocetna/Znak.jsx'
import { DioNaslov } from '../stranica/dijelovi.jsx'

// Kako ide posao od prve poruke do objave: lijevo koraci (i kad se šta plaća), desno primjer
// razgovora u telefonu. Jasno piše da je to primjer.
function Poruka({ p }) {
  if (p.dokument)
    return (
      <div className={`rz__m rz__m--${p.od} rz__m--dok`}>
        <i aria-hidden="true" />
        <span>
          {p.dokument.ime}
          <small>{p.dokument.opis}</small>
        </span>
      </div>
    )
  return <div className={`rz__m rz__m--${p.od}`}>{p.tekst}</div>
}

export default function Razgovor({ t }) {
  return (
    <section className="st-dio rz">
      <div className="st-sirina rz__in">
        <div>
          <DioNaslov nad={t.nad} naslov={t.naslov} />
          <ol className="rz__koraci">
            {t.koraci.map((k) => (
              <li key={k.naslov} data-pokret="pojavi">
                <strong>{k.naslov}</strong>
                <span>{k.opis}</span>
              </li>
            ))}
          </ol>
        </div>
        <figure className="rz__desno">
          <div className="rz__tel">
            <div className="rz__zag">
              <svg viewBox="0 0 170 124" aria-hidden="true">
                <ZnakPetlja boja="#d8c39a" />
              </svg>
              <span>
                <b>{t.kontakt.ime}</b>
                <small>{t.kontakt.status}</small>
              </span>
            </div>
            <div className="rz__poruke">
              {t.poruke.map((p, i) => (
                <Poruka key={i} p={p} />
              ))}
            </div>
          </div>
          <figcaption className="rz__oznaka">{t.oznaka}</figcaption>
        </figure>
      </div>
    </section>
  )
}
