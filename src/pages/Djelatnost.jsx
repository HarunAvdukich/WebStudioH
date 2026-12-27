import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, usluga } from '../components/JsonLd.jsx'
import { CestaPitanja, Kvacice, VrhDvoje } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Dokaz from '../components/stranica/Dokaz.jsx'
import PutKupca from '../components/stranica/PutKupca.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import { placanje } from '../placanje.js'
import { waLink } from '../lib/whatsapp.js'
import { cijeneOd } from '../stranice/gradovi.js'
import { putDjelatnosti, opisDjelatnosti, naslovDjelatnosti } from '../stranice/djelatnosti.js'
import '../components/stranica/stranica.css'

// Rad koji je najbliži djelatnosti stoji prvi; bez svog primjera prvi je SmartTime.
const radoviZa = (rad) => {
  const prvi = rad?.put === '/olx' ? 'mrt' : rad?.put.split('/radovi/')[1] || 'smarttime'
  return [prvi, ...['mrt', 'smarttime', 'caneras'].filter((s) => s !== prvi)].slice(0, 3)
}

// Web stranica za jednu djelatnost (/web-stranice-za/<slug>): skica u bojama te djelatnosti,
// put kupca kroz nju, šta stranica ima, stvarni radovi i pitanja. Tekst je različit za svaku djelatnost.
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
      <PutKupca d={d} />
      <section className="st-dio dj-tekst">
        <div className="st-sirina dj-tekst__in">
          <div>
            <h2 className="st-h2">Šta traže Vaši kupci</h2>
            <p className="dj-tekst__p">{d.kupci}</p>
          </div>
          <div>
            <h2 className="dj-tekst__h">Šta stranica ima</h2>
            <Kvacice stavke={d.ima} />
          </div>
        </div>
      </section>
      <Dokaz redoslijed={radoviZa(d.rad)} uvod={d.rad && <>{d.rad.tekst} <Link to={d.rad.put}>{d.rad.ime}</Link>.</>} />
      <section className="st-dio dj-pitanja">
        <div className="st-sirina dj-pitanja__in">
          <div>
            <h2 className="st-h2">Cijena i pitanja</h2>
            <p className="dj-tekst__p">Web stranica je {cijeneOd.stranica}, a web shop {cijeneOd.shop}. Prvo dobijete besplatnu skicu, pa tek onda razgovaramo o cijeni. {placanje.bs.kratko}</p>
            <p className="dj-tekst__p"><Link to="/cijene">Šta ulazi u cijenu</Link></p>
          </div>
          <CestaPitanja lista={d.pitanja.map((x) => ({ p: x.q, o: x.a }))} />
        </div>
      </section>
      <Povezano kontekst={{ tip: 'djelatnost', d }} />
      <ZavrsniPoziv nad={d.nominativ} naslov="Pošaljite naziv firme." opis="Napišite čime se bavite, a mi pripremimo skicu sa Vašim imenom i uslugama. Odgovaramo lično." dugme="Pišite nam na WhatsApp" ili="ili nazovite" poruka={poruka} />
    </div>
  )
}
