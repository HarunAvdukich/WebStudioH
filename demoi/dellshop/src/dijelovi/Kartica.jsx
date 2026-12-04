import { useState } from 'react'
import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { slika, km, naziv, boje, useKatalog } from '../podaci.js'

export default function Kartica({ a: pocetni, velika = false }) {
  const k = useKatalog()
  const { dodaj } = useKorpa()
  const [a, setA] = useState(pocetni)
  const v = k ? boje(k, pocetni) : null
  const malo = a.q != null && a.q > 0 && a.q <= 2
  return (
    <article className={'kartica' + (velika ? ' velika' : '')}>
      <Link to={'/artikal/' + a.s} className="kartica-slika" aria-label={naziv(a)}>
        <img src={slika(a.img)} alt={naziv(a)} loading="lazy" decoding="async" />
        {a.u ? <span className="oznaka polovan">Polovan</span> : malo ? <span className="oznaka">Još {a.q} kom</span> : null}
      </Link>
      <div className="kartica-tijelo">
        <span className="marka">{a.b}</span>
        <h3><Link to={'/artikal/' + a.s}>{naziv(a)}</Link></h3>
        {a.p && <p className="kartica-spec">{a.p}</p>}
        {v && (
          <div className="boje" role="group" aria-label="Boja">
            {v.slice(0, 6).map((x) => (
              <button key={x.id} type="button" className={'boja' + (x.id === a.id ? ' izabrana' : '')} style={{ '--b': x.hex }}
                aria-label={x.boja} aria-pressed={x.id === a.id} onClick={() => setA(x)} />
            ))}
            {v.length > 6 && <small>+{v.length - 6}</small>}
          </div>
        )}
        <div className="kartica-dno">
          <b className="cijena">{km(a.c)}</b>
          <button type="button" className="u-korpu" onClick={() => dodaj(a)} aria-label={`Dodaj u korpu: ${a.n}`}>
            <Ikona ime="korpa" vel={19} /><span>U korpu</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export function KarticaPrazna() {
  return <div className="kartica prazna" aria-hidden="true"><div className="kartica-slika" /><div className="kartica-tijelo"><i /><i /><i /></div></div>
}
