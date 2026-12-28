import { useEffect, useRef, useState } from 'react'
import { useCitanje } from '../stranica/Citanje.jsx'
import { popuni } from '../../lib/whatsapp.js'

// Sadržaj članka. Na računaru stoji desno uz tekst i prati čitanje; na telefonu je zatvoren
// na vrhu članka, a poslije prvog naslova ga otvara mala traka sa imenom dijela.
// Linkovi su obična sidra na h2 (id dodaje posts.js), pa rade i bez skripte.
export default function Sadrzaj({ clanak, naslovi, minuta, t }) {
  const { p, aktivni } = useCitanje(clanak, naslovi)
  const [otvoren, setOtvoren] = useState('')
  const traka = useRef(null)
  const cita = aktivni >= 0 && p < 0.995

  useEffect(() => {
    if (otvoren !== 'traka') return undefined
    const izvan = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !traka.current?.contains(e.target))) setOtvoren('')
    }
    document.addEventListener('pointerdown', izvan)
    document.addEventListener('keydown', izvan)
    return () => {
      document.removeEventListener('pointerdown', izvan)
      document.removeEventListener('keydown', izvan)
    }
  }, [otvoren])

  const spisak = (
    <ol>
      {naslovi.map((n, i) => (
        <li key={n.id}>
          <a href={`#${n.id}`} aria-current={i === aktivni ? 'location' : undefined} onClick={() => setOtvoren('')}>{n.tekst}</a>
        </li>
      ))}
    </ol>
  )
  const prekidac = (ko) => setOtvoren((s) => (s === ko ? '' : ko))

  return (
    <>
      <div className="st-citanje" aria-hidden="true">
        <span style={{ transform: `scaleX(${p})` }} />
      </div>
      <nav className={`cl-sadrzaj${otvoren === 'vrh' ? ' je-otvoren' : ''}`} aria-label={t.sadrzaj}>
        <button type="button" className="cl-sadrzaj__d" aria-expanded={otvoren === 'vrh'} onClick={() => prekidac('vrh')}>
          <span>{t.sadrzaj}</span>
          <small>{popuni(t.dijelova, { n: naslovi.length })}</small>
          <i className="cp__plus" aria-hidden="true" />
        </button>
        <p className="cl-sadrzaj__n">
          {t.sadrzaj}
          <span>{cita ? popuni(t.citanje, { n: Math.max(1, Math.ceil(minuta * (1 - p))) }) : popuni(t.citanja, { n: `${minuta} min` })}</span>
        </p>
        {spisak}
      </nav>
      <div ref={traka} className={`cl-traka${cita ? ' je-vidljiva' : ''}`} inert={cita ? undefined : ''}>
        <button type="button" aria-expanded={otvoren === 'traka'} onClick={() => prekidac('traka')}>
          <span className="sr-only">{t.sadrzaj}: </span>
          <b>{naslovi[Math.max(0, aktivni)]?.tekst}</b>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {otvoren === 'traka' && spisak}
      </div>
    </>
  )
}
