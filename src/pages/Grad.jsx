import { marked } from 'marked'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, usluga } from '../components/JsonLd.jsx'
import { CestaPitanja, VrhDvoje } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Dokaz from '../components/stranica/Dokaz.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import PutKupca from '../components/stranica/PutKupca.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import { waLink } from '../lib/whatsapp.js'
import { formatDate } from '../data.js'
import { cijeneOd, cijenaGrada, opisGrada, pitanjaGrada, pregledano, putGrada, tekstGrada } from '../stranice/gradovi.js'
import { gradPrimjeri } from '../stranice/gradPrimjeri.js'
import { djelatnostVrste } from '../stranice/putKupca.js'
import '../components/stranica/stranica.css'

// Izrada web stranica za firme iz jednog grada (/izrada-web-stranica/<slug>).
export default function Grad({ g }) {
  const put = putGrada(g)
  const poruka = `Dobar dan, zanima me izrada web stranice za firmu ${g.iz}.`
  const opis = opisGrada(g)
  // FAQPage: ista pitanja kao u tekstu, bez markdown linkova.
  const cist = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'bs',
    mainEntity: [{ q: `Koliko košta izrada web stranice ${g.u}?`, a: cijenaGrada(g) }, ...pitanjaGrada(g)].map((x) => ({
      '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: cist(x.a) },
    })),
  }
  return (
    <div className="st st-izrada">
      <Seo
        punNaslov={`Izrada web stranica ${g.ime} ${cijeneOd.stranica} · Hunar`}
        description={opis}
        path={put}
        image="/og/izrada-web-stranica.png"
        podaci={[
          usluga({ path: put, naziv: `Izrada web stranica ${g.ime}`, opis, grad: g.ime, od: cijeneOd.stranica }),
          faq,
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'Izrada web stranica', path: '/izrada-web-stranica' },
            { ime: g.ime, path: put },
          ]),
        ]}
      />
      <VrhDvoje
        nad={`Hunar · ${g.podrucje}`}
        naslov={`Izrada web stranica za firme ${g.iz}.`}
        uvod={g.uvod}
        desno={<SkicaUzivo pocetna={gradPrimjeri[g.slug].skica} ime={`Vaša firma ${g.ime}`} dugme={false} />}
      >
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={waLink(poruka)} target="_blank" rel="noopener">Zatražite ponudu</a>
          <Link className="st-veza" to="/cijene">Web stranica {cijeneOd.stranica}</Link>
        </div>
      </VrhDvoje>
      <PutKupca
        d={djelatnostVrste(gradPrimjeri[g.slug].skica)}
        grad={g.ime}
        naslov={`Kako kupac ${g.iz} dođe do Vas`}
        uvod="Tri snimka sa telefona: šta kupac prvo vidi, šta provjeri i kako završi posao bez poziva."
      />
      <Dokaz redoslijed={g.slug === 'sarajevo' ? ['smarttime', 'mrt', 'caneras'] : undefined} />
      <section className="st-tekst-dio">
        <div className="st-sirina">
          <p className="st-pregledano">Cijene i podaci pregledani <time dateTime={pregledano}>{formatDate(pregledano)}</time></p>
          <article>
            <div className="st-tekst" dangerouslySetInnerHTML={{ __html: marked.parse(tekstGrada(g)) }} />
            <div className="st-pitanja">
              <h2>Česta pitanja</h2>
              <CestaPitanja lista={pitanjaGrada(g).map((x) => ({ p: x.q, html: marked.parseInline(x.a) }))} />
            </div>
          </article>
        </div>
      </section>
      <Povezano kontekst={{ tip: 'grad', g }} />
      <ZavrsniPoziv nad={`Za firme ${g.iz}`} naslov="Šta treba Vašoj firmi?" opis="Pošaljite šta nudite i šta Vam treba. Odgovaramo lično i pripremamo ponudu prema obimu." dugme="Pišite nam na WhatsApp" ili="ili nazovite" poruka={poruka} />
    </div>
  )
}
