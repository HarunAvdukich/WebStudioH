import { cijena, mjere, poKvadratu, slika, velika as vel, srcset } from './podaci'
import { linkNekretnine } from './put'

// Kartica nekretnine je obični link na njenu stranicu. Usmjerivač u App.jsx hvata klik.
// x.y je visina kadra za fotografije kojima rez po sredini kvari (KADAR u pripremi.py).
// velika: istaknuta kartica sa slikom od 1200 px; dok ne stigne, ispod je mala slika.
export function Kartica({ x, naslov, cls = '', zurno = false, velika = false }) {
  return (
    <a className={`kartica${velika ? ' istaknuta' : ''} ${cls}`} href={linkNekretnine(x)}>
      <span className="slika"><img key={x.id} src={velika ? vel(x) : slika(x)} srcSet={velika ? srcset(x) : undefined} sizes={velika ? '(min-width:1000px) 58vw, 100vw' : undefined} style={velika || x.y ? { backgroundImage: velika ? `url(${slika(x)})` : undefined, objectPosition: x.y ? `50% ${x.y}%` : undefined } : undefined} alt="" width="640" height="427" loading={zurno ? undefined : 'lazy'} /></span>
      <span className="opis">
        <b className="cij">{naslov || cijena(x)}</b>
        <span className="mj">{[mjere(x), poKvadratu(x)].filter(Boolean).join(', ')}{x.z ? <em>Sniženo</em> : null}</span>
        <span className="ime">{x.n}</span>
      </span>
    </a>
  )
}
