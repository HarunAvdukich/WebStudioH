import { Link } from 'react-router-dom'
import { slika, km, POL } from '../podaci.js'

// Na prelazu mišem kartica pokaže drugu sliku istog para.
export default function Kartica({ a, pol = true }) {
  return (
    <Link to={'/patike/' + a.s} className="kartica">
      <span className="kartica-slika">
        <img src={slika(a.sl[0])} alt={`${a.n} ${a.cw}`} loading="lazy" decoding="async" />
        {a.sl[1] && <img className="druga" src={slika(a.sl[1])} alt="" loading="lazy" decoding="async" />}
        {pol && <span className="pol">{a.v === 'cizme' ? 'Ženske čizme' : POL[a.p]}</span>}
      </span>
      <span className="kartica-tekst">
        <small>{a.b}</small>
        <b>{a.n.replace(a.b, '').trim()}</b>
        <span className="cw">{a.cw}</span>
        <span className="cena">{km(a.c)}</span>
      </span>
    </Link>
  )
}

export function Mreza({ lista, pol }) {
  return <div className="mreza">{lista.map((a) => <Kartica key={a.id} a={a} pol={pol} />)}</div>
}
