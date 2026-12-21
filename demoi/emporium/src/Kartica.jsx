import { cijena, mjere, poKvadratu, slika } from './podaci'
import { linkNekretnine } from './put'

// Kartica nekretnine je obični link na njenu stranicu. Usmjerivač u App.jsx hvata klik.
export function Kartica({ x, naslov, cls = '', zurno = false }) {
  return (
    <a className={`kartica ${cls}`} href={linkNekretnine(x)}>
      <span className="slika"><img src={slika(x)} alt="" width="640" height="427" loading={zurno ? undefined : 'lazy'} decoding="async" /></span>
      <span className="opis">
        <b className="cij">{naslov || cijena(x)}</b>
        <span className="mj">{[mjere(x), poKvadratu(x)].filter(Boolean).join(', ')}{x.z ? <em>Sniženo</em> : null}</span>
        <span className="ime">{x.n}</span>
      </span>
    </a>
  )
}
