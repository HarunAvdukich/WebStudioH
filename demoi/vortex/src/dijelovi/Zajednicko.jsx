// Mali dijelovi koje koriste sve stranice: ikone, uzorci štofa, cijena, kartica proizvoda.
import { Link, useViewTransitionState } from 'react-router-dom'
import { STOFOVI, KM, cijena, zadanaMjera } from '../podaci.js'
import { useStanje, tinta } from '../stanje.jsx'
import { slika } from '../slike.js'

const PUTEVI = {
  strelica: 'M4 12h15M13 5l7 7-7 7',
  kvacica: 'M4 12.5l5 5L20 6.5',
  korpa: 'M3 4h2.5l2 11h11l2-8H6.3M9.5 20.5a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2M17 20.5a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2',
  telefon: 'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 6a2 2 0 0 1 2-2z',
  meni: 'M4 7h16M4 12h16M4 17h16',
  zatvori: 'M6 6l12 12M18 6L6 18',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  kopiraj: 'M9 9h11v11H9zM5 15H4V4h11v1',
  podijeli: 'M12 16V4M7 9l5-5 5 5M5 14v6h14v-6',
}
export const Ikona = ({ ime, v = 20 }) => (
  <svg viewBox="0 0 24 24" width={v} height={v} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PUTEVI[ime]} />
  </svg>
)

// Uzorci štofa kao radio dugmad. Ime stoji uz boju, da izbor ne zavisi od boje.
export function Uzorci({ vrijednost, onIzbor, klasa = '', naziv = 'Štof', ime = 'stof' }) {
  const { stof, setStof } = useStanje()
  const v = vrijednost ?? stof.id
  return (
    <fieldset className={`uzorci ${klasa}`}>
      <legend className="sr">{naziv}</legend>
      {STOFOVI.map((s) => (
        <label key={s.id} style={{ '--u': s.hex, '--ut': tinta(s.hex) }}>
          <input type="radio" name={ime} value={s.id} checked={v === s.id} onChange={() => (onIzbor ? onIzbor(s.id) : setStof(s.id))} />
          <span>{s.ime}</span>
        </label>
      ))}
    </fieldset>
  )
}

export function Cijena({ p, izbor, velika }) {
  const c = cijena(p, izbor)
  return (
    <p className={`cijena${velika ? ' velika' : ''}`}>
      <b>{KM(c.iznos)}</b> {c.stara && <s><span className="sr">umjesto </span>{KM(c.stara)}</s>} {c.napomena && <span>{c.napomena}</span>}
      {c.probna && <small>probna cijena</small>}
    </p>
  )
}

export function Kartica({ p, velika }) {
  const put = `/proizvod/${p.slug}`
  const prelaz = useViewTransitionState(put)
  const { stof, dodaj } = useStanje()
  // Bez izbora mjere ili boje ide pravo u korpu; ostalo se bira na stranici proizvoda.
  const odmah = p.vrsta === 'fotelja' || p.vrsta === 'tabure'
  return (
    <article className={`kartica${velika ? ' velika' : ''}`}>
      <Link to={put} viewTransition>
        <span className="okvir">
          <img src={slika(p.slike[0])} alt={`${p.ime}: ${p.crta}`} loading="lazy" style={prelaz ? { viewTransitionName: `foto-${p.slug}` } : undefined} />
          {p.novo && <em>Novi model</em>}
        </span>
        <h3>{p.ime}</h3>
      </Link>
      <p>{p.crta}</p>
      <Cijena p={p} />
      {(p.vrsta === 'krevet' || p.vrsta === 'madrac') && <span className="za-mjeru">za {zadanaMjera(p)}</span>}
      {odmah ? (
        <button type="button" className="dugme kupi" onClick={() => dodaj({ slug: p.slug, ime: p.ime, img: p.slike[0], stof: p.vrsta === 'fotelja' ? stof.ime : undefined, jed: cijena(p).iznos, probna: true })}>
          <Ikona ime="korpa" v={18} />U korpu
        </button>
      ) : <Link className="dugme kupi" to={put} viewTransition><Ikona ime="korpa" v={18} />Naručite</Link>}
    </article>
  )
}
