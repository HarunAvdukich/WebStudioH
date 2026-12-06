import { useEffect, useMemo, useRef, useState } from 'react'
import MalaKarta from './MalaKarta.jsx'
import { RELACIJE } from './geo.js'
import { T, IMENA, TEL, TEL_LIJEPO, TEL_INT, trajanje } from './tekst.js'

const SLIKE = '/demo-taxi-crnalic/slike/'
const GRUPE = ['aero', 'grad', 'izlet']
const MAPE = 'https://www.google.com/maps/search/?api=1&query=TAXI+Crnalic+Trg+Ivana+Krndelja+Mostar'
const WA = `https://wa.me/${TEL.slice(1)}`
const datumUMostaru = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Sarajevo', year: 'numeric', month: '2-digit', day: '2-digit' })

function pocetniJezik() {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'en' || q === 'bs') return q
  return 'bs'
}

const smanjenoPokreta = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

const PUNE = {
  tel: 'M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
  wa: 'M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.4c-.2.5-1 1-1.5 1-.4.1-.9.1-1.5-.1a12 12 0 0 1-5.6-4.6c-.4-.6-.9-1.6-.9-2.5s.5-1.4.7-1.6c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.3.5-.3.3c-.1.1-.2.3-.1.5.2.3.7 1.1 1.4 1.8.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1z',
  zvijezda: 'M12 2.8l2.75 5.9 6.45.75-4.8 4.4 1.3 6.35L12 17l-5.7 3.2 1.3-6.35-4.8-4.4 6.45-.75z',
}
const LINIJE = {
  obrni: 'M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',
  dolje: 'M12 4v15M6 13l6 6 6-6',
  desno: 'M4 12h15M13 6l6 6-6 6',
}

