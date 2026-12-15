import { Link, useNavigate } from 'react-router-dom'
import { useKatalog, artikala, tisuce, km } from '../podaci.js'
import { useGaraza } from '../garaza.jsx'
import { FIRMA, whatsapp } from '../firma.js'
import { Strelica, WhatsApp, Kamion, Novcanik, Pin } from '../ikone.jsx'
import BiracVozila from '../dijelovi/BiracVozila.jsx'
import Skuter from '../dijelovi/Skuter.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
import { useVidljivo } from '../pokret.js'

const NAJTRAZENIJE = [['remenovi', 'Remenovi'], ['variomati', 'Variomati i rolnice'], ['filteri', 'Filteri'], ['karburatori', 'Karburatori'], ['kocnice', 'Pločice i diskovi']]

function Izdvojeno({ k }) {
  const izbor = (() => {
    const sa = k.artikli.filter((a) => a.img && a.c)
    const akcija = sa.filter((a) => a.o > a.c && a.vr !== 'ostalo')
    const redom = ['remenovi', 'koferi', 'viziri', 'akumulatori', 'filteri', 'variomati', 'gume', 'kocnice', 'karburatori', 'retrovizori']
    const po = redom.map((v) => sa.find((a) => a.vr === v && !akcija.includes(a))).filter(Boolean)
    return [...akcija.slice(0, 3), ...po].slice(0, 8)
  })()
  return (
    <section className="izdvojeno sirina" aria-labelledby="h-izdvojeno">
      <header className="sekcija-glava">
        <h2 id="h-izdvojeno">Iz police</h2>
        <Link to="/katalog" className="veza">Cijeli katalog <Strelica width="18" height="18" /></Link>
      </header>
      <div className="traka-kartica">{izbor.map((a, i) => <Kartica key={a.id} k={k} a={a} red={i} />)}</div>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  const g = useGaraza()
  const idi = useNavigate()
  const [refMarke, vMarke] = useVidljivo()
  return (
    <>
      <section className="hero">
        <div className="sirina hero-u">
          <div className="hero-tekst">
            <h1>Dijelovi za skutere, motocikle i quadove.</h1>
            <p>Izaberite šta vozite, pa shop pokazuje samo dijelove koji tom vozilu odgovaraju. Šaljemo iz Banje Luke, plaćate pouzećem.</p>
            <BiracVozila tamno onGotovo={() => idi('/katalog')} />
            <ul className="hero-brzo" aria-label="Najtraženije">
              {NAJTRAZENIJE.map(([s, n]) => k?.vrste[s] && <li key={s}><Link to={`/katalog?vrsta=${s}`}>{n}</Link></li>)}
            </ul>
          </div>
          <div className="hero-crtez">
            <Skuter />
            <p className="crtez-uputa">Dodirnite dio na crtežu, pa vidite šta imamo.</p>
          </div>
        </div>
      </section>

      {k && (
        <>
          <section className="indeks sirina" aria-labelledby="h-indeks">
            <header className="sekcija-glava">
              <h2 id="h-indeks">Dijelovi po sistemu</h2>
              <p>{tisuce(k.ukupno)} dijelova na ovoj skici, a na PIK-u ih imamo {tisuce(k.naPiku)}.</p>
            </header>
            <div className="indeks-mreza">
              {k.odjeli.filter((o) => o.broj).map((o) => (
                <div key={o.s} className="indeks-kol">
                  <h3><Link to={`/katalog?odjel=${o.s}`}>{o.n}</Link><small>{o.broj}</small></h3>
                  <ul>
                    {Object.entries(k.vrste).filter(([, v]) => v.o === o.s).sort((a, b) => b[1].broj - a[1].broj).map(([s, v]) => (
                      <li key={s}><Link to={`/katalog?vrsta=${s}`}>{v.n}<small>{v.broj}</small></Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <Izdvojeno k={k} />

          <section ref={refMarke} className={`marke${vMarke ? ' vidljivo' : ''}`} aria-labelledby="h-marke">
            <div className="sirina">
              <header className="sekcija-glava">
                <h2 id="h-marke">Šta vozite?</h2>
                <p>Dodirnite marku, shop pamti izbor dok kupujete.</p>
              </header>
              <ul className="marke-lista">
                {k.vozila.map((v, i) => (
                  <li key={v.s} style={{ '--r': i % 8 }}>
                    <button className={g.vm === v.s ? 'na' : ''} onClick={() => { g.postavi(v.s); idi('/katalog') }}>
                      <b>{v.n}</b><small>{artikala(v.b)}</small>
                    </button>
                  </li>
                ))}
              </ul>
              {k.brendovi.length > 0 && (
                <p className="proizvodjaci"><span>Proizvođači</span>{k.brendovi.slice(0, 9).map((b) => <Link key={b.s} to={`/katalog?br=${b.s}`}>{b.n}</Link>)}</p>
              )}
            </div>
          </section>
        </>
      )}

      <section className="kupovina sirina" aria-labelledby="h-kupovina">
        <h2 id="h-kupovina">Kako kupujete</h2>
        <ol>
          <li><Pin /><div><b>Izaberite dio</b><span>Marku i model birate jednom, a ostalo shop filtrira.</span></div></li>
          <li><Novcanik /><div><b>Plaćate pouzećem</b><span>Plaćate kuriru pri preuzimanju paketa.</span></div></li>
          <li><Kamion /><div><b>Stiže za 24 do 48 sati</b><span>Poštarina je {FIRMA.postarina} KM, a lično preuzimanje u {FIRMA.grad}u je besplatno.</span></div></li>
        </ol>
        <div className="po-dogovoru">
          <div>
            <h3>Ne vidite svoj dio?</h3>
            <p>Dio koji trenutno nemamo na stanju naručujemo po dogovoru. Pošaljite marku, model i godište.</p>
          </div>
          <a className="dugme zuto" href={whatsapp('Zdravo, tražim dio. Marka i model: ')} target="_blank" rel="noopener"><WhatsApp /> Pošaljite upit</a>
        </div>
      </section>
    </>
  )
}
