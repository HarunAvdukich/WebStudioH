// Javni podaci sa MOTOSHOP_MS trgovine na PIK.ba (api.olx.ba, 15. 12. 2026).
export const FIRMA = {
  ime: 'MOTO SHOP MS',
  grad: 'Banja Luka',
  mobitel: '066 393 289',
  mobitelTel: '+38766393289',
  radnoVrijeme: 'Pon do sub, 09 do 17 h',
  postarina: 12,
}
export const whatsapp = (tekst) => `https://wa.me/${FIRMA.mobitelTel.slice(1)}${tekst ? `?text=${encodeURIComponent(tekst)}` : ''}`
export const viber = () => `viber://chat?number=${encodeURIComponent(FIRMA.mobitelTel)}`
