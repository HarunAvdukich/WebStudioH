import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { VrhDvoje, DioNaslov, Kvacice } from '../components/stranica/dijelovi.jsx'
import Snimci from '../components/stranica/Snimci.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import IgraOlx from '../components/igre/IgraOlx.jsx'
import IgraTermin from '../components/igre/IgraTermin.jsx'
import Vodic from '../components/igre/Vodic.jsx'
import { PAROVI } from '../lib/jezik.js'
import { waLink } from '../lib/whatsapp.js'
import '../components/stranica/stranica.css'
import '../components/igre/igre.css'
import '../components/usluge/usluge.css'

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

// Popis usluga sa cijenom na vrhu, pa po jedna cjelina: šta dobijate, pravi snimak ili proba i jedan
// sljedeći korak sa svojom porukom.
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

  const cjeline = [...t.stepenice, t.odrzavanje]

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
      <VrhDvoje
        nad={t.vrh.nad}
        naslov={t.vrh.naslov}
        uvod={t.vrh.uvod}
        desno={(
          <nav className="us-popis" aria-label={t.vrh.nad}>
            {cjeline.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                <b>{s.oznaka}</b>
                <span>{s.od}</span>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
              </a>
            ))}
          </nav>
        )}
      />

      {cjeline.map((s) => (
        <section className={`us-korak${s.id === 'shop' ? ' st-krem' : ''}`} id={s.id} key={s.id}>
          <div className={`st-sirina us-korak__in${s.slike || s.igra ? '' : ' us-korak__in--tekst'}`}>
            <div className="us-korak__glava">
              <h2 className="us-korak__ime">{s.ime}</h2>
              <p className="us-korak__cijena">{s.cijena}</p>
              <p className="us-korak__naslov">{s.naslov}</p>
            </div>
            <div className="us-korak__dno">
              <Kvacice stavke={s.uzivo ? [...s.stavke, <Uzivo key="uzivo" uzivo={s.uzivo} />] : s.stavke} />
              <p className="us-korak__dalje">
                <a className="ok-dugme" href={waLink(s.korak.poruka)} target="_blank" rel="noopener">{s.korak.dugme}</a>
                <Link to={s.korak.put}>{s.korak.vise}</Link>
                {t.jezik === 'bs' && s.id === 'sistemi' && <Link to="/ai-asistent">AI asistent i automatizacije</Link>}
              </p>
            </div>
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

      <ZavrsniPoziv {...t.poziv} className="us-kraj" />
    </div>
  )
}
