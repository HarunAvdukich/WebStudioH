import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useKorpa } from '../korpa.jsx'
import { slika, km } from '../podaci.js'
import { Zatvori, Plus, Minus } from '../ikone.jsx'

export function Kolicina({ x }) {
  const { postavi } = useKorpa()
  return (
    <span className="kolicina">
      <button onClick={() => postavi(x.id, x.kol - 1)} aria-label={x.kol === 1 ? 'Ukloni iz korpe' : 'Smanji količinu'}><Minus width="16" height="16" /></button>
      <output>{x.kol}</output>
      <button onClick={() => postavi(x.id, x.kol + 1)} aria-label="Povećaj količinu"><Plus width="16" height="16" /></button>
    </span>
  )
}

export default function MiniKorpa() {
  const { stavke, naruci, upit, ukupno, otvorena, setOtvorena } = useKorpa()
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setOtvorena(false) }, [pathname])
  useEffect(() => {
    const d = ref.current
    if (otvorena && !d.open) d.showModal()
    if (!otvorena && d.open) d.close()
  }, [otvorena])
  const red = (x) => (
    <li key={x.id}>
      <img src={slika(x.img)} alt="" width="64" height="64" />
      <div><Link to={`/artikal/${x.s}`}>{x.n}</Link><b>{x.c ? km(x.c * x.kol) : 'Na upit'}</b></div>
      <Kolicina x={x} />
    </li>
  )
  return (
    <dialog ref={ref} className="ladica" onClose={() => setOtvorena(false)} onClick={(e) => { if (e.target === ref.current) setOtvorena(false) }} aria-label="Korpa">
      <div className="ladica-u">
        <header><h2>Korpa</h2><button onClick={() => setOtvorena(false)} aria-label="Zatvori korpu"><Zatvori /></button></header>
        {stavke.length === 0 ? <p className="prazno">Korpa je prazna. Potražite artikal ili složite sistem nadzora na početnoj.</p> : (
          <>
            <div className="ladica-lista">
              {naruci.length > 0 && <><h3>Za narudžbu</h3><ul>{naruci.map(red)}</ul></>}
              {upit.length > 0 && <><h3>Za ponudu <small>cijenu javljamo na upit</small></h3><ul>{upit.map(red)}</ul></>}
            </div>
            <footer>
              {naruci.length > 0 && <p><span>Ukupno za narudžbu</span><strong>{km(ukupno)}</strong></p>}
              <Link className="dugme tamno" to="/korpa" onClick={() => setOtvorena(false)}>{naruci.length ? 'Završi narudžbu' : 'Pošalji upit'}</Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  )
}
