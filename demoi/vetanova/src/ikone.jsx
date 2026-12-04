// Ikone (linijske, 24×24) i znak ambulante prema natpisu na izlogu:
// krug sa natpisom, V i Eskulapov štap u sredini.

import { useId } from 'react'

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

const PUTANJE = {
  stetoskop: <><path d="M6 3v6a4 4 0 0 0 8 0V3" /><path d="M10 13v2a5 5 0 0 0 10 0v-2" /><circle cx="20" cy="10.5" r="2.2" /></>,
  spric: <><path d="m17 3 4 4" /><path d="m19 5-9.5 9.5" /><path d="m14 4 6 6" /><path d="M16 8 7.5 16.5l-3-3L13 5" /><path d="m7.5 16.5-4 4" /><path d="m9 10 2 2M11 8l2 2" /></>,
  zastita: <><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  epruveta: <><path d="M9 3h6" /><path d="M10 3v12a2 2 0 0 0 4 0V3" /><path d="M10 10h4" /><path d="M5 21h14" /></>,
  kost: <><path d="M7.5 9.5 14.5 16.5" /><path d="M5.5 11.5a2.5 2.5 0 1 1-1-4.5 2.5 2.5 0 1 1 4.5-1L16.5 15a2.5 2.5 0 1 1 1 4.5 2.5 2.5 0 1 1-4.5 1z" /></>,
  kap: <><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" /></>,
  telefon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  kalendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  zvono: <><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>,
  sapa: <><circle cx="7" cy="9" r="1.8" /><circle cx="11" cy="5.8" r="1.8" /><circle cx="15.5" cy="6.3" r="1.8" /><circle cx="18.5" cy="10.3" r="1.8" /><path d="M12.5 11.5c-3 0-5.5 3.6-5.5 6 0 1.6 1.4 2.5 3 2.2l1.4-.3a5 5 0 0 1 2.2 0l1.4.3c1.6.3 3-.6 3-2.2 0-2.4-2.5-6-5.5-6z" /></>,
  lokacija: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  sat: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  torba: <><path d="M5 8h14l-1 12.5H6z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>,
  strelica: <path d="M5 12h14M13 6l6 6-6 6" />,
  nazad: <path d="M19 12H5M11 6l-6 6 6 6" />,
  kvacica: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  meni: <path d="M4 7h16M4 12h16M4 17h16" />,
  zvijezda: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />,
  poruka: <path d="M4 5.5h16v11H9l-5 4z" />,
  ambulanta: <><path d="M4 20V9l8-5 8 5v11z" /><path d="M10 20v-5h4v5" /><path d="M12 8v4M10 10h4" /></>,
  macka: <><path d="M5 20v-9l-1-6 4.5 3h7L20 5l-1 6v9" /><path d="M9 14h.01M15 14h.01" /><path d="M11 17h2" /></>,
  pas: <><path d="M6 8 4 4l5 2h6l5-2-2 4" /><path d="M6 8c-1 2-1 5 0 7 1.5 3 4 5 6 5s4.5-2 6-5c1-2 1-5 0-7" /><path d="M10 13h.01M14 13h.01M11 16.5h2" /></>,
}

export function Ikona({ ime, velicina = 22, className, title }) {
  return (
    <svg viewBox="0 0 24 24" width={velicina} height={velicina} className={className} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} {...P}>
      {title && <title>{title}</title>}
      {PUTANJE[ime]}
    </svg>
  )
}

// Znak u krugu, kao na izlogu. Tekst ide po luku.
export function Znak({ velicina = 44, natpis = true, className }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 120 120" width={velicina} height={velicina} className={className} aria-hidden="true">
      <defs>
        <path id={`g${id}`} d="M 18 60 A 42 42 0 0 1 102 60" />
        <path id={`d${id}`} d="M 22 66 A 38 38 0 0 0 98 66" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="#fff" />
      <circle cx="60" cy="60" r="57" fill="none" stroke="#262463" strokeWidth="3" />
      {natpis && (
        <>
          <text fill="#262463" fontFamily="Figtree, sans-serif" fontWeight="800" fontSize="11.5" letterSpacing="1.3">
            <textPath href={`#g${id}`} startOffset="50%" textAnchor="middle">VETERINARSKA AMBULANTA</textPath>
          </text>
          <text fill="#2B7BC4" fontFamily="Figtree, sans-serif" fontWeight="800" fontSize="12" letterSpacing="2.4">
            <textPath href={`#d${id}`} startOffset="50%" textAnchor="middle">· VETANOVA ·</textPath>
          </text>
        </>
      )}
      <g transform={natpis ? 'translate(60 60) scale(.62)' : 'translate(60 60) scale(1)'}>
        <path d="M-24 -30 L0 30 L24 -30" fill="none" stroke="#262463" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 -40 V34" stroke="#2B7BC4" strokeWidth="5" strokeLinecap="round" />
        <path d="M-8 -26 C 10 -20, 10 -10, 0 -6 C -10 -2, -10 8, 0 12 C 8 15, 8 22, 0 26" fill="none" stroke="#2B7BC4" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="-8" cy="-27" r="4" fill="#2B7BC4" />
      </g>
    </svg>
  )
}
