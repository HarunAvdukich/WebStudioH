import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, usluga } from '../components/JsonLd.jsx'
import { Vrh, DioNaslov } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import ProvjeraAlat from '../components/provjera/ProvjeraAlat.jsx'
import * as t from '../stranice/provjera.js'
import '../components/stranica/stranica.css'
import '../components/olx/olx.css'
import '../components/skica/skica.css'
import '../components/provjera/provjera.css'

// Besplatna provjera sajta (/provjera): adresa u polje, izvještaj za nekoliko sekundi,
// pa poziv na besplatnu skicu. Alat zove funkciju /api/provjera (netlify/functions/provjera.mjs).
export default function Provjera() {
  return (
    <div className="st st-olx st-skica">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        podaci={[
          usluga({ path: t.put, naziv: 'Besplatna provjera sajta', opis: t.seo.opis }),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: 'bs',
            mainEntity: t.pitanja.lista.map((x) => ({ '@type': 'Question', name: x.p, acceptedAnswer: { '@type': 'Answer', text: x.o } })),
          },
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'Besplatna provjera sajta', path: t.put },
          ]),
        ]}
      />

      <Vrh nad={t.vrh.nad} naslov={t.vrh.naslov} uvod={t.vrh.uvod} />

      <section className="st-dio sk-brzina-dio">
        <div className="st-sirina">
          <ProvjeraAlat t={t} />
        </div>
      </section>

      <section className="st-dio">
        <div className="st-sirina">
          <DioNaslov nad={t.kako.nad} naslov={t.kako.naslov} />
          <ul className="pv-kako">
            {t.kako.stavke.map((s, i) => (
              <li key={s.naslov} data-pokret="pojavi" style={{ '--i': i }}>
                <h3>{s.naslov}</h3>
                <p>{s.opis}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-dio">
        <div className="st-sirina">
          <DioNaslov nad={t.poslije.nad} naslov={t.poslije.naslov} uvod={t.poslije.opis} />
          <div className="pa-akcije">
            <Link className="ok-dugme" to="/skica">{t.poslije.skica}</Link>
            <Link className="ox-link" to="/cijene">{t.poslije.cijene}</Link>
          </div>
        </div>
      </section>

      <section className="st-dio ox-pitanja-dio">
        <div className="st-sirina">
          <DioNaslov nad={t.pitanja.nad} naslov={t.pitanja.naslov} />
          <div className="st-tekst">
            {t.pitanja.lista.map((x) => (
              <div key={x.p}><h3>{x.p}</h3><p>{x.o}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Povezano kontekst={{ tip: 'provjera' }} />
      <ZavrsniPoziv {...t.poziv} />
    </div>
  )
}
