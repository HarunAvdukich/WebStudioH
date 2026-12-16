import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { slika, km } from '../podaci.js'

export function Stavka({ s, zatvori }) {
  const { ukloni } = useKorpa()
  const ime = [s.b, s.n].filter(Boolean).join(' ')
  return (
    <li>
      <Link to={'/artikal/' + s.s} onClick={zatvori} className="mini-sl" tabIndex={-1} aria-hidden="true"><img src={slika(s.img, 'sm')} alt="" /></Link>
      <div>
        <Link to={'/artikal/' + s.s} onClick={zatvori} className="ladica-ime">{ime}</Link>
        <div className="ladica-red"><span>{s.vel ? <>Broj <b>{s.vel}</b></> : 'Jedna veličina'}</span><b>{km(s.c)}</b></div>
        <button type="button" className="dugme-tekst" onClick={() => ukloni(s.k)} aria-label={`Ukloni: ${ime}`}>Ukloni</button>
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
        <div className="ladica-glava"><h2>Korpa</h2><button className="ikona-dugme" onClick={zatvori} aria-label="Zatvori korpu"><Ikona ime="x" /></button></div>
        {stavke.length === 0 ? (
          <div className="ladica-prazno"><p>Još ništa niste izabrali.</p><button className="dugme" onClick={() => { zatvori(); nav('/sve') }}>Pogledajte ponudu</button></div>
        ) : (
          <>
            <ul className="ladica-lista">{stavke.map((s) => <Stavka key={s.k} s={s} zatvori={zatvori} />)}</ul>
            <div className="ladica-dno">
              <div className="ukupno"><span>Ukupno</span><b>{km(ukupno)}</b></div>
              <button className="dugme puno" onClick={() => { zatvori(); nav('/korpa') }}>Nastavi na narudžbu</button>
            </div>
          </>
        )}
      </dialog>
      {poruka && (
        <div className="tost" role="status" key={poruka.t}>
          <span className="mini-sl"><img src={slika(poruka.a.sl[0], 'sm')} alt="" /></span>
          <span><small>U korpi{poruka.vel ? `, broj ${poruka.vel}` : ''}</small><b>{poruka.a.pun}</b></span>
          <button className="dugme dugme-malo" onClick={() => { setPoruka(null); setOtvorena(true) }}>Korpa</button>
        </div>
      )}
    </>
  )
}
