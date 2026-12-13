// Javni podaci sa YOSHAN-ove PIK trgovine (api.olx.ba, 13. 12. 2026).
export const FIRMA = {
  ime: 'YOSHAN',
  grad: 'Cazin',
  adresa: 'Mala Lisa bb',
  mobitel: '061 540 300',
  mobitelTel: '+38761540300',
  mobitel2: '062 299 992',
  mobitel2Tel: '+38762299992',
  email: 'info.yoshan@gmail.com',
  radnoVrijeme: 'Pon do sub, 08 do 20 h',
}
export const whatsapp = (tekst) => `https://wa.me/${FIRMA.mobitelTel.slice(1)}${tekst ? `?text=${encodeURIComponent(tekst)}` : ''}`
export const mail = (naslov, tekst) => `mailto:${FIRMA.email}?subject=${encodeURIComponent(naslov)}&body=${encodeURIComponent(tekst)}`
