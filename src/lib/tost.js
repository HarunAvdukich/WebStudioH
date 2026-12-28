// Kratka potvrda na dnu ekrana ("Broj je kopiran"). Crta je Tost.jsx, jedna za cijelu stranicu:
// potvrda u samom zaglavlju bi se pomjerala sa njim kad se skloni.
const DOGADJAJ = 'hunar:tost'

export const pokaziTost = (tekst, trajanje = 2200) =>
  window.dispatchEvent(new CustomEvent(DOGADJAJ, { detail: { tekst, trajanje } }))

export function slusajTost(prikazi) {
  const f = (e) => prikazi(e.detail)
  window.addEventListener(DOGADJAJ, f)
  return () => window.removeEventListener(DOGADJAJ, f)
}
