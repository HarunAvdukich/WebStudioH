import { useEffect, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useMjera } from '../mjera.jsx'
import { useKatalog, uBroju, ODJECA, OBUCA, komada } from '../podaci.js'

// Koliko komada u prodavnici ima baš kupčev broj (torbice i slično se ne broje).
export function useMoji() {
  const k = useKatalog()
  const { mj } = useMjera()
  return useMemo(() => (k ? k.artikli.filter((a) => uBroju(a, mj) === true) : []), [k, mj.o, mj.b])
}

function Red({ naziv, sta, lista }) {
  const k = useKatalog()
  const { mj, izaberi } = useMjera()
  const ima = useMemo(() => {
    const m = {}
    const vrsta = sta === 'o' ? 'odjeca' : 'obuca'
    for (const a of k?.artikli || []) if (a.m === vrsta) for (const v of a.v) m[v] = (m[v] || 0) + 1
    return m
  }, [k, sta])
  return (
    <div className="brojevi-red" role="group" aria-label={naziv}>
      <span className="brojevi-ime">{naziv}</span>
      <div className="brojevi-niz">
        {lista.map((v) => (
          <button key={v} type="button" className="broj" aria-pressed={mj[sta] === v} aria-label={`${naziv} ${v}, ${komada(ima[v] || 0)}`} onClick={() => izaberi(sta, v)}>{v}</button>
        ))}
      </div>
    </div>
  )
}

export default function Brojevi() {
  return (
    <div className="brojevi">
      <Red naziv="Odjeća" sta="o" lista={ODJECA} />
      <Red naziv="Obuća" sta="b" lista={OBUCA} />
    </div>
  )
}

// Isti izbor u prozoru, dostupan sa svake stranice iz zaglavlja.
export function BrojeviProzor() {
  const { otvoren, setOtvoren, ima } = useMjera()
  const moji = useMoji()
  const nav = useNavigate()
  const d = useRef(null)
  useEffect(() => {
    const el = d.current
    if (!el) return
    if (otvoren && !el.open) el.showModal()
    if (!otvoren && el.open) el.close()
  }, [otvoren])
  return (
    <dialog ref={d} className="prozor" onClose={() => setOtvoren(false)} onClick={(e) => e.target === d.current && setOtvoren(false)} aria-labelledby="prozor-n">
      <div className="prozor-glava">
        <h2 id="prozor-n">Vaš broj</h2>
        <button className="ikona-dugme" onClick={() => setOtvoren(false)} aria-label="Zatvori"><Ikona ime="x" /></button>
      </div>
      <Brojevi />
      <div className="prozor-dno">
        <button type="button" className="dugme" disabled={!ima} onClick={() => { setOtvoren(false); nav('/sve') }}>{ima ? `Pokaži ${komada(moji.length)}` : 'Izaberite broj'}</button>
        <button type="button" className="dugme-tekst" onClick={() => setOtvoren(false)}>Ostani na ovoj stranici</button>
      </div>
    </dialog>
  )
}
