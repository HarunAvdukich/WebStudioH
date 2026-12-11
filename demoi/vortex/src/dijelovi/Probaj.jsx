// Dijelovi koje kupac pipka: otvaranje kutije, razvlačenje fotelje, boje, madraci u mjeri.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MADRACI, NADMADRAC, KM, DIMENZIJE, cijena } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import { slika } from '../slike.js'
import { Ikona } from './Zajednicko.jsx'

// Više fotografija istog predmeta; klizač ih pretapa jednu u drugu.
export function Klizac({ slike, opisi, naziv, klasa = '' }) {
  const [v, setV] = useState(0)
  const n = Math.round(v)
  return (
    <figure className={`klizac ${klasa}`}>
      <div className="kadrovi" onClick={() => setV((x) => (Math.round(x) + 1) % slike.length)}>
        {slike.map((s, i) => (
          <img key={s} src={slika(s)} alt={i === n ? opisi[i] : ''} aria-hidden={i !== n} loading="lazy"
            style={{ opacity: i === 0 ? 1 : Math.max(0, Math.min(1, v - (i - 1))) }} />
        ))}
      </div>
      <figcaption>
        <label>
          <span>{naziv}</span>
          <input type="range" min="0" max={slike.length - 1} step="0.01" value={v} aria-valuetext={opisi[n]}
            onChange={(e) => setV(Number(e.target.value))}
            onPointerUp={() => setV((x) => Math.round(x))}
            onKeyDown={(e) => {
              const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
              if (s) { e.preventDefault(); setV((x) => Math.max(0, Math.min(slike.length - 1, Math.round(x) + s))) }
            }} />
        </label>
        <ol>
          {opisi.map((o, i) => (
            <li key={o}><button type="button" aria-pressed={i === n} onClick={() => setV(i)}>{o}</button></li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}

export function Boje({ p, prefiks }) {
  const [b, setB] = useState(p.boje[0][0])
  const { dodaj } = useStanje()
  const ime = p.boje.find(([id]) => id === b)[1]
  const { iznos } = cijena(p)
  return (
    <div className="boje">
      <Link to={`/proizvod/${p.slug}`} viewTransition className="boje-foto">
        <img src={slika(`${prefiks}-${b}`)} alt={`${p.ime}, boja ${ime.toLowerCase()}`} loading="lazy" />
      </Link>
      <h3>{p.ime}</h3>
      <div className="tackice" role="group" aria-label={`Boja: ${p.ime}`}>
        {p.boje.map(([id, n]) => (
          <button key={id} type="button" aria-pressed={b === id} onClick={() => setB(id)}>
            <i data-b={id} />{n}
          </button>
        ))}
      </div>
      <p className="cijena"><b>{KM(iznos)}</b> <small>probna cijena</small></p>
      <button type="button" className="dugme" onClick={() => dodaj({ slug: p.slug, ime: p.ime, boja: ime, img: `${prefiks}-${b}`, jed: iznos, probna: true })}>
        <Ikona ime="korpa" />U korpu
      </button>
    </div>
  )
}

// Pet madraca nacrtanih u istoj mjeri: 1 cm je svugdje isto visok.
export function UMjeri() {
  const [iz, setIz] = useState('majestic')
  const m = MADRACI.find((x) => x.slug === iz)
  return (
    <div className="umjeri">
      <div className="stupci" role="group" aria-label="Izaberite madrac">
        {MADRACI.map((x) => (
          <button key={x.slug} type="button" aria-pressed={x.slug === iz} onClick={() => setIz(x.slug)} className="stupac">
            <span className="cm">{x.visina} cm</span>
            <span className="slojevi" style={{ '--v': x.visina }}>
              {x.slojevi.map(([vrsta, naziv, cm], i) => (
                <span key={i} className={`sloj ${vrsta}`} style={{ flexGrow: cm }} title={`${naziv}, ${cm} cm`} />
              ))}
            </span>
            <b>{x.ime}</b>
          </button>
        ))}
      </div>
      <div className="umjeri-opis" aria-live="polite">
        <img src={slika(`${m.slug}-presjek`)} alt={`Presjek madraca ${m.ime}`} loading="lazy" />
        <h3>{m.ime}</h3>
        <p>{m.crta} {m.tvrdoca}.</p>
        <ul className="legenda">
          {m.slojevi.map(([vrsta, naziv, cm], i) => (
            <li key={i}><i className={`sloj ${vrsta}`} /><span>{naziv}</span><b>{cm} cm</b></li>
          ))}
        </ul>
        <Link className="dugme" to={`/proizvod/${m.slug}`} viewTransition>Pogledajte {m.ime} <Ikona ime="strelica" /></Link>
      </div>
    </div>
  )
}

export function Nadmadraci() {
  const [d, setD] = useState('160×200')
  const { dodaj } = useStanje()
  return (
    <div className="nadmadrac">
      <img src={slika('nadmadrac')} alt="Urolani Vortex nadmadraci" loading="lazy" />
      <div>
        <h3>{NADMADRAC.ime}</h3>
        <p>{NADMADRAC.crta}</p>
        <div className="mjere" role="group" aria-label="Mjera nadmadraca">
          {DIMENZIJE.map((x) => (
            <button key={x} type="button" aria-pressed={x === d} onClick={() => setD(x)}>{x}<span>{KM(NADMADRAC.cijene[x])}</span></button>
          ))}
        </div>
        <button type="button" className="dugme" onClick={() => dodaj({ slug: NADMADRAC.slug, ime: NADMADRAC.ime, mjera: d, jed: NADMADRAC.cijene[d], img: 'nadmadrac' })}>
          <Ikona ime="korpa" />U korpu: {d} za {KM(NADMADRAC.cijene[d])}
        </button>
      </div>
    </div>
  )
}
