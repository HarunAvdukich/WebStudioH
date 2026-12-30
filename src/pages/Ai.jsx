import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, pitanjaClanka, usluga } from '../components/JsonLd.jsx'
import { VrhDvoje, DioNaslov, Kvacice, CestaPitanja } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import AiProba from '../components/ai/AiProba.jsx'
import Tabla from '../components/ai/Tabla.jsx'
import { waLink } from '../lib/whatsapp.js'
import * as t from '../stranice/ai.js'
import '../components/stranica/stranica.css'
import '../components/olx/olx.css'
import '../components/ai/ai.css'

// AI asistent i automatizacije (/ai-asistent).
export default function Ai() {
  return (
    <div className="st st-olx st-ai">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        podaci={[
          usluga({ path: t.put, naziv: 'AI asistent i automatizacije', opis: t.seo.opis }),
          pitanjaClanka({ pitanja: t.pitanja.lista }),
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'AI asistent i automatizacije', path: t.put },
          ]),
        ]}
      />

      <VrhDvoje
        {...t.vrh}
        desno={
          <>
            <h2 className="ai-proba-naslov">{t.proba.naslov}</h2>
            <AiProba t={t.proba} />
          </>
        }
      >
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={waLink(t.dugmad.poruka)} target="_blank" rel="noopener">{t.dugmad.pitaj}</a>
          <a className="ox-link" href="https://mrt.ba" target="_blank" rel="noopener">{t.dugmad.mrt}</a>
        </div>
      </VrhDvoje>

      <section className="st-dio ai-dokaz" id="dokaz">
        <div className="st-sirina">
          <DioNaslov naslov={t.dokaz.naslov} uvod={t.dokaz.uvod} />
          <dl className="ai-brojke">
            {t.dokaz.brojke.map((b) => (
              <div key={b.opis}>
                <dt>{b.opis} <small>{b.datum}</small></dt>
                <dd>{b.broj}</dd>
              </div>
            ))}
          </dl>
          <Link to={t.dokaz.put} className="ox-link">{t.dokaz.link}</Link>
        </div>
      </section>

      <section className="st-dio ai-asistent">
        <div className="st-sirina ox-dva ai-dva">
          <div>
            <DioNaslov naslov={t.asistent.naslov} />
            <Kvacice stavke={t.asistent.stavke} />
          </div>
          <div>
            <DioNaslov naslov={t.garancije.naslov} />
            <ul className="ai-garancije">
              {t.garancije.lista.map((g) => (
                <li key={g.naslov}>
                  <h3>{g.naslov}</h3>
                  <p>{g.opis}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="st-dio ai-tabla" id="tabla">
        <div className="st-sirina ox-dva ai-dva">
          <div>
            <DioNaslov naslov={t.tabla.naslov.join(' ')} uvod={t.tabla.uvod} />
            <ol className="ai-koraci">
              {t.tabla.koraci.map((k) => <li key={k.b}><b>{k.b}</b> {k.s}</li>)}
            </ol>
            <p className="ai-cijena"><b>{t.tabla.cijena}</b> <span>{t.tabla.uz}</span></p>
            <a className="ok-dugme" href={waLink(t.tabla.poruka)} target="_blank" rel="noopener">{t.tabla.dugme}</a>
          </div>
          <Tabla t={t.tabla} />
        </div>
      </section>

      <section className="st-dio ai-auto" id="automatizacije">
        <div className="st-sirina">
          <DioNaslov naslov={t.automatizacije.naslov} uvod={t.automatizacije.uvod} />
          {t.automatizacije.grupe.map((g, n) => (
            <details className="ai-grupa" key={g.ime} open={n === 0}>
              <summary>
                <h3 className="ai-grupa__ime">{g.ime}</h3>
                <span>{g.lista.length}</span>
              </summary>
              <ul className="ai-lista">
                {g.lista.map((a) => (
                  <li key={a.naslov}>
                    <h4>{a.naslov}</h4>
                    <p>{a.opis}</p>
                    <b>{a.cijena}</b>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <p className="ai-drugo">{t.automatizacije.drugo}</p>
        </div>
      </section>

      <section className="st-dio ai-cijene" id="cijena">
        <div className="st-sirina">
          <DioNaslov naslov={t.cijene.naslov} />
          <div className="ai-cijene__dva">
            {t.cijene.grupe.map((g) => (
              <div key={g.ime}>
                <h3>{g.ime}</h3>
                <ul>
                  {g.lista.map((c) => (
                    <li key={c.ime}>
                      <h4>{c.ime}</h4>
                      <p className="ai-cijena"><b>{c.cijena}</b> <span>{c.uz}</span></p>
                      <p>{c.opis}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="ai-drugo">{t.cijene.napomena}</p>
        </div>
      </section>

      <section className="st-dio ox-pitanja-dio">
        <div className="st-sirina ox-dva">
          <div>
            <DioNaslov naslov={t.pitanja.naslov} />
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
