import { useState } from 'react'
import './tabla.css'

// Ilustracija kontrolne table. Tekst je u src/stranice/ai.js (`tabla`).
export default function Tabla({ t }) {
  const [i, setI] = useState(0)
  return (
    <div className="tbl">
      <p className="tbl__vrh"><b>{t.ime}</b><span>{t.dan}</span></p>
      <ul className="tbl__redovi">
        {t.redovi.map((r) => (
          <li key={r.ime}><b>{r.ime}</b><span>{r.stanje}</span>{r.ceka && <em>{r.ceka}</em>}</li>
        ))}
      </ul>
      <p className="tbl__naslov">{t.pitajte}</p>
      <div className="tbl__pitanja">
        {t.razgovori.map((r, n) => (
          <button type="button" key={r.p} aria-pressed={n === i} onClick={() => setI(n)}>{r.p}</button>
        ))}
      </div>
      <p className="tbl__odgovor" aria-live="polite">{t.razgovori[i].o}</p>
      <p className="tbl__napomena">{t.napomena}</p>
    </div>
  )
}
