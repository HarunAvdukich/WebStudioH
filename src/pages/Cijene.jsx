import Seo from '../components/Seo.jsx'
import { DioNaslov, VrhDvoje, CestaPitanja } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import Paketi from '../components/cijene/Paketi.jsx'
import Cjenik from '../components/cijene/Cjenik.jsx'
import SkicaLink from '../components/okvir/SkicaLink.jsx'
import { useOkvir } from '../lib/useOkvir.js'
import { PAROVI } from '../lib/jezik.js'
import '../components/stranica/stranica.css'
import '../components/cijene/cijene.css'

// Cijene (/cijene i /en/pricing): početne cijene na prvom ekranu, pa paketi, pa kako posao ide i
// šta se još plaća, pa pitanja.
export default function Cijene({ t }) {
  const { whatsappLink } = useOkvir()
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
      <VrhDvoje nad={t.vrh.nad} naslov={t.vrh.naslov} uvod={t.vrh.uvod} desno={<Cjenik t={t.cjenik} n={t.narudzba} />}>
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={whatsappLink} target="_blank" rel="noopener">{t.vrh.dugme}</a>
          <SkicaLink className="ci-skica" />
        </div>
      </VrhDvoje>

      <Paketi n={{ ...t.narudzba, akcija: null }} plus={t.plus} />

      <section className="st-dio ci-tok st-krem">
        <div className="st-sirina ci-tok__in">
          <div>
            <h2 className="st-h2">{t.koraci.naslov}</h2>
            <ol className="ci-koraci">
              {t.koraci.lista.map((k, i) => (
                <li key={k.naslov}>
                  <i aria-hidden="true">{i + 1}</i>
                  <div>
                    <strong>{k.naslov}</strong>
                    <p>{k.opis}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="ci-jos">
            <h2>{t.troskovi.naslov}</h2>
            <dl>
              {t.troskovi.stavke.map((x) => (
                <div key={x.ime}><dt>{x.ime}</dt><dd>{x.opis}</dd></div>
              ))}
            </dl>
          </div>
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
