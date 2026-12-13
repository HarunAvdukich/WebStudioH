// Linijske ikone (24×24, hod 1.75). Ikone odjela crtane su ručno, geometrijski.
const P = ({ d, children, ...r }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>
    {d && <path d={d} />}
    {children}
  </svg>
)

export const Trazi = (p) => <P {...p}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></P>
export const Korpa = (p) => <P {...p}><path d="M3 4h2.2l2 11h10.6L20 8H6.2" /><circle cx="9" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></P>
export const Srce = (p) => <P {...p} d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.500 15.400 12 20 12 20Z" />
export const Strelica = (p) => <P {...p} d="M5 12h14m-5.500-5.500L19 12l-5.500 5.500" />
export const Lijevo = (p) => <P {...p} d="M15 5l-7 7 7 7" />
export const Desno = (p) => <P {...p} d="M9 5l7 7-7 7" />
export const Dolje = (p) => <P {...p} d="m6 9 6 6 6-6" />
export const Zatvori = (p) => <P {...p} d="M6 6l12 12M18 6 6 18" />
export const Plus = (p) => <P {...p} d="M12 5v14M5 12h14" />
export const Minus = (p) => <P {...p} d="M5 12h14" />
export const Kvaka = (p) => <P {...p} d="m5 12.500 4.500 4.500L19 7.500" />
export const Filter = (p) => <P {...p} d="M4 6h16M7 12h10M10 18h4" />
export const Kamion = (p) => <P {...p}><path d="M3 6.500h11V16H3zM14 9.500h4l3 3V16h-7" /><circle cx="7" cy="17.500" r="1.600" /><circle cx="17" cy="17.500" r="1.600" /></P>
export const Stit = (p) => <P {...p}><path d="M12 3 5 6v5.500c0 4.500 3 7.500 7 9.500 4-2 7-5 7-9.500V6Z" /><path d="m9 12 2.200 2.200L15.500 10" /></P>
export const Telefon = (p) => <P {...p} d="M6.500 3.500 9 3l1.800 4.300-2 1.400a10 10 0 0 0 5.500 5.500l1.400-2 4.300 1.800-.5 2.500a2.500 2.500 0 0 1-2.500 2.200A15.500 15.500 0 0 1 4.300 6 2.500 2.500 0 0 1 6.500 3.500Z" />
export const Ponovo = (p) => <P {...p} d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5" />
export const Vanjski = (p) => <P {...p} d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
export const Kod = (p) => <P {...p} d="m8 8-4 4 4 4M16 8l4 4-4 4M13.500 5l-3 14" />

// Odjeli
export const IKONE_ODJELA = {
  komponente: (p) => <P {...p}><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.500" y="9.500" width="5" height="5" rx=".8" /><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" /></P>,
  monitori: (p) => <P {...p}><rect x="3" y="4" width="18" height="12" rx="1.800" /><path d="M9 20h6M12 16v4" /></P>,
  periferija: (p) => <P {...p}><rect x="6.500" y="3" width="11" height="18" rx="5.500" /><path d="M12 3v7M6.500 10h11" /></P>,
  mreza: (p) => <P {...p}><path d="M4.500 9.500a11 11 0 0 1 15 0M7.500 12.500a7 7 0 0 1 9 0M10.300 15.400a3 3 0 0 1 3.400 0" /><circle cx="12" cy="18.500" r=".9" fill="currentColor" /></P>,
  gaming: (p) => <P {...p}><path d="M7 7h10a4.500 4.500 0 0 1 4.400 5.400l-.8 4a2.600 2.600 0 0 1-4.600.8L14.500 15h-5L8 17.200a2.600 2.600 0 0 1-4.600-.8l-.8-4A4.500 4.500 0 0 1 7 7Z" /><path d="M8 10v3M6.500 11.500h3M16 10.500h.01M18 12.500h.01" /></P>,
  mobilni: (p) => <P {...p}><rect x="7" y="2.500" width="10" height="19" rx="2.500" /><path d="M11 18.500h2" /></P>,
  sigurnost: (p) => <P {...p}><path d="M3 8.500 15 5l1.200 4L4.300 12.500Z" /><path d="M9.500 11 8 16.500M7 16.500h6M16 9.200l4 1.300M12 20h8" /></P>,
  audio: (p) => <P {...p}><rect x="6" y="3" width="12" height="18" rx="3" /><circle cx="12" cy="14.500" r="3" /><circle cx="12" cy="7" r="1" /></P>,
  dronovi: (p) => <P {...p}><rect x="9.500" y="9.500" width="5" height="5" rx="1.200" /><path d="m9.800 9.800-3.600-3.600M14.200 9.800l3.600-3.600M9.800 14.200l-3.600 3.600M14.200 14.200l3.600 3.600" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /></P>,
  dom: (p) => <P {...p}><path d="M4 11 12 4l8 7M6 9.500V20h12V9.500M10 20v-5h4v5" /></P>,
}

// Znak TechZone (nacrtan prema njihovom logu: T sa Z)
export const Znak = ({ velicina = 32 }) => (
  <svg viewBox="0 0 40 40" width={velicina} height={velicina} aria-hidden="true">
    <path d="M4 9h32v6.500h-13.500V33h-7V15.500H4Z" fill="currentColor" />
    <path d="M17 19.500h19l-9 5.500h9v6.500H15l9-5.500h-7Z" fill="#0fa3e6" />
  </svg>
)
