import { useRef, useState } from 'react'
import Veza from './Veza.jsx'
import { useStanje } from '../stanje.jsx'
import { km, slika } from '../podaci.js'
import { letUKorpu } from '../pokreti.js'
import { Srce, Plus, Kvaka } from '../ikone.jsx'

// Kartica artikla. Kutni znakovi (kao na tehničkom crtežu) se iscrtaju na prelasku mišem.
export default function Kartica({ a, k, i = 0 }) {
  const { dodaj, korpaRef, fav, prebaciFav } = useStanje()
  const slikaRef = useRef(null)
  const [dodano, setDodano] = useState(false)
  const jeFav = fav.includes(a.id)
  const vrsta = k.vrste[a.v]?.n
  const dodajKlik = async (e) => {
    e.preventDefault(); e.stopPropagation()
    setDodano(true)
    dodaj(a, 1, false)
    await letUKorpu(slikaRef.current, korpaRef.current)
    setTimeout(() => setDodano(false), 900)
  }
  return (
    <article className="kartica" style={{ '--i': i % 12 }}>
      <Veza to={`/artikal/${a.s}`} slika=".kartica__slika img" className="kartica__veza" aria-label={`${a.b} ${a.n}`}>
        <div className="kartica__slika">
          <i className="znak znak--gl" /><i className="znak znak--gd" /><i className="znak znak--dl" /><i className="znak znak--dd" />
          <img ref={slikaRef} src={slika(a.sl[0])} alt="" loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('ucitano')} />
        </div>
        <div className="kartica__tijelo">
          <p className="kartica__oznaka"><span>{a.b}</span>{vrsta && <span>{vrsta}</span>}</p>
          <h3 className="kartica__naziv">{a.n}</h3>
          <p className="kartica__cijena">{km(a.c)}</p>
        </div>
      </Veza>
      <button type="button" className={`kartica__srce${jeFav ? ' je' : ''}`} onClick={() => prebaciFav(a.id)} aria-pressed={jeFav} aria-label={jeFav ? 'Ukloni iz omiljenih' : 'Dodaj u omiljene'}>
        <Srce />
      </button>
      <button type="button" className={`kartica__dodaj${dodano ? ' dodano' : ''}`} onClick={dodajKlik} aria-label={`Dodaj u korpu: ${a.b} ${a.n}`}>
        {dodano ? <Kvaka /> : <Plus />}
        <span>{dodano ? 'Dodano' : 'U korpu'}</span>
      </button>
    </article>
  )
}

export function KarticaOkvir() {
  return (
    <div className="kartica kartica--okvir" aria-hidden="true">
      <div className="kartica__slika skel" />
      <div className="kartica__tijelo"><i className="skel skel--r" style={{ width: '40%' }} /><i className="skel skel--r" /><i className="skel skel--r" style={{ width: '70%' }} /></div>
    </div>
  )
}
