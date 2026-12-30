import { useKoraci } from './koraci.js'
import './tok.css'

// Koraci do objave: oznaka ide s koraka na korak i pokazuje kad se šta plaća. Klik bira korak.
export default function Placanje({ t }) {
  const { ref, k, setK, ide } = useKoraci(t.lista.length, 3600)
  return (
    <ol className="koraci zivi" ref={ref}>
      {t.lista.map((x, n) => (
        <li className={[x.puno && 'puno', n === k && 'sad'].filter(Boolean).join(' ') || undefined} key={x.ime}>
          <p className="iznos"><span>{t.placate}</span> <b>{x.iznos}</b></p>
          <h3><button type="button" aria-current={n === k ? 'step' : undefined} onClick={() => setK(n)}>{x.ime}</button></h3>
          <p>{x.opis}</p>
          <i className="nit" aria-hidden="true">{n === k && <i key={k} className={ide ? 'ide' : undefined} style={{ '--od': 0, '--do': 1, '--t': '3600ms' }} />}</i>
        </li>
      ))}
    </ol>
  )
}
