import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { poc, OSNOVA, kolicina, uPonudi } from './podaci'
import { Str } from './Brojke'
import { Kartica } from './Kartica'
import { presloz, snimi } from './pokret'

// Odmah ispod prvog ekrana: jedan istaknuti oglas i četiri manja uz njega, sve na jednom ekranu. Na telefonu se listaju prstom.
// "Učitaj više oglasa" dodaje red; cijela ponuda sa filterima je na posebnoj stranici.
const useRaspored = typeof window === 'undefined' ? useEffect : useLayoutEffect
const JEZICCI = [['najnovije', 'Posljednje', 'Posljednje nekretnine'], ['izdvojeno', 'Top ponuda', 'Top ponuda']]
export function Posljednje({ k, treba }) {
  const [j, setJ] = useState('najnovije')
  const [n, setN] = useState(5)
  const mreza = useRef(null), bilo = useRef(null)
  const sve = useMemo(() => {
    if (!k) return poc[j]
    if (j === 'najnovije') return k.filter((x) => x.a === 'prodaja')
    const prve = poc.izdvojeno.map((x) => x.id)
    return [...poc.izdvojeno, ...k.filter((x) => x.a === 'prodaja' && x.t && !prve.includes(x.id))]
  }, [k, j])
  const promijeni = (q) => { if (q === j) return; bilo.current = snimi(mreza.current); mreza.current.scrollLeft = 0; setJ(q); setN(5) }
  useRaspored(() => { presloz(mreza.current, bilo.current); bilo.current = null }, [j])
  const vidi = sve.slice(0, n), uk = k ? sve.length : j === 'najnovije' ? uPonudi('prodaja', 'sve') : 0
  return (
    <section className="bijela" id="ponuda" aria-labelledby="ponuda-n">
      <div className="nas">
        <h2 id="ponuda-n">{JEZICCI.find(([q]) => q === j)[2]}</h2>
        <div className={`jez${j === 'izdvojeno' ? ' drugi' : ''}`} role="group" aria-label="Koje nekretnine"><i aria-hidden="true" />
          {JEZICCI.map(([q, t]) => <button key={q} type="button" aria-pressed={j === q} onClick={() => promijeni(q)}>{t}</button>)}
        </div>
      </div>
      <div className="mreza izlog" ref={mreza}>{vidi.map((x, i) => <Kartica key={x.id} x={x} velika={!i} mala={i > 0} />)}</div>
      <div className="jos">
        {(!k || sve.length > vidi.length) && <button className="dugme obris" type="button" onClick={() => { treba(); setN(n + 8) }}>Učitaj više oglasa</button>}
        <a className="dugme pun" href={`${OSNOVA}/nekretnine`}>Cijela ponuda sa filterima</a>
        <a className="veza" href={`${OSNOVA}/nekretnine?a=najam`}>Za izdavanje: {kolicina(uPonudi('najam', 'sve'), 'sve')}<Str d="s" /></a>
        {uk > 0 && <span>Prikazano {vidi.length} od {uk}</span>}
      </div>
    </section>
  )
}
