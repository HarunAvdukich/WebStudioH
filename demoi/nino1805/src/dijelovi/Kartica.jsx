import { Link } from 'react-router-dom'
import { slika, km, uBroju } from '../podaci.js'
import { useMjera } from '../mjera.jsx'

// Cijena kao papirna etiketa sa rupicom, isti oblik svuda u prodavnici.
export function Cijena({ a, veliko }) {
  return <span className={'etiketa' + (veliko ? ' velika' : '')}>{a.sc && <s>{km(a.sc)}</s>}<b>{km(a.c)}</b></span>
}

export function Velicine({ a }) {
  const { mj } = useMjera()
  const moj = a.m === 'obuca' ? mj.b : mj.o
  if (!a.v.length) return null
  return (
    <span className="k-brojevi" aria-label={'Brojevi: ' + a.v.join(', ')}>
      {a.v.map((v) => <i key={v} className={v === moj ? 'moj' : ''}>{v}</i>)}
    </span>
  )
}

export default function Kartica({ a }) {
  const { mj } = useMjera()
  const nije = uBroju(a, mj) === false
  return (
    <Link to={'/artikal/' + a.s} className={'kartica' + (nije ? ' nije' : '')}>
      <span className="k-slika">
        <img src={slika(a.sl[0])} alt={a.pun} loading="lazy" decoding="async" />
        <Cijena a={a} />
      </span>
      <span className="k-tekst">
        <b>{a.b || a.n}</b>
        <span>{a.b ? a.n : ''}{a.d ? `${a.b ? ', ' : ''}${a.d}` : ''}</span>
        <Velicine a={a} />
      </span>
    </Link>
  )
}
export function Mreza({ lista }) {
  return <div className="mreza">{lista.map((a) => <Kartica key={a.id} a={a} />)}</div>
}
