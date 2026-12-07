import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useKorpa } from '../korpa.jsx'
import { slika, km } from '../podaci.js'
import { Zatvori } from '../ikone.jsx'

export function Kolicina({ x }) {
  const { postavi } = useKorpa()
  return (
    <span className="kolicina">
      <button onClick={() => postavi(x.id, x.kol - 1)} aria-label={x.kol === 1 ? 'Ukloni iz korpe' : 'Smanji količinu'}>−</button>
      <output>{x.kol}</output>
      <button onClick={() => postavi(x.id, x.kol + 1)} aria-label="Povećaj količinu">+</button>
    </span>
  )
}

export default function MiniKorpa() {
  const { stavke, ukupno, otvorena, setOtvorena } = useKorpa()
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setOtvorena(false) }, [pathname])
  useEffect(() => {
    const d = ref.current
    if (otvorena && !d.open) d.showModal()
    if (!otvorena && d.open) d.close()
  }, [otvorena])
  return (
    <dialog ref={ref} className="ladica" onClose={() => setOtvorena(false)} onClick={(e) => { if (e.target === ref.current) setOtvorena(false) }} aria-label="Korpa">
      <div className="ladica-u">
        <header><h2>Korpa</h2><button onClick={() => setOtvorena(false)} aria-label="Zatvori korpu"><Zatvori /></button></header>
        {stavke.length === 0 ? <p className="prazno">Korpa je prazna. Kliknite dio na autu ili ga potražite po nazivu.</p> : (
          <>
            <ul>
              {stavke.map((x) => (
                <li key={x.id}>
                  <img src={slika(x.img)} alt="" width="64" height="64" />
                  <div><Link to={`/artikal/${x.s}`}>{x.n}</Link><b>{km(x.c * x.kol)}</b></div>
                  <Kolicina x={x} />
                </li>
              ))}
            </ul>
            <footer>
              <p><span>Ukupno</span><strong>{km(ukupno)}</strong></p>
              <Link className="dugme tamno" to="/korpa" onClick={() => setOtvorena(false)}>Završi narudžbu</Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  )
}
