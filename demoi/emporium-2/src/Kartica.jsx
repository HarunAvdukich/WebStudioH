import { cijena, kratko, mjere, poKvadratu, slika, velika as vel, srcset } from './podaci'
import { useSacuvane, sacuvaj } from '../../emporium/src/sacuvane'
import { linkNekretnine } from './put'
import { SrceZnak } from './Brojke'

// Srce: sačuva oglas za kasnije. Na kartici je samo znak, na stranici nekretnine piše i riječ.
export function Srce({ x, rijec }) {
  const da = useSacuvane().includes(x.id)
  return <button className={rijec ? 'srce rijec' : 'srce'} type="button" aria-pressed={da} aria-label={rijec ? undefined : `Sačuvajte: ${kratko(x)}`} onClick={() => sacuvaj(x.id)}><SrceZnak />{rijec && (da ? 'Sačuvano' : 'Sačuvajte')}</button>
}

// Kartica nekretnine je obični link na njenu stranicu, a srce stoji na fotografiji. Usmjerivač u App.jsx hvata klik.
// x.y je visina kadra za fotografije kojima rez po sredini kvari (KADAR u pripremi.py).
// velika: istaknuta kartica sa slikom od 1200 px; dok ne stigne, ispod je mala slika.
export function Kartica({ x, naslov, zurno = false, velika = false }) {
  return (
    <article className={`kartica${velika ? ' istaknuta' : ''}`}>
      <a href={linkNekretnine(x)}>
        <span className="slika"><img key={x.id} src={velika ? vel(x) : slika(x)} srcSet={velika ? srcset(x) : undefined} sizes={velika ? '(min-width:1000px) 58vw, 100vw' : undefined} style={velika || x.y ? { backgroundImage: velika ? `url(${slika(x)})` : undefined, objectPosition: x.y ? `50% ${x.y}%` : undefined } : undefined} alt="" width="640" height="427" loading={zurno ? undefined : 'lazy'} />{x.ek && <em className="ek">Ekskluzivno</em>}</span>
        <span className="opis">
          <b className="cij">{naslov || cijena(x)}</b>
          <span className="mj">{[mjere(x), poKvadratu(x)].filter(Boolean).join(', ')}{x.z ? <em>Sniženo</em> : null}</span>
          <span className="ime">{x.n}</span>
        </span>
      </a>
      <Srce x={x} />
    </article>
  )
}
