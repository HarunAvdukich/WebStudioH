import { useEffect, useMemo, useRef, useState } from 'react'
import Veza from '../dijelovi/Veza.jsx'
import Kartica, { KarticaOkvir } from '../dijelovi/Kartica.jsx'
import { useStanje } from '../stanje.jsx'
import { useKatalog, km, slika, artikala } from '../podaci.js'
import { useIzranjanje, useBroji, manjePokreta } from '../pokreti.js'
import { FIRMA } from '../firma.js'
import { Trazi, Strelica, Lijevo, Desno, Kamion, Stit, Telefon, Kvaka, IKONE_ODJELA } from '../ikone.jsx'

const RIJECI = ['posao', 'igru', 'dom', 'nadzor', 'mrežu']
const CIPOVI = ['RTX 5080', 'Ryzen 7', 'SSD 1TB', 'Router', 'Kamera']

function Rotor() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (manjePokreta()) return
    const t = setInterval(() => setI((x) => (x + 1) % RIJECI.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="rotor" aria-live="off">
      {RIJECI.map((r, n) => <span key={r} className={n === i ? 'je' : n === (i + RIJECI.length - 1) % RIJECI.length ? 'bila' : ''} aria-hidden={n !== i}>{r}.</span>)}
    </span>
  )
}

function Scena({ k }) {
  const ref = useRef(null)
  // Pet poznatih artikala iz različitih odjela (cijena do 2.000 KM, najpregledaniji prvo)
  const izbor = useMemo(() => {
    const vrste = [154, 1499, 163, 2076, 31]
    return vrste.map((v) => k.artikli.filter((a) => a.v === v && a.sl.length && a.c >= 50 && a.c <= 2000 && a.b !== 'Ostalo').sort((x, y) => y.p - x.p || y.c - x.c)[0]).filter(Boolean)
  }, [k])
  useEffect(() => {
    if (manjePokreta() || !matchMedia('(hover: hover)').matches) return
    const el = ref.current
    let raf
    const mis = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { el.style.setProperty('--mx', x.toFixed(3)); el.style.setProperty('--my', y.toFixed(3)) })
    }
    const van = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) }
    const roditelj = el.closest('.hero')
    roditelj.addEventListener('pointermove', mis); roditelj.addEventListener('pointerleave', van)
    return () => { roditelj.removeEventListener('pointermove', mis); roditelj.removeEventListener('pointerleave', van); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div className="scena" ref={ref} aria-label="Izdvojeni artikli">
      {izbor.map((a, n) => (
        <Veza key={a.id} to={`/artikal/${a.s}`} slika="img" className={`plutac plutac--${n + 1}`} style={{ '--d': n }}>
          <span className="plutac__okvir">
            <img src={slika(a.sl[0])} alt="" loading={n < 2 ? 'eager' : 'lazy'} fetchpriority={n === 0 ? 'high' : 'auto'} />
            <i className="znak znak--gl" /><i className="znak znak--gd" /><i className="znak znak--dl" /><i className="znak znak--dd" />
          </span>
          <span className="plutac__tekst"><small>{a.b}</small><b>{a.n}</b><em>{km(a.c)}</em></span>
        </Veza>
      ))}
      <svg className="scena__linije" viewBox="0 0 600 600" aria-hidden="true">
        <circle cx="300" cy="300" r="250" /><circle cx="300" cy="300" r="170" /><path d="M300 30v540M30 300h540" />
      </svg>
    </div>
  )
}

function Broj({ cilj }) {
  const [ref, v] = useBroji(cilj)
  return <b className="broj" ref={ref}>{v.toLocaleString('de-DE')}</b>
}

