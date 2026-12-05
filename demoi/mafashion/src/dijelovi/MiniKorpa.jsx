import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { slika, km } from '../podaci.js'

export function Kolicina({ kol, onKol, ime }) {
  return (
    <div className="kolicina">
      <button type="button" onClick={() => onKol(kol - 1)} aria-label={`Manje: ${ime}`}><Ikona ime="minus" vel={15} /></button>
      <span aria-live="polite">{kol}</span>
      <button type="button" onClick={() => onKol(kol + 1)} aria-label={`Više: ${ime}`}><Ikona ime="plus" vel={15} /></button>
    </div>
  )
}

export function Stavka({ s, zatvori }) {
  const { postavi } = useKorpa()
  return (
    <li>
      <Link to={'/patike/' + s.s} onClick={zatvori} className="mini-sl"><img src={slika(s.img, 'sm')} alt="" /></Link>
      <div>
        <Link to={'/patike/' + s.s} onClick={zatvori} className="ladica-ime">{s.n}<small>{s.cw} · broj {s.vel}</small></Link>
        <div className="ladica-red"><Kolicina kol={s.kol} onKol={(k) => postavi(s.k, k)} ime={`${s.n} ${s.cw}, broj ${s.vel}`} /><b>{km(s.c * s.kol)}</b></div>
      </div>
    </li>
  )
}

export default function MiniKorpa() {
  const { stavke, ukupno, otvorena, setOtvorena, poruka, setPoruka } = useKorpa()
  const nav = useNavigate()
  const d = useRef(null)
  const zatvori = () => setOtvorena(false)

  useEffect(() => {
    const el = d.current
    if (!el) return
    if (otvorena && !el.open) el.showModal()
    if (!otvorena && el.open) el.close()
  }, [otvorena])

  return (
    <>
      <dialog ref={d} className="ladica" onClose={zatvori} onClick={(e) => e.target === d.current && zatvori()} aria-label="Korpa">
        <div className="ladica-glava">
          <h2>Korpa</h2>
          <button className="ikona-dugme" onClick={zatvori} aria-label="Zatvori korpu"><Ikona ime="x" /></button>
        </div>
        {stavke.length === 0 ? (
          <div className="ladica-prazno">
            <p>Korpa je prazna.</p>
            <button className="dugme" onClick={() => { zatvori(); nav('/sve') }}>Pogledajte modele</button>
          </div>
        ) : (
          <>
            <ul className="ladica-lista">{stavke.map((s) => <Stavka key={s.k} s={s} zatvori={zatvori} />)}</ul>
            <div className="ladica-dno">
              <div className="ukupno"><span>Ukupno</span><b>{km(ukupno)}</b></div>
              <p className="sitno">Dostava kurirom na celu BiH. Paket otvarate pre plaćanja.</p>
              <button className="dugme puno" onClick={() => { zatvori(); nav('/korpa') }}>Nastavi na narudžbu <Ikona ime="strelica" vel={18} /></button>
            </div>
          </>
        )}
      </dialog>
      {poruka && (
        <div className="tost" role="status" key={poruka.t}>
          <span className="mini-sl"><img src={slika(poruka.a.img, 'sm')} alt="" /></span>
          <span><small>Dodato u korpu · broj {poruka.vel}</small><b>{poruka.a.n} {poruka.a.cw}</b></span>
          <button className="dugme dugme-malo" onClick={() => { setPoruka(null); setOtvorena(true) }}>Korpa</button>
        </div>
      )}
    </>
  )
}
