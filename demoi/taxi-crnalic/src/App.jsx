import { useEffect, useMemo, useRef, useState } from 'react'
import Karta from './Karta.jsx'
import { RELACIJE } from './geo.js'
import { T, IMENA, TEL, TEL_LIJEPO, TEL_INT, trajanje } from './tekst.js'

const SLIKE = '/demo-taxi-crnalic/slike/'
const GRUPE = ['aero', 'grad', 'izlet']
const MAPE = 'https://www.google.com/maps/search/?api=1&query=TAXI+Crnalic+Trg+Ivana+Krndelja+Mostar'

function pocetniJezik() {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'en' || q === 'bs') return q
  return (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'bs'
}

function useVelicina(ref) {
  const [v, setV] = useState({ W: 1440, H: 900 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setV({ W: Math.round(e.contentRect.width), H: Math.round(e.contentRect.height) }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return v
}

const smanjenoPokreta = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function Ikona({ ime }) {
  const p = {
    tel: 'M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
    obrni: 'M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',
    wa: 'M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.4c-.2.5-1 1-1.5 1-.4.1-.9.1-1.5-.1a12 12 0 0 1-5.6-4.6c-.4-.6-.9-1.6-.9-2.5s.5-1.4.7-1.6c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.3.5-.3.3c-.1.1-.2.3-.1.5.2.3.7 1.1 1.4 1.8.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1z',
  }[ime]
  const puna = ime !== 'obrni'
  return (
    <svg className="ikona" viewBox="0 0 24 24" aria-hidden="true">
      <path d={p} fill={puna ? 'currentColor' : 'none'} stroke={puna ? 'none' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Tumac({ t, imena, relacija, setRelacija, obrnuto, setObrnuto }) {
  const [p, setP] = useState({ datum: '', vrijeme: '', adresa: '', putnika: '2' })
  const [greske, setGreske] = useState({})
  const [list, setList] = useState(null)
  const izbor = imena[relacija.id] || imena[relacija.cilj]
  const od = obrnuto ? izbor : 'Mostar'
  const doo = obrnuto ? 'Mostar' : izbor

  const posalji = (e) => {
    e.preventDefault()
    const g = {}
    if (!p.datum) g.datum = t.greske.datum
    if (!p.vrijeme) g.vrijeme = t.greske.vrijeme
    if (!p.adresa.trim()) g.adresa = t.greske.adresa
    setGreske(g)
    if (Object.keys(g).length) {
      const prvo = e.currentTarget.querySelector(`[name="${Object.keys(g)[0]}"]`)
      prvo?.focus()
      return
    }
    const [god, m, d] = p.datum.split('-').map(Number)
    const datum = t.lang === 'en' ? new Date(god, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : `${d}. ${m}. ${god}.`
    setList({ od, do: doo, datum, vrijeme: p.vrijeme, adresa: p.adresa.trim(), putnika: p.putnika })
    window.umami?.track('rezervacija-pregled', { relacija: relacija.id })
  }

  if (list) {
    const tekst = t.poruka(list)
    return (
      <div className="tumac putni" aria-live="polite">
        <h2 className="tumac-naslov">{t.putniList}</h2>
        <p className="putni-uvod">{t.putniListUvod}</p>
        <pre className="putni-poruka">{tekst}</pre>
        <a className="dugme glavno" href={`https://wa.me/${TEL.slice(1)}?text=${encodeURIComponent(tekst)}`} target="_blank" rel="noopener" data-umami-event="rezervacija-whatsapp">
          <Ikona ime="wa" />{t.whatsapp}
        </a>
        <button type="button" className="dugme tiho" onClick={() => setList(null)}>{t.uredi}</button>
      </div>
    )
  }

  const polje = (ime, oznaka, tip, ostalo = {}) => (
    <label className={`red${greske[ime] ? ' greska' : ''}`}>
      <span className="red-oznaka">{oznaka}</span>
      <input
        name={ime} type={tip} value={p[ime]}
        onChange={(e) => { setP({ ...p, [ime]: e.target.value }); if (greske[ime]) setGreske({ ...greske, [ime]: undefined }) }}
        aria-invalid={greske[ime] ? 'true' : undefined}
        aria-describedby={greske[ime] ? `g-${ime}` : undefined}
        {...ostalo}
      />
      {greske[ime] && <span className="red-greska" id={`g-${ime}`}>{greske[ime]}</span>}
    </label>
  )

  return (
    <form className="tumac" onSubmit={posalji} noValidate>
      <h2 className="tumac-naslov">{t.tumac}</h2>
      <div className="red red-smjer">
        <span className="red-oznaka">{t.od}</span>
        <span className="red-vrijednost">{od}</span>
        <button type="button" className="obrni" onClick={() => setObrnuto(!obrnuto)} aria-label={t.obrni} title={t.obrni} aria-pressed={obrnuto}>
          <Ikona ime="obrni" />
        </button>
      </div>
      <label className="red">
        <span className="red-oznaka">{t.do}</span>
        {obrnuto ? (
          <span className="red-vrijednost">Mostar</span>
        ) : (
          <select value={relacija.id} onChange={(e) => setRelacija(e.target.value)} className="red-izbor">
            {GRUPE.map((g) => (
              <optgroup key={g} label={t.grupe[g]}>
                {RELACIJE.filter((r) => r.grupa === g).map((r) => <option key={r.id} value={r.id}>{imena[r.id] || imena[r.cilj]}</option>)}
              </optgroup>
            ))}
          </select>
        )}
      </label>
      {obrnuto && (
        <label className="red">
          <span className="red-oznaka">{t.od}</span>
          <select value={relacija.id} onChange={(e) => setRelacija(e.target.value)} className="red-izbor">
            {GRUPE.map((g) => (
              <optgroup key={g} label={t.grupe[g]}>
                {RELACIJE.filter((r) => r.grupa === g && !r.tura).map((r) => <option key={r.id} value={r.id}>{imena[r.id] || imena[r.cilj]}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
      )}
      <div className="red-par">
        {polje('datum', t.datum, 'date', { min: new Date().toISOString().slice(0, 10) })}
        {polje('vrijeme', t.vrijeme, 'time')}
      </div>
      {polje('adresa', t.adresa, 'text', { placeholder: t.adresaPrimjer, autoComplete: 'street-address' })}
      <label className="red">
        <span className="red-oznaka">{t.putnika}</span>
        <select name="putnika" value={p.putnika} onChange={(e) => setP({ ...p, putnika: e.target.value })} className="red-izbor">
          {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <button type="submit" className="dugme glavno">{t.posalji}</button>
    </form>
  )
}

function Traka({ t, relacija }) {
  return (
    <dl className="traka">
      <div><dt className="sr">{t.odrediste}</dt><dd className="traka-smjer">Mostar → {IMENA[t.lang][relacija.id] || IMENA[t.lang][relacija.cilj]}</dd></div>
      <div><dt>{t.km}</dt><dd><b>{relacija.km}</b></dd></div>
      <div><dt>{t.voznja}</dt><dd><b>{relacija.tura ? t.tura68 : trajanje(relacija.min, t)}</b></dd></div>
      <div><dt>{t.granica}</dt><dd><b>{relacija.granica ? t.da : t.ne}</b></dd></div>
    </dl>
  )
}

function Ploca({ ime, t, ratio, oznaka }) {
  return (
    <figure className="ploca" style={{ '--omjer': ratio }}>
      <img src={`${SLIKE}${ime}.webp`} alt={t.slike[ime]} loading="lazy" decoding="async" />
      <figcaption><span>{t.slike[ime]}</span>{oznaka && <span className="ploca-polje">{oznaka}</span>}</figcaption>
    </figure>
  )
}

export default function App() {
  const [jezik, setJezik] = useState(pocetniJezik)
  const t = T[jezik]
  const imena = IMENA[jezik]
  const [relId, setRelId] = useState('dubAero')
  const [obrnuto, setObrnuto] = useState(false)
  const relacija = RELACIJE.find((r) => r.id === relId)
  const heroRef = useRef(null)
  const { W, H } = useVelicina(heroRef)
  const smanjeno = useMemo(smanjenoPokreta, [])
  const siroko = W >= 900

  useEffect(() => {
    document.documentElement.lang = jezik
    document.title = jezik === 'en' ? 'TAXI Crnalić · Mostar airport transfers and tours, 24/7' : 'TAXI Crnalić · Mostar, transferi sa aerodroma i ture, 0-24'
    const u = new URL(location.href)
    u.searchParams.set('lang', jezik)
    history.replaceState(null, '', u)
  }, [jezik])

  // Slobodan dio ekrana za kartu (bez naslova i tumača).
  const okvir = siroko
    ? { x0: W >= 1180 ? 400 : 60, y0: 40, x1: W - 480, y1: H - 110 }
    : { x0: 50, y0: 30, x1: W - 80, y1: H - 30 }

  const izaberi = (id) => { setRelId(id); setObrnuto(false) }
  const naKartu = (id) => {
    izaberi(id)
    heroRef.current?.closest('.atlas')?.scrollIntoView({ behavior: smanjeno ? 'auto' : 'smooth', block: 'start' })
  }

  const naslovnica = (
    <div className="naslovnica">
      <p className="naslov-traka"><b>TAXI CRNALIĆ</b><span>{t.podnaslov}</span></p>
      <a className="tel" href={`tel:${TEL}`} data-umami-event="poziv"><Ikona ime="tel" /><span className="sr">{t.pozovi} </span>{TEL_LIJEPO}</a>
      {siroko && <p className="uvod">{t.uvod}</p>}
    </div>
  )

  return (
    <>
      <header className="vrh">
        <span className="vrh-ime">TAXI CRNALIĆ</span>
        <nav aria-label="Sadržaj">
          <a href="#relacije">{t.navTablica}</a>
          <a href="#tura">{t.navTura}</a>
          <a href="#vozila">{t.navVozila}</a>
        </nav>
        <button type="button" className="jezik" onClick={() => setJezik(jezik === 'bs' ? 'en' : 'bs')} lang={jezik === 'bs' ? 'en' : 'bs'}>
          {t.jezik}
        </button>
      </header>

      <main>
        <section className="atlas" aria-labelledby="naslov">
          <h1 id="naslov" className="sr">{t.naslov}</h1>
          {!siroko && naslovnica}
          <div className="list" ref={heroRef}>
            <Karta W={W} H={H} okvir={okvir} relacija={relacija} onIzaberi={izaberi} jezik={jezik} t={t} smanjeno={smanjeno} />
            {siroko && naslovnica}
            {siroko && <Traka t={t} relacija={relacija} />}
          </div>
          <div className="margina" aria-hidden="true">
            <div className="m-gore">{'ABCDEF'.split('').map((l) => <span key={l}>{l}</span>)}</div>
            <div className="m-lijevo">{'1234'.split('').map((l) => <span key={l}>{l}</span>)}</div>
          </div>
          {!siroko && <Traka t={t} relacija={relacija} />}
          <div className="tumac-mjesto">
            <Tumac t={t} imena={imena} relacija={relacija} setRelacija={izaberi} obrnuto={obrnuto} setObrnuto={setObrnuto} />
          </div>
          {!siroko && <p className="uvod">{t.uvod}</p>}
          <p className="savjet">{t.klikniGrad}</p>
        </section>

        <section id="relacije" className="odjeljak tablica-odj" aria-labelledby="h-relacije">
          <div className="odj-glava">
            <h2 id="h-relacije">{t.tablicaNaslov}</h2>
            <p>{t.tablicaUvod}</p>
          </div>
          <div className="tablica">
            {GRUPE.map((g) => (
              <table key={g}>
                <caption>{t.grupe[g]}</caption>
                <thead><tr><th scope="col">{t.odrediste}</th><th scope="col">{t.km}</th><th scope="col">{t.voznja}</th><th scope="col">{t.granica}</th><th scope="col"><span className="sr">{t.naKartu}</span></th></tr></thead>
                <tbody>
                  {RELACIJE.filter((r) => r.grupa === g).map((r) => (
                    <tr key={r.id} className={r.id === relId ? 'izabran' : undefined}>
                      <th scope="row">{imena[r.id] || imena[r.cilj]}</th>
                      <td className="broj">{r.tura ? '~' : ''}{r.km}</td>
                      <td>{r.tura ? t.tura68 : trajanje(r.min, t)}</td>
                      <td>{r.granica ? t.da : t.ne}</td>
                      <td><button type="button" className="na-kartu" onClick={() => naKartu(r.id)}>{t.naKartu}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </section>

        <section id="tura" className="odjeljak tura" aria-labelledby="h-tura">
          <div className="tura-tekst">
            <h2 id="h-tura">{t.turaNaslov}</h2>
            <p className="tura-uvod">{t.turaUvod}</p>
            <ol className="stanice">
              {t.turaStanice.map((s, i) => (
                <li key={s.id}><span className="stanica-broj">{i + 1}</span><b>{s.ime}</b><span>{s.opis}</span></li>
              ))}
            </ol>
            <ul className="tura-stavke">{t.turaStavke.map((s) => <li key={s}>{s}</li>)}</ul>
            <button type="button" className="dugme glavno" onClick={() => naKartu('tura')}>{t.turaRezervisi}</button>
          </div>
          <div className="tura-ploce">
            <Ploca ime="blagaj" t={t} ratio="3 / 4" />
            <Ploca ime="pocitelj" t={t} ratio="3 / 4" />
          </div>
        </section>

        <section id="vozila" className="odjeljak vozila" aria-labelledby="h-vozila">
          <div className="odj-glava">
            <h2 id="h-vozila">{t.vozilaNaslov}</h2>
            <p>{t.vozilaUvod}</p>
          </div>
          <dl className="legenda">
            {t.vozilaStavke.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="vozila-ploce">
            <Ploca ime="auto-crna" t={t} ratio="3 / 4" />
            <Ploca ime="taxi-srebrna" t={t} ratio="3 / 4" />
            <Ploca ime="vozac-snijeg" t={t} ratio="3 / 4" />
          </div>
        </section>

        <section className="odjeljak ocjena" aria-labelledby="h-ocjena">
          <p className="ocjena-broj" aria-hidden="true">5,0</p>
          <div>
            <h2 id="h-ocjena">{t.ocjenaNaslov}</h2>
            <p>{t.ocjenaTekst} <a href={MAPE} target="_blank" rel="noopener">{t.ocjenaLink}</a></p>
          </div>
        </section>
      </main>

      <footer className="podnozje">
        <div className="podnozje-glavno">
          <b>TAXI CRNALIĆ</b>
          <p>{t.adresaFirme}</p>
          <p>{t.radno}</p>
          <p><a href={`tel:${TEL}`}>{TEL_INT}</a> · <a href={`https://wa.me/${TEL.slice(1)}`} target="_blank" rel="noopener">WhatsApp</a> · <a href={`viber://chat?number=%2B${TEL.slice(1)}`}>Viber</a></p>
        </div>
        <p className="napomena">
          {t.napomena} {t.izradio} <a href="https://hunar.ba/?utm_source=demo-taxi-crnalic">Hunar</a>.
        </p>
      </footer>

      {!siroko && (
        <a className="poziv-traka" href={`tel:${TEL}`} data-umami-event="poziv-traka"><Ikona ime="tel" />{t.pozovi} {TEL_LIJEPO}</a>
      )}
    </>
  )
}
