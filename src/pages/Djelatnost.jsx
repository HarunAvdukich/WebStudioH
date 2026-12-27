import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, usluga } from '../components/JsonLd.jsx'
import { VrhDvoje } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Dokaz from '../components/stranica/Dokaz.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import { placanje } from '../placanje.js'
import { waLink } from '../lib/whatsapp.js'
import { cijeneOd } from '../stranice/gradovi.js'
import { djelatnosti, putDjelatnosti, opisDjelatnosti, naslovDjelatnosti } from '../stranice/djelatnosti.js'
import '../components/stranica/stranica.css'

// Web stranica za jednu djelatnost (/web-stranice-za/<slug>): skica u bojama te djelatnosti,
// šta stranica ima, jedan stvaran rad i pitanja. Tekst je različit za svaku djelatnost.
export default function Djelatnost({ d }) {
  const put = putDjelatnosti(d)
  const poruka = `Dobar dan, zanima me besplatna skica web stranice za ${d.ime}.`
  const opis = opisDjelatnosti(d)
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'bs',
    mainEntity: [
      { q: `Koliko košta web stranica za ${d.ime}?`, a: `Web stranica je ${cijeneOd.stranica}, a web shop ${cijeneOd.shop}. Prije izrade dobijete besplatnu skicu, a cijenu i rok pišemo u ponudi.` },
      ...d.pitanja,
    ].map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  }
  const druge = djelatnosti.filter((x) => x.slug !== d.slug)
  return (
    <div className="st st-izrada">
      <Seo
        punNaslov={naslovDjelatnosti(d)}
        description={opis}
        path={put}
        image="/og/izrada-web-stranica.png"
        podaci={[
          usluga({ path: put, naziv: `Web stranica za ${d.ime}`, opis, od: cijeneOd.stranica }),
          faq,
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'Besplatna skica', path: '/skica' },
            { ime: d.nominativ, path: put },
          ]),
        ]}
      />
      <VrhDvoje
        nad="Hunar · besplatna skica"
        naslov={`Web stranica za ${d.ime}.`}
        uvod={d.uvod}
        desno={<SkicaUzivo vrsta={d.vrsta} ime={d.primjer} />}
      >
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={waLink(poruka)} target="_blank" rel="noopener">Tražite besplatnu skicu</a>
          <Link className="st-veza" to="/cijene">Web stranica {cijeneOd.stranica}</Link>
        </div>
      </VrhDvoje>
      <section className="st-tekst-dio">
        <div className="st-sirina">
          <article className="st-tekst">
            <h2>Šta traže Vaši kupci</h2>
            <p>{d.kupci}</p>
            <h2>Šta stranica ima</h2>
            <ul>{d.ima.map((x) => <li key={x}>{x}</li>)}</ul>
            <h2>{d.rad.naslov}</h2>
            <p>{d.rad.tekst} <a href={d.rad.put}>{d.rad.ime}</a>.</p>
            <h2>Cijena i skica</h2>
            <p>Prije svega dobijete besplatnu skicu, pa tek onda razgovaramo o cijeni. Web stranica je {cijeneOd.stranica}, a web shop {cijeneOd.shop}. Cijena zavisi od broja stranica i funkcija. {placanje.bs.kratko} Sve brojke i pakete vidite na stranici <a href="/cijene">Cijene</a>, a za pitanja pišite na <a href="/kontakt">kontakt</a>.</p>
            <h2>Pitanja</h2>
            {d.pitanja.map((x) => (<div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>))}
            <h2>Druge djelatnosti</h2>
            <p>{druge.map((x, i) => (<span key={x.slug}>{i > 0 ? ', ' : ''}<a href={putDjelatnosti(x)}>{x.nominativ.toLowerCase()}</a></span>))}.</p>
          </article>
        </div>
      </section>
      <Dokaz redoslijed={d.rad.put === '/radovi/mrt' ? undefined : ['smarttime', 'mrt', 'caneras']} />
      <Povezano kontekst={{ tip: 'djelatnost', d }} />
      <ZavrsniPoziv nad={d.nominativ} naslov="Pošaljite naziv firme." opis="Napišite čime se bavite, a mi pripremimo skicu sa Vašim imenom i uslugama. Odgovaramo lično." dugme="Pišite nam na WhatsApp" ili="ili nazovite" poruka={poruka} />
    </div>
  )
}