function Ikona({ ime }) {
  const puna = PUNE[ime]
  return (
    <svg className="ikona" viewBox="0 0 24 24" aria-hidden="true">
      {puna
        ? <path d={puna} fill="currentColor" />
        : <path d={LINIJE[ime]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

function Zvjezdice() {
  return <span className="zvjezdice" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Ikona key={i} ime="zvijezda" />)}</span>
}

function Opcije({ t, imena, bezTure }) {
  return GRUPE.map((g) => (
    <optgroup key={g} label={t.grupe[g]}>
      {RELACIJE.filter((r) => r.grupa === g && !(bezTure && r.tura)).map((r) => <option key={r.id} value={r.id}>{imena[r.id] || imena[r.cilj]}</option>)}
    </optgroup>
  ))
}

function Forma({ t, imena, relacija, setRelacija, obrnuto, setObrnuto, pregled, setPregled }) {
  const [p, setP] = useState({ datum: '', vrijeme: '', adresa: '', putnika: '2' })
  const [greske, setGreske] = useState({})
  const pregledRef = useRef(null)
  const urediRef = useRef(false)
  const datumRef = useRef(null)
  const izbor = imena[relacija.id] || imena[relacija.cilj]
  const od = obrnuto ? izbor : 'Mostar'
  const doo = obrnuto ? 'Mostar' : izbor
  const danas = datumUMostaru.format(new Date())

  useEffect(() => {
    if (pregled) pregledRef.current?.focus()
    if (!pregled && urediRef.current) {
      datumRef.current?.focus()
      urediRef.current = false
    }
  }, [pregled])

  const posalji = (e) => {
    e.preventDefault()
    const g = {}
    if (!p.datum) g.datum = 'datum'
    else if (p.datum < danas) g.datum = 'prosliDatum'
    if (!p.vrijeme) g.vrijeme = 'vrijeme'
    if (!p.adresa.trim()) g.adresa = 'adresa'
    setGreske(g)
    if (Object.keys(g).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(g)[0]}"]`)?.focus()
      return
    }
    setPregled(true)
    window.umami?.track('rezervacija-pregled', { relacija: relacija.id })
  }

  if (pregled) {
    const [god, m, d] = p.datum.split('-').map(Number)
    const datum = t.lang === 'en' ? new Date(god, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : `${d}. ${m}. ${god}.`
    const poruka = t.poruka({ od, do: doo, datum, vrijeme: p.vrijeme, adresa: p.adresa.trim(), putnika: p.putnika })
    return (
      <div className="forma pregled">
        <h3 className="forma-naslov" tabIndex={-1} ref={pregledRef}>{t.putniList}</h3>
        <p className="tiho-tekst">{t.putniListUvod}</p>
        <pre className="poruka">{poruka}</pre>
        <div className="dugmad">
          <a className="dugme zlatno" href={`${WA}?text=${encodeURIComponent(poruka)}`} target="_blank" rel="noopener" data-umami-event="rezervacija-whatsapp">
            <Ikona ime="wa" />{t.whatsapp}
          </a>
          <button type="button" className="dugme obrub" onClick={() => { urediRef.current = true; setPregled(false) }}>{t.uredi}</button>
        </div>
      </div>
    )
  }

  const polje = (ime, oznaka, tip, ostalo = {}) => (
    <label className={`polje${greske[ime] ? ' greska' : ''}`}>
      <span className="oznaka">{oznaka}</span>
      <input
        name={ime} type={tip} value={p[ime]}
        onChange={(e) => { setP({ ...p, [ime]: e.target.value }); if (greske[ime]) setGreske({ ...greske, [ime]: undefined }) }}
        aria-invalid={greske[ime] ? 'true' : undefined}
        aria-describedby={greske[ime] ? `g-${ime}` : undefined}
        {...ostalo}
      />
      {greske[ime] && <span className="greska-tekst" id={`g-${ime}`}>{t.greske[greske[ime]]}</span>}
    </label>
  )

  return (
    <form className="forma" onSubmit={posalji} noValidate>
      <div className="smjer">
        <label className="polje">
          <span className="oznaka">{t.od}</span>
          {obrnuto
            ? <select value={relacija.id} onChange={(e) => setRelacija(e.target.value)}><Opcije t={t} imena={imena} bezTure /></select>
            : <span className="vrijednost">Mostar</span>}
        </label>
        <button type="button" className="obrni" onClick={() => setObrnuto(!obrnuto)} disabled={relacija.tura} aria-label={t.obrni} title={t.obrni} aria-pressed={obrnuto}>
          <Ikona ime="obrni" />
        </button>
        <label className="polje">
          <span className="oznaka">{t.do}</span>
          {obrnuto
            ? <span className="vrijednost">Mostar</span>
            : <select value={relacija.id} onChange={(e) => setRelacija(e.target.value)}><Opcije t={t} imena={imena} /></select>}
        </label>
      </div>
      <div className="par">
        {polje('datum', t.datum, 'date', { min: danas, ref: datumRef })}
        {polje('vrijeme', t.vrijeme, 'time')}
      </div>
      <div className="par par-adresa">
        {polje('adresa', t.adresa, 'text', { placeholder: t.adresaPrimjer, autoComplete: 'street-address' })}
        <label className="polje">
          <span className="oznaka">{t.putnika}</span>
          <select name="putnika" value={p.putnika} onChange={(e) => setP({ ...p, putnika: e.target.value })}>
            {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <button type="submit" className="dugme zlatno siroko">{t.posalji}<Ikona ime="desno" /></button>
    </form>
  )
}

function Foto({ ime, t, omjer, klasa = '' }) {
  return (
    <figure className={`foto ${klasa}`} style={{ '--omjer': omjer }}>
      <img src={`${SLIKE}${ime}.webp`} alt={t.slike[ime]} loading="lazy" decoding="async" />
      <figcaption>{t.slike[ime]}</figcaption>
    </figure>
  )
}

export default function App() {
  const [jezik, setJezik] = useState(pocetniJezik)
  const t = T[jezik]
  const imena = IMENA[jezik]
  const [relId, setRelId] = useState('dubAero')
  const [obrnuto, setObrnuto] = useState(false)
  const [pregled, setPregled] = useState(false)
  const [skrol, setSkrol] = useState(false)
  const relacija = RELACIJE.find((r) => r.id === relId)
  const rezRef = useRef(null)
  const smanjeno = useMemo(smanjenoPokreta, [])
  const ime = imena[relacija.id] || imena[relacija.cilj]
  const ocjena = jezik === 'en' ? '5.0' : '5,0'

  useEffect(() => {
    document.documentElement.lang = jezik
    document.title = jezik === 'en' ? 'TAXI Crnalić · Mostar airport transfers and tours, 24/7' : 'TAXI Crnalić · Mostar, transferi sa aerodroma i ture, 0-24'
    const u = new URL(location.href)
    u.searchParams.set('lang', jezik)
    history.replaceState(null, '', u)
  }, [jezik])

  useEffect(() => {
    const na = () => setSkrol(window.scrollY > 40)
    na()
    window.addEventListener('scroll', na, { passive: true })
    return () => window.removeEventListener('scroll', na)
  }, [])

  const izaberi = (id) => {
    if (id !== relId) setPregled(false)
    setRelId(id)
    if (id === 'tura') setObrnuto(false)
  }
  const naRezervaciju = (id) => {
    if (id) {
      izaberi(id)
      setObrnuto(false)
      setPregled(false)
    }
    rezRef.current?.scrollIntoView({ behavior: smanjeno ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <header className={`vrh${skrol ? ' puna' : ''}`}>
        <a className="znak" href="#pocetak">TAXI CRNALIĆ</a>
        <nav aria-label={jezik === 'en' ? 'Sections' : 'Sadržaj'}>
          <a href="#rezervacija">{t.rezervisi}</a>
          <a href="#relacije">{t.navTablica}</a>
          <a href="#tura">{t.navTura}</a>
          <a href="#vozila">{t.navVozila}</a>
        </nav>
        <a className="vrh-tel" href={`tel:${TEL}`} aria-label={`${t.pozovi} ${TEL_LIJEPO}`} data-umami-event="poziv-vrh"><Ikona ime="tel" /><span>{TEL_LIJEPO}</span></a>
        <button type="button" className="jezik" onClick={() => setJezik(jezik === 'bs' ? 'en' : 'bs')} lang={jezik === 'bs' ? 'en' : 'bs'} aria-label={t.jezik}>
          {t.jezikKratko}
        </button>
      </header>

      <main id="pocetak">
        <section className="uvodni" aria-labelledby="naslov">
          <picture className="uvodni-slika">
            <source media="(max-width: 699px)" srcSet={`${SLIKE}noc-uska.webp`} />
            <img src={`${SLIKE}noc.webp`} alt={t.slike.noc} fetchpriority="high" />
          </picture>
          <div className="uvodni-sadrzaj">
            <h1 id="naslov">{t.naslov}</h1>
            <p className="uvodni-tekst">{t.uvod}</p>
            <div className="dugmad">
              <a className="dugme zlatno" href={`tel:${TEL}`} data-umami-event="poziv"><Ikona ime="tel" />{t.pozovi} {TEL_LIJEPO}</a>
              <button type="button" className="dugme obrub" onClick={() => naRezervaciju()}>{t.rezervisi}<Ikona ime="dolje" /></button>
            </div>
            <p className="dokaz">
              <a href={MAPE} target="_blank" rel="noopener"><b>{ocjena}</b><Zvjezdice /><span>{t.recenzije}</span></a>
              <span className="tacka" aria-hidden="true" />
              <span>{t.stalno}</span>
            </p>
          </div>
        </section>

        <section id="rezervacija" className="rezervacija" ref={rezRef} aria-labelledby="h-rez">
          <div className="rez-glava">
            <h2 id="h-rez">{t.tumac}</h2>
            <p>{t.rezUvod}</p>
          </div>
          <div className="rez-tijelo">
            <Forma t={t} imena={imena} relacija={relacija} setRelacija={izaberi} obrnuto={obrnuto} setObrnuto={setObrnuto} pregled={pregled} setPregled={setPregled} />
            <div className="ruta">
              <MalaKarta relacija={relacija} obrnuto={obrnuto} onIzaberi={izaberi} jezik={jezik} t={t} smanjeno={smanjeno} />
              <p className="ruta-ime" aria-live="polite">{obrnuto ? `${ime} → Mostar` : `Mostar → ${ime}`}</p>
              <dl className="ruta-podaci">
                <div><dt>{t.km}</dt><dd>{relacija.tura ? '~' : ''}{relacija.km}</dd></div>
                <div><dt>{t.voznja}</dt><dd>{relacija.tura ? t.tura68 : trajanje(relacija.min, t)}</dd></div>
                <div><dt>{t.granica}</dt><dd>{relacija.granica ? t.da : t.ne}</dd></div>
              </dl>
              <p className="ruta-savjet">{t.klikniGrad}</p>
            </div>
          </div>
        </section>

        <section id="relacije" className="odjeljak" aria-labelledby="h-relacije">
          <div className="glava">
            <h2 id="h-relacije">{t.tablicaNaslov}</h2>
            <p>{t.tablicaUvod}</p>
          </div>
          <div className="tablice">
            {GRUPE.map((g) => (
              <table key={g}>
                <caption>{t.grupe[g]}</caption>
                <thead><tr><th scope="col">{t.odrediste}</th><th scope="col" className="br">{t.km}</th><th scope="col">{t.voznja}</th><th scope="col"><span className="sr">{t.naKartu}</span></th></tr></thead>
                <tbody>
                  {RELACIJE.filter((r) => r.grupa === g).map((r) => (
                    <tr key={r.id} className={r.id === relId ? 'izabran' : undefined}>
                      <th scope="row">{imena[r.id] || imena[r.cilj]}</th>
                      <td className="br">{r.tura ? '~' : ''}{r.km}</td>
                      <td>{r.tura ? t.tura68 : trajanje(r.min, t)}</td>
                      <td className="akcija"><button type="button" className="red-dugme" onClick={() => naRezervaciju(r.id)}>{t.naKartu}<span className="sr"> {imena[r.id] || imena[r.cilj]}</span></button></td>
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
            <p className="vodeci">{t.turaUvod}</p>
            <ol className="stanice">
              {t.turaStanice.map((s) => <li key={s.id}><b>{s.ime}</b><span>{s.opis}</span></li>)}
            </ol>
            <ul className="stavke">{t.turaStavke.map((s) => <li key={s}>{s}</li>)}</ul>
            <button type="button" className="dugme zlatno" onClick={() => naRezervaciju('tura')}>{t.turaRezervisi}<Ikona ime="desno" /></button>
          </div>
          <div className="tura-slike">
            <Foto ime="blagaj" t={t} omjer="3 / 4" />
            <Foto ime="pocitelj" t={t} omjer="3 / 4" klasa="spusteno" />
          </div>
        </section>

        <section id="vozila" className="odjeljak" aria-labelledby="h-vozila">
          <div className="glava">
            <h2 id="h-vozila">{t.vozilaNaslov}</h2>
            <p>{t.vozilaUvod}</p>
          </div>
          <div className="vozila-slike">
            <Foto ime="auto-crna" t={t} omjer="4 / 5" />
            <Foto ime="taxi-srebrna" t={t} omjer="4 / 5" />
            <Foto ime="vozac-snijeg" t={t} omjer="4 / 5" />
          </div>
          <dl className="cinjenice">
            {t.vozilaStavke.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>

        <section className="ocjena" aria-labelledby="h-ocjena">
          <p className="ocjena-broj" aria-hidden="true">{ocjena}</p>
          <div className="ocjena-tekst">
            <Zvjezdice />
            <h2 id="h-ocjena">{t.ocjenaNaslov}</h2>
            <p>{t.ocjenaTekst} <a href={MAPE} target="_blank" rel="noopener">{t.ocjenaLink}</a></p>
          </div>
          <div className="dugmad">
            <a className="dugme zlatno" href={`tel:${TEL}`} data-umami-event="poziv-ocjena"><Ikona ime="tel" />{TEL_LIJEPO}</a>
            <a className="dugme obrub" href={WA} target="_blank" rel="noopener" data-umami-event="whatsapp-ocjena"><Ikona ime="wa" />WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="podnozje">
        <div>
          <p className="znak">TAXI CRNALIĆ</p>
          <p>{t.adresaFirme}</p>
          <p>{t.radno}</p>
        </div>
        <p className="kontakti">
          <a href={`tel:${TEL}`}>{TEL_INT}</a>
          <a href={WA} target="_blank" rel="noopener">WhatsApp</a>
          <a href={`viber://chat?number=%2B${TEL.slice(1)}`}>Viber</a>
        </p>
        <p className="napomena">
          {t.napomena} {t.izradio} <a href="https://hunar.ba/?utm_source=demo-taxi-crnalic">Hunar</a>.
        </p>
      </footer>

      <div className="poziv-traka">
        <a className="dugme zlatno" href={`tel:${TEL}`} data-umami-event="poziv-traka"><Ikona ime="tel" />{t.pozovi} {TEL_LIJEPO}</a>
        <a className="dugme obrub kvadrat" href={WA} target="_blank" rel="noopener" aria-label="WhatsApp" data-umami-event="whatsapp-traka"><Ikona ime="wa" /></a>
      </div>
    </>
  )
}
