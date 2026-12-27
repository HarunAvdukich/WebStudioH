import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { Vrh, DioNaslov, CestaPitanja } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import Razgovor from '../components/cijene/Razgovor.jsx'
import Kalkulator from '../components/cijene/Kalkulator.jsx'
import { PAROVI } from '../lib/jezik.js'
import { waLink, popuni } from '../lib/whatsapp.js'
import '../components/stranica/stranica.css'
import '../components/cijene/cijene.css'

// Kartica usluge: cijena, šta dobijate i dugme, sve vidljivo odmah.
function Kartica({ k, i, t }) {
  const cijena = (
    <p className={`pk__cijena${k.cijena.bilo ? '' : ' pk__cijena--dogovor'}`}>
      <strong>{k.cijena.od}</strong>
      {k.cijena.bilo && (
        <span>
          <span className="sr-only">{t.bilo} </span>
          <s>{k.cijena.bilo}</s>
        </span>
      )}
    </p>
  )
  return (
    <article className={`pk${k.stavke ? '' : ' pk--red'}`} data-pokret="pojavi" style={{ '--i': i }}>
      <h3>{k.ime}</h3>
      {cijena}
      {k.cijena.bilo && <p className="pk__rok">{t.rok}</p>}
      <p className="pk__opis">{k.opis}</p>
      {k.stavke && (
        <>
          <ul className="ci-kv">
            {k.stavke.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <a className="pk__dugme" href={waLink(popuni(t.poruka, { usluga: k.uPoruci }))} target="_blank" rel="noopener">{t.dugme}<span className="sr-only">: {k.ime}</span></a>
        </>
      )}
    </article>
  )
}

export default function Cijene({ t }) {
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: t.jezik,
    mainEntity: t.pitanja.lista.map((x) => ({ '@type': 'Question', name: x.p, acceptedAnswer: { '@type': 'Answer', text: x.o } })),
  }
  return (
    <div className="st st-cijene">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        jezik={t.jezik}
        verzije={[
          { jezik: 'bs', path: '/cijene' },
          { jezik: 'en', path: PAROVI['/cijene'] },
        ]}
        podaci={[faq]}
      />
      <Vrh nad={t.vrh.nad} naslov={t.vrh.naslov} uvod={t.vrh.uvod} />

      <section className="st-dio ci-narudzba">
        <div className="st-sirina">
          <DioNaslov nad={t.narudzba.nad} naslov={t.narudzba.naslov} />
          {t.narudzba.akcija && (
            <p className="ci-akcija">
              <b>{t.narudzba.akcija.oznaka}</b>
              <span>{t.narudzba.akcija.tekst}</span>
            </p>
          )}
          <div className="ci-kartice">
            {t.narudzba.kartice.map((k, i) => (
              <Kartica key={k.ime} k={k} i={i} t={t.narudzba} />
            ))}
          </div>
        </div>
      </section>

      <Razgovor t={t.razgovor} />

      {t.plus && (
        <section className="st-dio ci-plus">
          <div className="st-sirina">
            <DioNaslov nad={t.plus.nad} naslov={t.plus.naslov} uvod={t.plus.uvod} />
            <div className="ci-plus__lista">
              {t.plus.paketi.map((p, i) => (
                <article key={p.ime} className="ci-plus__kartica" data-pokret="pojavi" style={{ '--i': i }}>
                  <span className="ci-plus__oznaka">{t.plus.oznaka}</span>
                  <h3>{p.ime}</h3>
                  <strong className="ci-plus__cijena">{p.cijena}</strong>
                  <p className="ci-plus__sve">{t.plus.sve}</p>
                  <ul className="ci-kv">
                    {p.stavke.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {t.plus.dokaz && (
              <p className="ci-dokaz">
                {t.plus.dokaz.tekst} <Link to={t.plus.dokaz.put}>{t.plus.dokaz.ime}</Link>
              </p>
            )}
          </div>
        </section>
      )}

      {t.kalkulator && <Kalkulator t={t.kalkulator} />}

      <section className="st-dio ci-troskovi">
        <div className="st-sirina">
          <DioNaslov nad={t.troskovi.nad} naslov={t.troskovi.naslov} />
          <ul className="ci-tr">
            {t.troskovi.stavke.map((x) => (
              <li key={x.ime}><b>{x.ime}</b><span>{x.opis}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-dio ci-pitanja">
        <div className="st-sirina ci-pitanja__in">
          <DioNaslov nad={t.pitanja.nad} naslov={t.pitanja.naslov} />
          <CestaPitanja lista={t.pitanja.lista} />
        </div>
      </section>

      {/* vodiči i djelatnosti postoje samo na bosanskom */}
      {t.jezik === 'bs' && <Povezano kontekst={{ tip: 'cijene' }} />}
      <ZavrsniPoziv {...t.poziv} />
    </div>
  )
}
