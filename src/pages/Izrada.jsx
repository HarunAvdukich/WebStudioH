import { marked } from 'marked'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, pitanjaClanka, usluga } from '../components/JsonLd.jsx'
import { VrhDvoje } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Dokaz from '../components/stranica/Dokaz.jsx'
import Snimci from '../components/stranica/Snimci.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import { pitanjaIz } from '../lib/pitanja.js'
import { formatDate } from '../data.js'
import { cijeneOd, pregledano } from '../stranice/gradovi.js'
import { stepenice } from '../stranice/usluge.js'
import { waLink } from '../lib/whatsapp.js'
import '../components/stranica/stranica.css'

// Samo vlastiti markdown iz repozitorija; sadržaj je u HTML-u već pri gradnji.
const tekstovi = import.meta.glob('../content/usluge/*.md', { eager: true, query: '?raw', import: 'default' })
const html = Object.fromEntries(Object.entries(tekstovi).map(([path, tekst]) => [path.split('/').pop().replace(/\.md$/, ''), marked.parse(tekst)]))

const slikeShopa = stepenice.find((d) => d.id === 'shop').slike

export default function Izrada({ t }) {
  const pitanja = pitanjaIz(html[t.put.slice(1)])
  const shop = t.put === '/izrada-web-shopa'
  return (
    <div className="st st-izrada">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        image={`/og${t.put}.png`}
        podaci={[
          usluga({ path: t.put, naziv: t.ime, opis: t.seo.opis, od: shop ? cijeneOd.shop : cijeneOd.stranica }),
          ...(pitanja.length ? [pitanjaClanka({ pitanja })] : []),
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'Usluge', path: '/usluge' },
            { ime: t.ime, path: t.put },
          ]),
        ]}
      />
      <VrhDvoje
        nad="Hunar · za firme u Bosni i Hercegovini"
        naslov={t.naslov}
        uvod={t.uvod}
        desno={shop ? <Snimci s={slikeShopa} /> : <SkicaUzivo dugme={false} />}
      >
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={waLink(t.poruka)} target="_blank" rel="noopener">Zatražite ponudu</a>
          <Link className="st-veza" to="/cijene">{shop ? `Web shop ${cijeneOd.shop}` : `Web stranica ${cijeneOd.stranica}`}</Link>
        </div>
      </VrhDvoje>
      <Dokaz />
      <section className="st-tekst-dio">
        <div className="st-sirina">
          <p className="st-pregledano">Cijene i podaci pregledani <time dateTime={pregledano}>{formatDate(pregledano)}</time></p>
          <article className="st-tekst" dangerouslySetInnerHTML={{ __html: html[t.put.slice(1)] }} />
        </div>
      </section>
      <Povezano kontekst={{ tip: 'izrada' }} />
      <ZavrsniPoziv nad="Razgovarajmo o Vašem poslu" naslov="Šta treba Vašoj firmi?" opis="Pošaljite šta nudite i šta Vam treba. Odgovaramo lično i pripremamo ponudu prema obimu." dugme="Pišite nam na WhatsApp" ili="ili nazovite" poruka={t.poruka} />
    </div>
  )
}
