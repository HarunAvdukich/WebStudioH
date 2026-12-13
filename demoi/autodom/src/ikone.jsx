const I = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
)
export const Lupa = (p) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></I>
export const Kolica = (p) => <I {...p}><path d="M2 3h3l2.4 12h11l2.1-8.5H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="17.500" cy="20" r="1.4" /></I>
export const Telefon = (p) => <I {...p}><path d="M5 3h4l2 5-2.5 1.500a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></I>
export const Strelica = (p) => <I {...p}><path d="M4 12h16m-6-6 6 6-6 6" /></I>
export const Zatvori = (p) => <I {...p}><path d="M6 6l12 12M18 6 6 18" /></I>
export const Kvacica = (p) => <I {...p}><path d="m4 12.500 5 5L20 6.500" /></I>
export const Pitanje = (p) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M9.500 9a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.100.9-1.100 1.800M12 17h.01" /></I>
export const Filter = (p) => <I {...p}><path d="M3 5h18M6 12h12M10 19h4" /></I>
export const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.2-1.100l-.3-.2-3 .8.8-2.9-.2-.3A8.200 8.200 0 1 1 12 20.2Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.9c-.2-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.600 4c1.700.7 2.300.8 3.2.7.5-.1 1.500-.6 1.700-1.200s.2-1.100.1-1.200l-.5-.3Z" />
  </svg>
)
// Znak sa PIK avatara: kosi A sa zasjekom
export const Znak = (p) => (
  <svg viewBox="52 62 240 242" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M62 300 190 70c3-5 6-6 12-6h46c8 0 12 4 13 12l27 212c1 8-3 12-10 12h-42c-6 0-10-3-11-9l-9-65-50 .2 49 42v28c0 4-3 6-8 6l-45-.2-27-24c-9 16-14 24-24 24H71c-10 0-13-6-9-2Zm104-88h50l-9-69Z" />
  </svg>
)
