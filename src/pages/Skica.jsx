import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, usluga } from '../components/JsonLd.jsx'
import { VrhDvoje, DioNaslov, Kvacice, CestaPitanja } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import SkicaObrazac from '../components/skica/SkicaObrazac.jsx'
import { djelatnosti, putDjelatnosti } from '../stranice/djelatnosti.js'
import * as t from '../stranice/skica.js'
import '../components/stranica/stranica.css'
import '../components/olx/olx.css'
import '../components/kontakt/kontakt.css'
import '../components/skica/skica.css'

// Besplatna skica (/skica): skica se slaže dok kucate, pa forma za skicu po mjeri.
// Na nju vode dugmad "Besplatna skica" sa početne, meni i reklame.
export default function Skica() {
  const [pocetno, setPocetno] = useState({})
  return (
    <div className="st st-olx st-skica">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        podaci={[
          usluga({ path: t.put, naziv: 'Besplatna skica stranice', opis: t.seo.opis }),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: 'bs',
            mainEntity: t.pitanja.lista.map((x) => ({ '@type': 'Question', name: x.p, acceptedAnswer: { '@type': 'Answer', text: x.o } })),
          },
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'Besplatna skica', path: t.put },
          ]),
        ]}
      />

      <VrhDvoje {...t.vrh} desno={<SkicaUzivo sve naTrazi={setPocetno} dugme={false} />}>
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href="#forma">{t.trazi}</a>
        </div>
      </VrhDvoje>

      <section className="st-dio sk-razlika-dio">
        <div className="st-sirina">
          <DioNaslov nad={t.razlika.nad} naslov={t.razlika.naslov} />
          <div className="sk-razlika">
            <div className="sk-razlika__k" data-pokret="pojavi">
              <h3>{t.razlika.osnovna.naslov}</h3>
              <Kvacice stavke={t.razlika.osnovna.stavke} />
            </div>
            <div className="sk-razlika__k sk-razlika__k--mjera" data-pokret="pojavi" style={{ '--i': 1 }}>
              <p className="st-nad">{t.razlika.mjera.nad}</p>
              <h3>{t.razlika.mjera.naslov}</h3>
              <Kvacice stavke={t.razlika.mjera.stavke} />
              <a className="ok-dugme" href="#forma">
                {t.trazi}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="st-dio kt-obrazac" id="forma">
        <div className="st-sirina kt-obrazac__in">
          <div>
            <DioNaslov nad={t.obrazac.nad} naslov={t.obrazac.naslov} uvod={t.obrazac.uvod} />
            <ol className="sk-koraci">
              {t.koraci.map((k) => (
                <li key={k.naslov}><strong>{k.naslov}</strong> {k.opis}</li>
              ))}
            </ol>
          </div>
          <SkicaObrazac key={JSON.stringify(pocetno)} t={t.obrazac} pocetno={pocetno} />
        </div>
      </section>

      <section className="st-dio ox-pitanja-dio">
        <div className="st-sirina ox-dva">
          <div>
            <DioNaslov nad={t.pitanja.nad} naslov={t.pitanja.naslov} />
            <nav className="ox-vise" aria-label={t.vise.nad}>
              <p className="st-nad">{t.vise.nad}</p>
              {t.vise.linkovi.map((l) => (
                <Link key={l.put} to={l.put} className="ox-link">
                  {l.tekst}
                </Link>
              ))}
            </nav>
          </div>
          <CestaPitanja lista={t.pitanja.lista} />
        </div>
      </section>

      <ZavrsniPoziv {...t.poziv} />
    </div>
  )
}
