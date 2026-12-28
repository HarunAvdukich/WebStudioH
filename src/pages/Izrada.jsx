import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, pitanjaClanka, usluga } from '../components/JsonLd.jsx'
import { VrhDvoje, CestaPitanja } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import { GoogleOcjena } from '../components/stranica/GoogleRecenzije.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import Paketi from '../components/cijene/Paketi.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import VezaSaOlxom from '../components/izrada/VezaSaOlxom.jsx'
import DokazRada from '../components/izrada/DokazRada.jsx'
import Koraci from '../components/izrada/Koraci.jsx'
import Vise from '../components/izrada/Vise.jsx'
import { tekstUsluge } from '../components/izrada/tekst.js'
import { pitanjaIz } from '../lib/pitanja.js'
import { cijeneOd } from '../stranice/gradovi.js'
import { narudzba, plus } from '../stranice/cijene.js'
import { waLink } from '../lib/whatsapp.js'
import '../components/stranica/stranica.css'
import '../components/cijene/cijene.css'
import '../components/izrada/izrada.css'

// Prodajna stranica usluge: šta dobijate, cijena, dokaz, detalji na dodir, tok i plaćanje, pitanja.
export default function Izrada({ t }) {
  const tekst = tekstUsluge(t.put)
  const pitanja = pitanjaIz(tekst.html)
  const shop = t.put === '/izrada-web-shopa'
  // Kad stranica nema dio "Vise", pitanja su njen glavni tekst.
  const Pitanja = t.vise ? 'div' : 'article'
  return (
    <div className={`st st-izrada${shop ? '' : ' st-izrada--stranica'}`}>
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
      <VrhDvoje naslov={t.naslov} uvod={t.uvod} desno={shop ? <VezaSaOlxom /> : <SkicaUzivo dugme={false} />}>
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={waLink(t.poruka)} target="_blank" rel="noopener">{t.dugme}</a>
          <Link className="st-veza" to="/skica">Besplatna skica</Link>
        </div>
        <GoogleOcjena className="iz-ocjena" />
      </VrhDvoje>
      <div id="paketi" className="iz-paketi">
        <Paketi n={{ ...narudzba, naslov: t.paketi.naslov, akcija: t.paketi.akcija, vece: t.paketi.vece, kartice: [t.kartica] }} plus={{ ...plus, dokaz: t.paketi.dokaz }} />
      </div>
      <DokazRada t={t.dokaz} />
      {t.vise && <Vise {...t.vise} dijelovi={tekst.dijelovi} />}
      <Koraci t={t.koraci} />
      <section className="st-dio iz-pitanja" aria-labelledby="pitanja">
        <Pitanja className="st-sirina iz-dvije">
          <div>
            <h2 className="st-h2" id="pitanja">{t.pitanja.naslov[0]} <span>{t.pitanja.naslov[1]}</span></h2>
            <p className="st-uvod">{t.pitanja.opis} <a className="iz-veza-tekst" href={waLink(t.pitanja.poruka)} target="_blank" rel="noopener">{t.pitanja.dugme}</a></p>
          </div>
          <CestaPitanja lista={tekst.pitanja} />
        </Pitanja>
      </section>
      <Povezano kontekst={{ tip: 'izrada', shop }} />
      <ZavrsniPoziv {...t.poziv} ili="ili nazovite" className="iz-kraj" />
    </div>
  )
}
