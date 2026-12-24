import { useMemo, useState } from 'react'
import { poc, OSNOVA, kolicina, uPonudi } from './podaci'
import { Str } from './Brojke'
import { Kartica } from './Kartica'

// Odmah ispod prvog ekrana: ono što je posljednje stiglo i ono što agencija označi sa "Top ponuda".
// "Učitaj više oglasa" dodaje po šest; cijela ponuda sa filterima je na posebnoj stranici.
const JEZICCI = [['najnovije', 'Posljednje', 'Posljednje nekretnine'], ['izdvojeno', 'Top ponuda', 'Top ponuda']]
export function Posljednje({ k, treba }) {
  const [j, setJ] = useState('najnovije')
  const [n, setN] = useState(6)
  const sve = useMemo(() => {
    if (!k) return poc[j]
    if (j === 'najnovije') return k.filter((x) => x.a === 'prodaja')
    const prve = poc.izdvojeno.map((x) => x.id)
    return [...poc.izdvojeno, ...k.filter((x) => x.a === 'prodaja' && x.t && !prve.includes(x.id))]
  }, [k, j])
  const vidi = sve.slice(0, n), uk = k ? sve.length : j === 'najnovije' ? uPonudi('prodaja', 'sve') : 0
  return (
    <section className="bijela" id="ponuda" aria-labelledby="ponuda-n">
      <h2 className="nas" id="ponuda-n">{JEZICCI.find(([q]) => q === j)[2]}</h2><div className="crta" />
      <div className="podnas"><div className={`jez${j === 'izdvojeno' ? ' drugi' : ''}`} role="group" aria-label="Koje nekretnine"><i aria-hidden="true" />
        {JEZICCI.map(([q, t]) => <button key={q} type="button" aria-pressed={j === q} onClick={() => { setJ(q); setN(6) }}>{t}</button>)}
      </div></div>
      <div className="mreza" key={j}>{vidi.map((x, i) => <Kartica key={x.id} x={x} k={i} />)}</div>
      <div className="jos">
        {(!k || sve.length > vidi.length) && <button className="dugme obris" type="button" onClick={() => { treba(); setN(n + 6) }}>Učitaj više oglasa</button>}
        {uk > 0 && <span>Prikazano {vidi.length} od {uk}</span>}
        <p><a className="veza" href={`${OSNOVA}/nekretnine`}>Cijela ponuda sa filterima<Str d="s" /></a><a className="veza" href={`${OSNOVA}/nekretnine?a=najam`}>Za izdavanje: {kolicina(uPonudi('najam', 'sve'), 'sve')}</a></p>
      </div>
    </section>
  )
}
