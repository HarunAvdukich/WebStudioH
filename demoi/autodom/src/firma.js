// Javni podaci sa AUTODOM-ove PIK trgovine (api.olx.ba/users/autodom), 7. 12. 2026.
export const FIRMA = {
  grad: 'Sarajevo, Novo Sarajevo',
  mobitel: '061 77 77 86',
  mobitelTel: '+38761777786',
  fiksni: '033 870 870',
  fiksniTel: '+38733870870',
  instagram: 'autodom.ba',
  radnoVrijeme: 'Pon do pet, 08 do 16 h',
  isporuka: '24 do 48 h',
  povrat: 5,
}
export const whatsapp = (tekst) => `https://wa.me/${FIRMA.mobitelTel.slice(1)}${tekst ? `?text=${encodeURIComponent(tekst)}` : ''}`
export const viber = () => `viber://chat?number=${encodeURIComponent(FIRMA.mobitelTel)}`
