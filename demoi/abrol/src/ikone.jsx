const P = {
  trazi: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></>,
  korpa: <><path d="M3 4h2.2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.1" /><circle cx="9.5" cy="20" r="1.3" /><circle cx="17.5" cy="20" r="1.3" /></>,
  meni: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  strelica: <path d="M5 12h14m-5-5 5 5-5 5" />,
  nazad: <path d="M19 12H5m5-5-5 5 5 5" />,
  dolje: <path d="m6 9 6 6 6-6" />,
  desno: <path d="m9 6 6 6-6 6" />,
  kamion: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17.5" cy="18" r="1.8" /></>,
  novac: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.6" /><path d="M6.5 9.5v5M17.5 9.5v5" /></>,
  poruka: <path d="M4 5h16v11H9l-5 4z" />,
  stit: <><path d="M12 3 5 6v5c0 4.4 3 8 7 10 4-2 7-5.6 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  kvacica: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  baterija: <><rect x="3" y="7.5" width="16" height="9" rx="2" /><path d="M21 10.5v3" /></>,
  zvijezda: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />,
  lokacija: <><path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" /><circle cx="12" cy="10.5" r="2.3" /></>,
  sat: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  printer: <><path d="M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" /><path d="M7 14h10v6H7z" /></>,
  auto: <><path d="M5 16.5V12l1.9-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.8 1.4L19 12v4.5" /><path d="M3.5 12h17v4.5h-17z" /><circle cx="7.5" cy="16.5" r="1.8" /><circle cx="16.5" cy="16.5" r="1.8" /></>,
  kljuc: <path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L4 17v3h3l5.5-5.5a4 4 0 0 0 5.2-5.2l-2.4 2.4-2.6-.6-.6-2.6z" />,
  sasija: <><rect x="3" y="7" width="18" height="10" rx="2" /><path d="M7 11h2M7 13.5h6M12 11h5" /></>,
  kalendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  kartica: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  upitnik: <><circle cx="12" cy="12" r="8.5" /><path d="M9.8 9.6a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 1.9-2.2 3.4M12 17h.01" /></>,
  firma: <><path d="M4 20V6l8-3 8 3v14" /><path d="M9 20v-5h6v5M8 9h1M15 9h1M8 12h1M15 12h1" /></>,
}

export default function Ikona({ ime, vel = 20, ...r }) {
  return (
    <svg width={vel} height={vel} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>
      {P[ime]}
    </svg>
  )
}
