import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Kartica, { KarticaPrazna } from '../dijelovi/Kartica.jsx'
import { useKatalog, trazi, jedanPoVarijanti } from '../podaci.js'
import { Mrvice } from './Kategorija.jsx'

export default function Pretraga() {
  const [sp] = useSearchParams()
  const q = sp.get('q') || ''
  const k = useKatalog()
  const [broj, setBroj] = useState(24)
  useEffect(() => { setBroj(24); document.title = `„${q}” · pretraga · DELLSHOP` }, [q])
  const rez = useMemo(() => (k ? jedanPoVarijanti(trazi(k, q, 400)) : []), [k, q])
  const poGrupi = useMemo(() => {
    const m = {}
    for (const a of rez) m[a.g] = (m[a.g] || 0) + 1
    return Object.entries(m).sort((x, y) => y[1] - x[1])
  }, [rez])

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[['Pretraga']]} />
      <div className="kat-glava">
        <h1>Rezultati za „{q}”</h1>
        <p>{k ? `${rez.length} artikala` : 'Tražim…'}</p>
      </div>
      {poGrupi.length > 1 && (
        <div className="cip-red siroko">
          {poGrupi.map(([g, n]) => <Link key={g} className="cip" to={`/kategorija/${g}?q=${encodeURIComponent(q)}`}>{k.grupa[g]?.n || 'Ostalo'} <small>{n}</small></Link>)}
        </div>
      )}
      {!k ? (
        <div className="mreza-artikala">{Array.from({ length: 8 }, (_, i) => <KarticaPrazna key={i} />)}</div>
      ) : rez.length ? (
        <>
          <div className="mreza-artikala pet">{rez.slice(0, broj).map((a) => <Kartica key={a.id} a={a} />)}</div>
          {rez.length > broj && <div className="jos"><button className="dugme dugme-obrub-tamni" onClick={() => setBroj((b) => b + 24)}>Prikaži još</button></div>}
        </>
      ) : (
        <div className="prazno"><h2>Nismo našli „{q}”</h2><p>Probajte samo model (npr. „A57” ili „CF259”) ili pogledajte odjele u meniju.</p></div>
      )}
    </div>
  )
}
