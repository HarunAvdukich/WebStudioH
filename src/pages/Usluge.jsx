import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { Vrh, DioNaslov, Kvacice, PitajteZaOvo } from '../components/stranica/dijelovi.jsx'
import SmjenaRijeci from '../components/stranica/SmjenaRijeci.jsx'
import Snimci from '../components/stranica/Snimci.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import IgraOlx from '../components/igre/IgraOlx.jsx'
import IgraTermin from '../components/igre/IgraTermin.jsx'
import Vodic from '../components/igre/Vodic.jsx'
import { PAROVI } from '../lib/jezik.js'
import { uslugeLinkovi } from '../uslugeLinkovi.js'
import '../components/stranica/stranica.css'
import '../components/igre/igre.css'
import '../components/usluge/usluge.css'

// Stranice koje detaljno opisuju uslugu (samo na bosanskom).
const linkoviZa = (id) => uslugeLinkovi.filter((l) => l.id === id || (id === 'seo' && l.id === 'olx') || (id === 'sistemi' && l.id === 'termin'))

// Stavka sa linkovima (npr. "Kako to izgleda uživo: mrt.ba i smarttime.ba").
function Uzivo({ uzivo }) {
  return (
    <>
      {uzivo.tekst}{' '}
      {uzivo.linkovi.map((l, i) => (
        <span key={l.url}>
          {i > 0 && ' · '}
          <a href={l.url} target="_blank" rel="noopener">
            {l.ime}
          </a>
        </span>
      ))}
    </>
  )
}

// Pravi snimci urađenih stranica uz uslugu (računar ili telefoni).
export default function Usluge({ t }) {
  const igra = (s) => {
    if (!s.igra) return null
    const ti = t.igre[s.igra]
    return (
      <div className="us-igra" data-pokret="pojavi">
        <h3 className="us-igra__naslov">{ti.naslov}</h3>
        {s.igra === 'olx' ? <IgraOlx t={ti} /> : <IgraTermin t={ti} />}
        <p className="us-igra__napomena">{ti.napomena}</p>
      </div>
    )
  }

  return (
    <div className="st st-usluge">
      <Seo
        punNaslov={t.seo.naslov}
        description={t.seo.opis}
        path={t.put}
        jezik={t.jezik}
        verzije={[
          { jezik: 'bs', path: '/usluge' },
          { jezik: 'en', path: PAROVI['/usluge'] },
        ]}
      />
      <Vrh nad={t.vrh.nad} naslov={t.vrh.naslov} uvod={t.vrh.uvod}>
        <span className="smj-red">
          {t.vrh.smjena.prije} <SmjenaRijeci rijeci={t.vrh.smjena.rijeci} iza={t.vrh.smjena.poslije} />
        </span>
      </Vrh>

      {[...t.stepenice, t.odrzavanje].map((s) => (
        <section className="us-korak" id={s.id} key={s.id}>
          <div className={`st-sirina us-korak__in${s.slike || s.igra ? '' : ' us-korak__in--tekst'}`}>
            <div>
              <h2 className="us-korak__ime">{s.ime}</h2>
              <p className="us-korak__cijena">{s.cijena}</p>
              <p className="us-korak__naslov">{s.naslov}</p>
              {s.opis && <p className="us-korak__opis">{s.opis}</p>}
              <div className="us-pitaj">
                {s.usluge.map((u) => (
                  <PitajteZaOvo key={u.ime} usluga={u} pitaj={t.pitaj} />
                ))}
              </div>
              {t.jezik === 'bs' && linkoviZa(s.id).length > 0 && (
                <ul className="us-detalji">
                  {linkoviZa(s.id).map((l) => (
                    <li key={l.put}><Link to={l.put}>{l.naziv}</Link></li>
                  ))}
                </ul>
              )}
            </div>
            <Kvacice stavke={s.uzivo ? [...s.stavke, <Uzivo key="uzivo" uzivo={s.uzivo} />] : s.stavke} />
            {s.slike && <Snimci s={s.slike} />}
            {igra(s)}
          </div>
        </section>
      ))}

      <section className="st-dio us-vodic">
        <div className="st-sirina us-vodic__in">
          <DioNaslov nad={t.vodic.nad} naslov={t.vodic.naslov} uvod={t.vodic.uvod} />
          <Vodic t={t.vodic} stepenice={t.stepenice} />
        </div>
      </section>

      <ZavrsniPoziv {...t.poziv} />
    </div>
  )
}
