import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { oFirmi } from '../components/JsonLd.jsx'
import { DioNaslov, VrhDvoje } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import GoogleRecenzije from '../components/stranica/GoogleRecenzije.jsx'
import BrojTelefona from '../components/okvir/BrojTelefona.jsx'
import { useOkvir } from '../lib/useOkvir.js'
import { vlasnik, vlasnikSlika } from '../data.js'
import { PAROVI } from '../lib/jezik.js'
import '../components/stranica/stranica.css'
import '../components/onama/onama.css'

// O Hunaru (/o-nama i /en/about): ko vodi Hunar i kako mu se javiti, uz Google recenzije, pa kako
// radimo, radovi koji rade i kratki podaci. Bez broja ljudi (PRODUCT.md). Fotografija vlasnika se
// crta samo kad je upisana u src/data.js (vlasnikSlika).
export default function ONama({ t }) {
  const { whatsappLink } = useOkvir()
  return (
    <div className="st st-onama">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        jezik={t.jezik}
        verzije={[
          { jezik: 'bs', path: '/o-nama' },
          { jezik: 'en', path: PAROVI['/o-nama'] },
        ]}
        podaci={[oFirmi({ path: t.put, naslov: t.seo.naslov, opis: t.seo.opis, jezik: t.jezik })]}
      />
      <VrhDvoje
        nad={
          <>
            {vlasnikSlika && <img className="on-lice" src={vlasnikSlika.src} width={vlasnikSlika.w} height={vlasnikSlika.h} alt={vlasnik} />}
            {t.vrh.nad}
          </>
        }
        naslov={t.vrh.naslov}
        uvod={t.vrh.uvod}
        desno={<GoogleRecenzije jezik={t.jezik} />}
      >
        <p className="on-dostupni">{t.vrh.uvod2}</p>
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={whatsappLink} target="_blank" rel="noopener">{t.vrh.whatsapp}</a>
          <BrojTelefona className="ok-broj st-veza on-broj" />
        </div>
      </VrhDvoje>

      <section className="st-dio on-kako st-krem">
        <div className="st-sirina on-dva">
          <DioNaslov naslov={t.kako.naslov} uvod={t.kako.uvod} />
          <ol className="on-pravila">
            {t.kako.pravila.map((p) => (
              <li key={p.naslov}>
                <h3>{p.naslov}</h3>
                <p>
                  {p.opis}
                  {p.put && <> <Link to={p.put}>{p.veza}</Link></>}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="st-dio on-rade">
        <div className="st-sirina">
          <DioNaslov naslov={t.rade.naslov} />
          <ul className="on-lista">
            {t.rade.lista.map((r) => (
              <li key={r.slug}>
                <Link to={r.put}>
                  <img src={`/radovi/${r.slug}-mini.webp`} width="270" height="173" loading="lazy" decoding="async" alt="" />
                  <span className="on-lista__ime">
                    <b>{r.ime}</b>
                    <small>{r.oznaka}</small>
                  </span>
                  <span className="on-lista__opis">{r.opis}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="on-jos">
            {t.rade.jos} <Link to={t.rade.sviPut}>{t.rade.svi}</Link>
          </p>
        </div>
      </section>

      <section className="st-dio on-ukratko">
        <div className="st-sirina on-dva">
          <DioNaslov naslov={t.ukratko.naslov} />
          <dl className="on-u">
            {t.ukratko.stavke.map((s) => (
              <div key={s.pojam} className="on-u__red">
                <dt>{s.pojam}</dt>
                <dd>{s.opis.map((d) => (typeof d === 'string' ? d : <a key={d.href} href={d.href}>{d.tekst}</a>))}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ZavrsniPoziv {...t.poziv} />
    </div>
  )
}
