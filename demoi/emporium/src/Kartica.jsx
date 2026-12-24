import { cijena, broj, slika, OSNOVA } from './podaci'
import { AGENTICE } from './firma'
import { linkNekretnine } from './put'
import { Znak } from './Brojke'
import { ulaz } from './ulaz'

// Kartica nekretnine je obični link na njenu stranicu. Usmjerivač u App.jsx hvata klik.
// x.y je visina kadra za fotografije kojima rez po sredini kvari (KADAR u pripremi.py).
export function Kartica({ x, naslov, k = 0, zurno = false }) {
  const ag = AGENTICE.find((a) => a.k === x.g)
  return (
    <a className="kartica" href={linkNekretnine(x)}>
      <span className="slika" ref={ulaz} data-ulaz="krov" data-k={k}>
        <img src={slika(x)} style={x.y ? { objectPosition: `50% ${x.y}%` } : undefined} alt="" width="640" height="427" loading={zurno ? undefined : 'lazy'} />
        <span className="ozn"><em>{x.a === 'najam' ? 'Izdavanje' : 'Prodaja'}</em>{x.ek && <em className="eks-z">Ekskluzivno</em>}{x.t && <em className="top">Top ponuda</em>}{x.z && <em className="sni">Sniženo</em>}</span>
        {x.f && <span className="brs"><Znak z="foto" /><span className="skriven">Fotografija: </span>{x.f}</span>}
      </span>
      <span className="tij">
        <b className="cij">{naslov || cijena(x)}</b>
        <span className="ime">{x.n}</span>
        <span className="mje">
          {x.s ? <span><Znak z="krevet" /><span className="skriven">Spavaće sobe: </span>{x.s}</span> : null}
          {x.k ? <span><Znak z="kada" /><span className="skriven">Kupatila: </span>{x.k}</span> : null}
          {x.m ? <span><Znak z="kv" />{broj(x.m)}{'\u00a0m²'}</span> : null}
        </span>
        <span className="age">{ag && <><img src={`${OSNOVA}/tim/${ag.slika}-mala.webp`} alt="" width="80" height="80" loading="lazy" />{ag.ime}</>}{x.e && <i>ID {x.e}</i>}</span>
      </span>
    </a>
  )
}
