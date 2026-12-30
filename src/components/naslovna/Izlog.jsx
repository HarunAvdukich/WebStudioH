import { useRef, useState } from 'react'
import SkicaUzivo from './SkicaUzivo.jsx'
import AiProba from '../ai/AiProba.jsx'
import { prati } from '../../lib/statistika.js'

// Desna strana prvog ekrana: skica stranice, proba asistenta i primjeri automatizacija.
// Sva tri dijela su u HTML-u, a kartice samo biraju koji se vidi.
export default function Izlog({ t, jezik }) {
  const [i, setI] = useState(0)
  const dugmad = useRef([])
  const izaberi = (n) => {
    setI(n)
    prati('Pocetna kartica', { kartica: t.kartice[n] })
  }
  const tipka = (e) => {
    const pomak = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!pomak) return
    e.preventDefault()
    const n = (i + pomak + t.kartice.length) % t.kartice.length
    izaberi(n)
    dugmad.current[n].focus()
  }
  const paneli = [
    <SkicaUzivo jezik={jezik} key="skica" />,
    <AiProba t={t.proba} key="proba" />,
    <div className="izlog-auto" key="auto">
      <ul>
        {t.primjeri.map((p) => (
          <li key={p.naslov}>
            <b>{p.naslov}</b>
            <span>{p.cijena}</span>
            <small>{p.radi ? t.radiOznaka : t.dogovorOznaka}</small>
          </li>
        ))}
      </ul>
      <a className="dugme zlatno" href={t.link}>{t.sve}</a>
    </div>,
  ]

  return (
    <div className="izlog">
      <div className="izlog-kartice" role="tablist" aria-label={t.oznaka} onKeyDown={tipka}>
        {t.kartice.map((k, n) => (
          <button type="button" role="tab" key={k} id={'izlog-k' + n} aria-controls={'izlog-p' + n}
            aria-selected={n === i} tabIndex={n === i ? 0 : -1} ref={(el) => { dugmad.current[n] = el }} onClick={() => izaberi(n)}>
            {k}
          </button>
        ))}
      </div>
      {paneli.map((p, n) => (
        <div role="tabpanel" key={n} id={'izlog-p' + n} aria-labelledby={'izlog-k' + n} hidden={n !== i}>{p}</div>
      ))}
    </div>
  )
}
