// Pločica kao registarska tablica: izabrano vozilo, ili šifra artikla.
export default function Tablica({ tekst, mala, tiha, ...p }) {
  return <span className={`tablica${mala ? ' mala' : ''}${tiha ? ' tiha' : ''}`} {...p}><i aria-hidden="true" /><b>{tekst}</b></span>
}
