const P = {
  trazi: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></>,
  torba: <><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>,
  meni: <path d="M4 8h16M4 16h16" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  strelica: <path d="M5 12h14m-5-5 5 5-5 5" />,
  nazad: <path d="M19 12H5m5-5-5 5 5 5" />,
  dolje: <path d="m6 9 6 6 6-6" />,
  desno: <path d="m9 6 6 6-6 6" />,
  lijevo: <path d="m15 6-6 6 6 6" />,
  kamion: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17.5" cy="18" r="1.8" /></>,
  kutija: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  oko: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  sat: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  kamera: <><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  tag: <><path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z" /><circle cx="8" cy="8.5" r="1.4" /></>,
  poruka: <path d="M4 5h16v11H9l-5 4z" />,
  kvacica: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  filter: <path d="M4 7h16M7 12h10M10 17h4" />,
  lenjir: <><path d="M3 16.5 16.5 3 21 7.5 7.5 21z" /><path d="m7 12.5 1.8 1.8M10 9.5l1.8 1.8M13 6.5l1.8 1.8" /></>,
  lokacija: <><path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" /><circle cx="12" cy="10.5" r="2.3" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" /></>,
  srce: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
}

export default function Ikona({ ime, vel = 20, ...r }) {
  return (
    <svg width={vel} height={vel} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>
      {P[ime]}
    </svg>
  )
}
