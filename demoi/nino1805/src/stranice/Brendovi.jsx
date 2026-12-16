import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Mrvice } from './Katalog.jsx'
import { useKatalog, komada } from '../podaci.js'

export default function Brendovi() {
  const k = useKatalog()
  useEffect(() => { document.title = 'Brendovi · NP Originali Nino' }, [])
  const slova = useMemo(() => {
    const m = new Map()
    for (const b of [...(k?.brendovi || [])].sort((a, c) => a.n.localeCompare(c.n, 'en', { sensitivity: 'base' }))) { const s = b.n[0].toUpperCase(); m.set(s, [...(m.get(s) || []), b]) }
    return [...m]
  }, [k])
  if (!k) return <div className="omot stranica ucitava" aria-busy="true" />
  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[['Brendovi']]} />
      <header className="kat-glava"><h1>Brendovi</h1><p>{k.brendovi.length} brendova, {komada(k.artikli.length)}</p></header>
      <dl className="abeceda">
        {slova.map(([s, l]) => <div key={s}><dt>{s}</dt><dd>{l.map((b) => <Link key={b.s} to={'/brend/' + b.s}>{b.n}<small>{b.k}</small></Link>)}</dd></div>)}
      </dl>
    </div>
  )
}
