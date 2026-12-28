import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice } from '../components/JsonLd.jsx'
import { CestaPitanja, DioNaslov, Kvacice, Mjerac } from '../components/stranica/dijelovi.jsx'
import StatusUzivo from '../components/radovi/StatusUzivo.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import GalerijaSnimaka from '../components/radovi/GalerijaSnimaka.jsx'
import IgraOlx from '../components/igre/IgraOlx.jsx'
import IgraTermin from '../components/igre/IgraTermin.jsx'
import NotFound from './NotFound.jsx'
import { pricaRada, vrhRada } from '../radovi.js'
import { popuni } from '../lib/whatsapp.js'
import * as uslugeBs from '../stranice/usluge.js'
import * as uslugeEn from '../stranice/usluge.en.js'
import '../components/stranica/stranica.css'
import '../components/igre/igre.css'
import '../components/radovi/radovi.css'
import '../components/radovi/studija.css'
import '../components/izrada/studija-vrh.css'

const Strelica = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
)

// Studija slučaja (/radovi/<slug> i /en/work/<slug>): na prvom ekranu najjača brojka sa datumom
// (vrhRada), pa šta smo napravili uz riječi klijenta, snimci u galeriji, igra (OLX veza ili termin)
// i priča: šta je trebalo i dijelovi koji se otvaraju na dodir. Ko hoće detalje, otvori ih.
export default function Studija({ t }) {
  const { slug } = useParams()
  const r = t.radovi.find((x) => x.slug === slug)
  const prica = useMemo(() => pricaRada(slug, t.jezik), [slug, t.jezik])
  if (!r) return <NotFound />

  const en = t.jezik === 'en'
  const svi = en ? '/en/work' : '/radovi'
  const igre = (en ? uslugeEn : uslugeBs).igre
  const s = t.studija
  const vrh = vrhRada(r, t.jezik)

  return (
    <div className="st st-studija">
      <Seo
        punNaslov={r.seo.naslov}
        description={r.seo.opis}
        path={`${svi}/${slug}`}
        jezik={t.jezik}
        noindex={!r.url}
        tip="article"
        verzije={[
          { jezik: 'bs', path: `/radovi/${slug}` },
          { jezik: 'en', path: `/en/work/${slug}` },
        ]}
        podaci={[
          mrvice([
            { ime: s.mrvice.pocetna, path: en ? '/en' : '/' },
            { ime: s.mrvice.radovi, path: svi },
            { ime: r.ime, path: `${svi}/${slug}` },
          ]),
        ]}
      />
      <header className="sr-vrh">
        <div className="st-vrh__sjaj" aria-hidden="true" />
        <div className="st-sirina sr-vrh__in">
          <nav className="sr-mrvice" aria-label={s.mrvice.radovi}>
            <Link to={svi}>
              <Strelica />
              {s.svi}
            </Link>
            <span>{r.oznaka}</span>
          </nav>
          <h1 className="sr-vrh__h1">{r.naslov}</h1>
          {vrh.brojke.length > 0 && (
            <dl className="sr-brojke" aria-label={s.brojke}>
              {vrh.brojke.map((b) => (
                <div key={b.opis}>
                  <dt>{b.broj}</dt>
                  <dd>
                    {b.opis}
                    <small>
                      {b.datum}
                      {b.put && (b.put[0] === '/' ? <Link to={b.put}>{b.tekst}</Link> : <a href={b.put} target="_blank" rel="noopener">{b.tekst}</a>)}
                    </small>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="sr-vrh__tekst">
            <p className="st-uvod">{vrh.uvod}</p>
            {r.url && (
              <p className="sr-vrh__linkovi">
                <a className="ok-dugme" href={r.url} target="_blank" rel="noopener">
                  {popuni(s.otvori, { ime: r.koga || r.ime })}
                </a>
                <StatusUzivo url={r.url} />
              </p>
            )}
            {r.uIzradi && <span className="vg__izrada">{r.uIzradi}</span>}
          </div>
          {r.slika && (
            <img className="sr-vrh__slika" src={r.slika.src} width={r.slika.width} height={r.slika.height} alt={r.slika.alt} decoding="async" />
          )}
        </div>
      </header>

      <section className="st-dio st-krem sr-napravili">
        <div className="st-sirina sr-napravili__in">
          <div>
            <h2 className="st-h2">{s.napravili}</h2>
            <Kvacice stavke={r.napravili} />
          </div>
          {(r.citat || r.mjerac) && (
            <div>
              {r.citat && (
                <figure className="sr-citat" aria-label={s.klijent}>
                  <blockquote>
                    <p>{en ? '“' : '„'}{r.citat.tekst}{en ? '”' : '“'}</p>
                  </blockquote>
                  <figcaption>{r.citat.ko}</figcaption>
                </figure>
              )}
              {r.mjerac && <Mjerac {...r.mjerac} mali />}
            </div>
          )}
        </div>
      </section>

      {r.snimci && (
        <section className="st-dio sd-snimci sr-snimci">
          <div className="st-sirina">
            <DioNaslov naslov={r.snimciNaslov} />
          </div>
          <div className="sd-snimci__traka">
            <GalerijaSnimaka snimci={[...r.snimci, { ...r.slika, siroka: true, opis: r.ime }]} opis={r.snimciOpis} t={s} />
          </div>
        </section>
      )}

      {r.igra && (
        <section className="st-dio sd-igra">
          <div className="st-sirina sd-igra__in">
            <DioNaslov naslov={igre[r.igra].naslov} />
            <div className="us-igra">
              {r.igra === 'olx' ? <IgraOlx t={igre.olx} /> : <IgraTermin t={igre.termin} />}
              <p className="us-igra__napomena">{igre[r.igra].napomena}</p>
            </div>
          </div>
        </section>
      )}

      {prica && (
        <section className="st-dio sd-prica">
          <div className="st-sirina">
            <div className="sd-prica__in">
              <div>
                <h2 className="st-h2">{prica.uvod.naslov}</h2>
                <div className="st-tekst" dangerouslySetInnerHTML={{ __html: prica.uvod.html }} />
              </div>
              <div>
                <h2 className="sd-prica__h">{s.kako}</h2>
                <CestaPitanja lista={prica.dijelovi} />
              </div>
            </div>
            <div className="sd-prica__in">
              <h2 className="st-h2">{prica.pitanja.naslov}</h2>
              <CestaPitanja lista={prica.pitanja.lista} />
            </div>
          </div>
        </section>
      )}

      <ZavrsniPoziv nad={s.nad} naslov={r.poziv.naslov} opis={r.poziv.opis} dugme={s.dugme} ili={s.ili} />
    </div>
  )
}
