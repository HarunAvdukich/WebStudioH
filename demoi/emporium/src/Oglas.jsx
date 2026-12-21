import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cijena, mjere, poKvadratu, ucitajOglas, ucitajGaleriju, slika, velika, naSajtu, mn } from './podaci'
import { AGENTICE, TEL, TEL_T, wa } from './firma'

// Oglas preko stranice. Galerija dolazi uživo iz njihovog WordPressa, a ako ne odgovori ostaje naslovna slika.
export function Oglas({ x, zatvori }) {
  const d = useRef(null)
  const [t, setT] = useState(null)
  const [g, setG] = useState([velika(x)])
  const [i, setI] = useState(0)
  const [kop, setKop] = useState(false)
  useLayoutEffect(() => { d.current.showModal() }, [])
  useEffect(() => {
    const a = new AbortController()
    ucitajOglas(x.id).then(setT, () => setT({ opis: [], oso: [] }))
    ucitajGaleriju(x.id, a.signal).then((l) => {
      const prva = x.i && l.findIndex((u) => u.endsWith(x.i))
      if (!l.length) return
      const ost = l.filter((_, j) => j !== prva)
      setG([velika(x), ...ost])
    }).catch(() => {})
    return () => a.abort()
  }, [x])
  const idi = (p) => setI((v) => (v + p + g.length) % g.length)
  const ag = AGENTICE.find((y) => y.k === x.g)
  const link = () => { navigator.clipboard?.writeText(location.href).then(() => { setKop(true); setTimeout(() => setKop(false), 2000) }, () => {}) }
  return (
    <dialog ref={d} className="oglas" aria-labelledby="oglas-n" onClose={zatvori} onClick={(e) => e.target === d.current && d.current.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') idi(1); if (e.key === 'ArrowLeft') idi(-1) }}>
      <div className="tijelo">
        <div className="slike">
          <img key={g[i]} src={g[i]} className={i ? 'nova' : 'prva'} style={i ? undefined : { backgroundImage: `url(${slika(x)})` }} alt={`${x.n}, slika ${i + 1}`} onError={(e) => { if (!e.target.src.endsWith(slika(x))) e.target.src = slika(x) }} />
          {g.length > 1 && <div className="listaj">
            <button type="button" onClick={() => idi(-1)} ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>Nazad</button>
            <span aria-live="polite">{i + 1} od {g.length}</span>
            <button type="button" onClick={() => idi(1)}>Dalje<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
          </div>}
        </div>
        <div className="info">
          <button type="button" className="zatvori" onClick={() => d.current.close()} ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>Zatvori</button>
          <p className="cijena">{cijena(x)}</p>
          <h2 id="oglas-n">{x.n}</h2>
          <p className="mj">{[mjere(x), x.k && `${x.k} ${mn(x.k, 'kupatilo', 'kupatila', 'kupatila')}`, poKvadratu(x)].filter(Boolean).join(', ')}</p>
          {t?.opis.map((p, j) => <p key={j}>{p}</p>)}
          {t?.oso.length > 0 && <ul>{t.oso.map((o) => <li key={o}>{o}</li>)}</ul>}
          <div className="veza">
            <p>{ag && <>Vodi <b>{ag.ime}</b>{x.e && ', '}</>}{x.e && `Emporium ID ${x.e}`}</p>
            <div><a className="dugme lim" href={`tel:${ag?.tel || TEL}`}>Nazovite {ag?.koga || TEL_T}</a>
              <a className="dugme bijelo" target="_blank" rel="noopener" href={wa(`Dobar dan, zanima me nekretnina „${x.n}“${x.e ? ` (Emporium ID ${x.e})` : ''}. Je li još dostupna?`)}>Pitajte na WhatsApp</a></div>
            <p className="sitno"><button type="button" onClick={link}>{kop ? 'Link je kopiran' : 'Kopiraj link'}</button><a href={naSajtu(x)} target="_blank" rel="noopener">Oglas na sadašnjem sajtu</a></p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
