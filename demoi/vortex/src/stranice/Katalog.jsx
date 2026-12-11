import { useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { Kartica } from '../dijelovi/Zajednicko.jsx'
import { KATEGORIJE, PROIZVODI } from '../podaci.js'
import { Nadmadraci, UMjeri } from '../dijelovi/Probaj.jsx'
import Nema from './Nema.jsx'

const VRSTE = { kreveti: ['krevet'], madraci: ['madrac', 'nadmadrac'], dnevni: ['fotelja', 'lazy', 'puf', 'tabure'] }
const FILTRI = [
  ['sve', 'Svi', () => true],
  ['kutije', 'Dvije kutije', (p) => p.kutije],
  ['boja', 'Boju birate na slici', (p) => p.recolor],
  ['novo', 'Novi modeli', (p) => p.novo],
  ['djecji', 'Za dječiju sobu', (p) => p.slug === 'laura'],
]

export default function Katalog() {
  const { kat } = useParams()
  const [f, setF] = useState('sve')
  const k = KATEGORIJE.find((x) => x.id === kat)
  if (!k) return <Nema />
  const filtar = kat === 'kreveti' ? FILTRI.find((x) => x[0] === f)[2] : () => true
  const lista = PROIZVODI.filter((p) => VRSTE[kat].includes(p.vrsta) && filtar(p))
  return (
    <section className="odjel katalog">
      <header className="naslov">
        <h1>{k.ime}</h1>
        <nav aria-label="Kategorije">
          {KATEGORIJE.map((x) => <NavLink key={x.id} to={`/ponuda/${x.id}`} viewTransition>{x.ime}</NavLink>)}
        </nav>
      </header>
      {kat === 'kreveti' && (
        <div className="filtri" role="group" aria-label="Filter kreveta">
          {FILTRI.map(([id, ime]) => <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)}>{ime}</button>)}
          <span role="status">{lista.length} modela</span>
        </div>
      )}
      <div className="mreza ravna">
        {lista.map((p) => <Kartica key={p.slug} p={p} />)}
      </div>
      {kat === 'madraci' && (
        <>
          <h2>Uporedite visinu i slojeve</h2>
          <UMjeri />
          <Nadmadraci />
        </>
      )}
    </section>
  )
}
