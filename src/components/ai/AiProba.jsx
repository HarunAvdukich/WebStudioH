import { useEffect, useRef, useState } from 'react'
import { prati } from '../../lib/statistika.js'
import './ai-proba.css'

// Proba razgovora sa asistentom (/ai-asistent i početna). Ilustracija: odgovori su napisani u
// src/stranice/ai.js i ništa se ne šalje. Prvi odgovor je u HTML-u i bez JavaScripta.
export default function AiProba({ t }) {
  const [i, setI] = useState(0)
  const [pise, setPise] = useState(false)
  const tajmer = useRef(0)
  useEffect(() => () => clearTimeout(tajmer.current), [])

  const izaberi = (n) => {
    clearTimeout(tajmer.current)
    setI(n)
    setPise(true)
    tajmer.current = setTimeout(() => setPise(false), 650)
    prati('AI proba', { pitanje: t.razgovori[n].p })
  }
  const r = t.razgovori[i]

  return (
    <div className="aip">
      <p className="aip__ime">{t.ime}</p>
      <div className="aip__razgovor" aria-live="polite">
        <p className="aip__pitanje"><span className="aip__ko">{t.kupac}: </span>{r.p}</p>
        {pise ? (
          <p className="aip__odgovor aip__pise" aria-hidden="true"><i /><i /><i /></p>
        ) : (
          <p className="aip__odgovor">{r.o}</p>
        )}
      </div>
      <div className="aip__izbor" role="group" aria-label={t.naslov}>
        {t.razgovori.map((x, n) => (
          <button type="button" key={x.p} aria-pressed={n === i} onClick={() => izaberi(n)}>{x.p}</button>
        ))}
      </div>
      <p className="aip__napomena">{t.napomena}</p>
    </div>
  )
}
