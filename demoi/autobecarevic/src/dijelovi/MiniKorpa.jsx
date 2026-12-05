import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { slika, km } from '../podaci.js'

export function Kolicina({ kol, onKol, ime }) {
  return (
    <div className="kolicina">
      <button type="button" onClick={() => onKol(kol - 1)} aria-label={`Manje: ${ime}`}><Ikona ime="minus" vel={16} /></button>
      <span aria-live="polite">{kol}</span>
      <button type="button" onClick={() => onKol(kol + 1)} aria-label={`Više: ${ime}`}><Ikona ime="plus" vel={16} /></button>
    </div>
  )
}

export default function MiniKorpa() {
  const { stavke, postavi, ukupno, otvorena, setOtvorena, poruka, setPoruka } = useKorpa()
  const nav = useNavigate()
  const d = useRef(null)

  useEffect(() => {
    const el = d.current
    if (!el) return
    if (otvorena && !el.open) el.showModal()
    if (!otvorena && el.open) el.close()
  }, [otvorena])

  return (
    <>
      <dialog ref={d} className="ladica" onClose={() => setOtvorena(false)} onClick={(e) => e.target === d.current && setOtvorena(false)} aria-label="Korpa">
        <div className="ladica-glava">
          <h2>Korpa</h2>
          <button className="ikona-dugme" onClick={() => setOtvorena(false)} aria-label="Zatvori korpu"><Ikona ime="x" /></button>
        </div>
        {stavke.length === 0 ? (
          <div className="ladica-prazno">
            <p>Korpa je prazna.</p>
            <button className="dugme" onClick={() => { setOtvorena(false); nav('/') }}>Pogledajte gume</button>
          </div>
        ) : (
          <>
            <ul className="ladica-lista">
              {stavke.map((s) => (
                <li key={s.id}>
                  <Link to={'/artikal/' + s.s} onClick={() => setOtvorena(false)} className="mini-sl"><img src={slika(s.img)} alt="" /></Link>
                  <div>
                    <Link to={'/artikal/' + s.s} onClick={() => setOtvorena(false)} className="ladica-ime">{s.n}{s.d && <small>{s.d}</small>}</Link>
                    <div className="ladica-red"><Kolicina kol={s.kol} onKol={(k) => postavi(s.id, k)} ime={s.n} /><b>{km(s.c * s.kol)}</b></div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="ladica-dno">
              <div className="ukupno"><span>Ukupno</span><b>{km(ukupno)}</b></div>
              <p className="sitno">Prije slanja provjerimo da li je sve na stanju i javimo se.</p>
              <button className="dugme dugme-zuto puno" onClick={() => { setOtvorena(false); nav('/korpa') }}>Naruči <Ikona ime="strelica" vel={18} /></button>
            </div>
          </>
        )}
      </dialog>
      {poruka && (
        <div className="tost" role="status" key={poruka.t}>
          <span className="mini-sl"><img src={slika(poruka.a.img)} alt="" /></span>
          <span><small>Dodano u korpu</small><b>{poruka.kol > 1 ? poruka.kol + ' × ' : ''}{poruka.a.n} {poruka.a.d}</b></span>
          <button className="dugme dugme-malo" onClick={() => { setPoruka(null); setOtvorena(true) }}>Korpa</button>
        </div>
      )}
    </>
  )
}