function Traka({ naslov, children, veza }) {
  const ref = useRef(null)
  const pomak = (s) => ref.current?.scrollBy({ left: s * ref.current.clientWidth * 0.8, behavior: manjePokreta() ? 'auto' : 'smooth' })
  return (
    <section className="odjeljak">
      <header className="odjeljak__glava" data-u>
        <h2>{naslov}</h2>
        <div className="odjeljak__alati">
          {veza}
          <button type="button" className="ikona-dugme ikona-dugme--okvir" onClick={() => pomak(-1)} aria-label="Nazad"><Lijevo /></button>
          <button type="button" className="ikona-dugme ikona-dugme--okvir" onClick={() => pomak(1)} aria-label="Naprijed"><Desno /></button>
        </div>
      </header>
      <div className="traka-kartica" ref={ref}>{children}</div>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  const { setTrazilica, nedavno } = useStanje()
  const [odjel, setOdjel] = useState('komponente')
  const ref = useIzranjanje([!!k, odjel])

  const marke = useMemo(() => (k ? k.brendovi.filter((b) => b.n !== 'Ostalo').slice(0, 18) : []), [k])
  const pregledano = useMemo(() => (k ? [...k.artikli].sort((x, y) => y.p - x.p || y.c - x.c).slice(0, 14) : []), [k])
  const izOdjela = useMemo(() => (k ? k.artikli.filter((a) => a.o === odjel).sort((x, y) => y.p - x.p || y.c - x.c).slice(0, 8) : []), [k, odjel])
  const vidjeno = useMemo(() => (k ? nedavno.map((id) => k.poId.get(id)).filter(Boolean).slice(0, 8) : []), [k, nedavno])
  const godina = new Date().getFullYear() - FIRMA.naPikuOd

  return (
    <div ref={ref} className="pocetna">
      <section className="hero">
        <div className="hero__tekst">
          <h1 aria-label="Tehnika za posao, igru, dom">
            <span className="h1-red"><span className="rijec" style={{ '--r': 0 }}>Tehnika</span> <span className="rijec" style={{ '--r': 1 }}>za</span></span>
            <Rotor />
          </h1>
          <p className="hero__uvod">Računari, komponente, gaming, mreža i video nadzor. Sve novo, sa garancijom, a dostava ide na cijelu BiH.</p>
          <button type="button" className="hero__trazi" onClick={() => setTrazilica(true)}>
            <Trazi /><span>Pretražite artikle po nazivu, brendu ili šifri</span><kbd>Ctrl K</kbd>
          </button>
          <div className="cipovi hero__cipovi" aria-label="Česte pretrage">
            {CIPOVI.map((c) => <Veza key={c} to={`/prodavnica?q=${encodeURIComponent(c)}`} className="cip">{c}</Veza>)}
          </div>
        </div>
        {k ? <Scena k={k} /> : <div className="scena scena--okvir" />}
      </section>

      {marke.length > 0 && (
        <div className="marke" aria-label="Brendovi u ponudi">
          <div className="marke__traka">
            {[0, 1].map((p) => (
              <ul key={p} aria-hidden={p === 1}>
                {marke.map((b) => <li key={b.n}><Veza to={`/prodavnica?brend=${encodeURIComponent(b.n)}`} tabIndex={p ? -1 : 0}>{b.n}</Veza></li>)}
              </ul>
            ))}
          </div>
        </div>
      )}

      <section className="odjeljak odjeljak--odjeli">
        <header className="odjeljak__glava" data-u>
          <h2>Šta Vam treba?</h2>
          <Veza to="/prodavnica" className="veza-strelica">Svi artikli <Strelica /></Veza>
        </header>
        <div className="odjeli">
          {k ? k.odjeli.map((o, n) => {
            return (
              <Veza key={o.s} to={`/prodavnica?odjel=${o.s}`} className={`odjel odjel--${o.s}`} data-u style={{ '--i': n }}>
                <span className="odjel__slike" aria-hidden="true">{o.slike.slice(0, 3).map((s, j) => <img key={j} src={s} alt="" loading="lazy" style={{ '--j': j }} />)}</span>
                <span className="odjel__tekst"><b>{o.n}</b><small>{o.o}</small></span>
                <span className="odjel__dno"><span>{artikala(o.br)}</span><span>od {km(o.od)}</span></span>
                <Strelica className="odjel__strelica" />
              </Veza>
            )
          }) : Array.from({ length: 10 }, (_, n) => <div key={n} className="odjel skel" />)}
        </div>
      </section>

      <Traka naslov="Izdvojeno iz ponude" veza={<Veza to="/prodavnica?sort=pregledi" className="veza-strelica">Cijela lista <Strelica /></Veza>}>
        {k ? pregledano.map((a, n) => <div className="traka-kartica__stavka" key={a.id}><Kartica a={a} k={k} i={n} /></div>) : Array.from({ length: 5 }, (_, n) => <div className="traka-kartica__stavka" key={n}><KarticaOkvir /></div>)}
      </Traka>

      <section className="tamno" aria-label="TechZone u brojkama">
        <div className="tamno__mreza">
          <p className="tamno__izjava" data-u>
            Na PIK-u smo već <Broj cilj={godina} />&nbsp;godina. U ponudi je <Broj cilj={FIRMA.ukupnoNaPiku} /> artikala, kupci su nam dali <Broj cilj={FIRMA.ocjene.pozitivne} /> pozitivnih ocjena i nijednu negativnu. Sada sav taj katalog dobija svoj shop.
          </p>
          <ul className="obecanja" data-u>
            <li><Stit /><span><b>Novo i sa garancijom</b>Svi artikli su fabrički zapakovani.</span></li>
            <li><Kamion /><span><b>Dostava {FIRMA.dostava}</b>Poštom, na cijelu BiH.</span></li>
            <li><Telefon /><span><b>Konfiguracije po mjeri</b>Sastavljamo računar prema Vašoj namjeni.</span></li>
          </ul>
        </div>
      </section>

      <section className="odjeljak">
        <header className="odjeljak__glava" data-u>
          <h2>Izdvojeno po odjelima</h2>
          <Veza to={`/prodavnica?odjel=${odjel}`} className="veza-strelica">Cijeli odjel <Strelica /></Veza>
        </header>
        <div className="tabovi" role="tablist" aria-label="Odjeli" data-u>
          {k?.odjeli.map((o) => (
            <button key={o.s} type="button" role="tab" aria-selected={o.s === odjel} className={`tab${o.s === odjel ? ' tab--aktivan' : ''}`} onClick={() => setOdjel(o.s)}>{o.n}</button>
          ))}
        </div>
        <div className="mreza-artikala" key={odjel}>
          {k ? izOdjela.map((a, n) => <Kartica key={a.id} a={a} k={k} i={n} />) : Array.from({ length: 8 }, (_, n) => <KarticaOkvir key={n} />)}
        </div>
      </section>

      {vidjeno.length > 0 && (
        <Traka naslov="Nastavite gdje ste stali">
          {vidjeno.map((a, n) => <div className="traka-kartica__stavka" key={a.id}><Kartica a={a} k={k} i={n} /></div>)}
        </Traka>
      )}

      <section className="poziv" data-u>
        <div>
          <h2>Javite se, odgovaramo svaki dan.</h2>
          <p>Cijene su okvirne, pa nam pošaljite upit za provjeru dostupnosti i tačne cijene.</p>
        </div>
        <div className="poziv__dugmad">
          <a className="dugme dugme--velika" href={`tel:${FIRMA.telefonLink}`}><Telefon /> {FIRMA.telefon}</a>
          <a className="dugme dugme--okvir dugme--velika" href={`viber://chat?number=${encodeURIComponent('+' + FIRMA.telefonLink.slice(1))}`}><Kvaka /> Pišite na Viber</a>
        </div>
      </section>
    </div>
  )
}
