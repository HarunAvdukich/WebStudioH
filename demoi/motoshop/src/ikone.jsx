const I = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
)
export const Lupa = (p) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.800-3.800" /></I>
export const Kolica = (p) => <I {...p}><path d="M2 3h3l2.400 12h11l2.100-8.500H6" /><circle cx="9" cy="20" r="1.400" /><circle cx="17.500" cy="20" r="1.400" /></I>
export const Telefon = (p) => <I {...p}><path d="M5 3h4l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></I>
export const Strelica = (p) => <I {...p}><path d="M4 12h16m-6-6 6 6-6 6" /></I>
export const Nazad = (p) => <I {...p}><path d="M20 12H4m6-6-6 6 6 6" /></I>
export const Zatvori = (p) => <I {...p}><path d="M6 6l12 12M18 6 6 18" /></I>
export const Kvacica = (p) => <I {...p}><path d="m4 12.500 5 5L20 6.500" /></I>
export const Filter = (p) => <I {...p}><path d="M3 6h18M6 12h12M10 18h4" /></I>
export const Plus = (p) => <I {...p}><path d="M12 5v14M5 12h14" /></I>
export const Minus = (p) => <I {...p}><path d="M5 12h14" /></I>
export const Ponovi = (p) => <I {...p}><path d="M20 8a8 8 0 0 0-14.500-2M4 4v4h4M4 16a8 8 0 0 0 14.500 2M20 20v-4h-4" /></I>
export const Mail = (p) => <I {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></I>
export const Kamera = (p) => <I {...p}><path d="M3 8h13a2 2 0 0 1 2 2v1l4-2v7l-4-2v1a2 2 0 0 1-2 2H3Z" /></I>
export const Pin = (p) => <I {...p}><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></I>
export const Sat = (p) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></I>
export const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.100l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.600 4c1.700.7 2.300.8 3.200.7.5-.1 1.500-.6 1.700-1.200s.2-1.100.1-1.200l-.5-.3Z" />
  </svg>
)
export const Kamion = (p) => <I {...p}><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" /><circle cx="6.500" cy="17.500" r="1.800" /><circle cx="16.500" cy="17.500" r="1.800" /></I>
export const Novcanik = (p) => <I {...p}><path d="M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1V9H5a2 2 0 0 1-2-2Z" /><circle cx="16" cy="14.500" r="1.200" /></I>
export const Kljuc = (p) => <I {...p}><path d="M14.500 6.500a4 4 0 1 0 3 3L21 6l-2-2-3.500 3.500ZM14 10l-9 9-2-2 9-9" /></I>
export const Skuter = (p) => <I {...p}><circle cx="5.500" cy="17" r="3" /><circle cx="18.500" cy="17" r="3" /><path d="M5.500 17h4.500l2-6h3l3.500 6M14 11l-1-5h3M8 11h4" /></I>
export const Upozorenje = (p) => <I {...p}><path d="M12 4 2.500 20h19L12 4ZM12 10v4.500M12 17.200v.1" /></I>
