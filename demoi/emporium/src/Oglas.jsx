import { useEffect, useRef, useState } from 'react'
import { cijena, mjere, poKvadratu, ucitajOglas, ucitajGaleriju, slika, velika, naSajtu, mn } from './podaci'
import { AGENTICE, TEL, TEL_T, wa } from './firma'
import { Roletna } from './Prozor'

// Oglas preko stranice. Galerija dolazi uživo iz njihovog WordPressa, a ako ne odgovori ostaje naslovna slika.
export function Oglas({ x, zatvori }) {
  const d = useRef(null)
  const [t, setT] = useState(null)
  const [g, setG] = useState([velika(x)])
  const [i, setI] = useState(0)
  const [otv, setOtv] = useState(false)
  const [kop, setKop] = useState(false)
  useEffect(() => {
    d.current.showModal()
    const a = new AbortController()
    ucitajOglas(x.id).then(setT, () => setT({ opis: [], oso: [] }))
    ucitajGaleriju(x.id, a.signal).then((l) => {
      const prva = x.i && l.findIndex((u) => u.endsWith(x.i))
      if (!l.length) return
      const ost = l.filter((_, j) => j !== prva)
      setG([velika(x), ...ost])
    }).catch(() => {})
    const s = setTimeout(() => setOtv(true), 1500)
    return () => { a.abort(); clearTimeout(s) }
  }, [x])
  const idi = (p) => setI((v) => (v + p + g.length) % g.length)
  const ag = AGENTICE.find((y) => y.k === x.g)
  const link = () => { navigator.clipboard?.writeText(location.href).then(() => { setKop(true); setTimeout(() => setKop(false), 2000) }, () => {}) }
  return (
    <dialog ref={d} className="oglas" aria-labelledby="oglas-n" onClose={zatvori} onClick={(e) => e.target === d.current && d.current.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') idi(1); if (e.key === 'ArrowLeft') idi(-1) }}>
      <div className="tijelo">
        <div className="slike">
          <span className={`prozor veliki${otv ? ' otv' : ''}`}><span className="okvir"><span className="otvor">
            <img src={g[i]} alt={`${x.n}, slika ${i + 1}`} onLoad={(e) => { e.target.classList.toggle('uspravna', e.target.naturalHeight > e.target.naturalWidth); setOtv(true) }} onError={(e) => { if (!e.target.src.endsWith(slika(x))) e.target.src = slika(x); setOtv(true) }} />
            <Roletna />
          </span></span><span className="klupica" aria-hidden="true" /></span>
          {g.length > 1 && <div className="listaj">
            <button type="button" onClick={() => idi(-1)} aria-label="Prethodna slika"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
            <span aria-live="polite">{i + 1} od {g.length}</span>
            <button type="button" onClick={() => idi(1)} aria-label="Sljedeća slika"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
          </div>}
        </div>
        <div className="info">
          <button type="button" className="zatvori" onClick={() => d.current.close()} aria-label="Zatvori oglas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
          <p className="cijena">{cijena(x)}</p>
          <h2 id="oglas-n">{x.n}</h2>
          <p className="mj">{[mjere(x), x.k && `${x.k} ${mn(x.k, 'kupatilo', 'kupatila', 'kupatila')}`, poKvadratu(x)].filter(Boolean).join(', ')}</p>
          {t?.opis.map((p, j) => <p key={j}>{p}</p>)}
          {t?.oso.length > 0 && <ul>{t.oso.map((o) => <li key={o}>{o}</li>)}</ul>}
          <div className="veza">
            <p>{ag && <>Vodi <b>{ag.ime}</b>{x.e && ', '}</>}{x.e && `Emporium ID ${x.e}`}</p>
            <div><a className="dugme ljub" target="_blank" rel="noopener" href={wa(`Dobar dan, zanima me nekretnina „${x.n}“${x.e ? ` (Emporium ID ${x.e})` : ''}. Je li još dostupna?`)}>Pitajte na WhatsApp</a>
              <a className="dugme sv" href={`tel:${ag?.tel || TEL}`}>{ag?.telT || TEL_T}</a></div>
            <p className="sitno"><button type="button" onClick={link}>{kop ? 'Link je kopiran' : 'Kopiraj link'}</button><a href={naSajtu(x)} target="_blank" rel="noopener">Oglas na sadašnjem sajtu</a></p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
