// Korpa koja se izvuče sa strane. <dialog> sam drži fokus i zatvara se tipkom Escape.
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Ikona } from './Zajednicko.jsx'
import { KM, STOFOVI, opisStavke } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import { slika } from '../slike.js'

export function Stavke({ stavke, mijenjaj }) {
  return (
    <ul className="stavke">
      {stavke.map((x) => (
        <li key={x.kljuc}>
          <span className="minijatura">
            <img src={slika(x.img)} alt="" />
            {x.stof && <i style={{ background: STOFOVI.find((s) => s.ime === x.stof)?.hex }} />}
          </span>
          <div>
            <Link to={`/proizvod/${x.slug}`} viewTransition>{x.ime}</Link>
            <p>{opisStavke(x)}</p>
            <p><b>{KM(x.jed * x.kol)}</b>{x.probna && <small>probna cijena</small>}</p>
          </div>
          {mijenjaj ? (
            <div className="kolicina">
              <button type="button" onClick={() => mijenjaj(x.kljuc, x.kol - 1)} aria-label={x.kol === 1 ? `Ukloni ${x.ime}` : `Manje: ${x.ime}`}><Ikona ime={x.kol === 1 ? 'zatvori' : 'minus'} v={16} /></button>
              <span aria-live="polite">{x.kol}</span>
              <button type="button" onClick={() => mijenjaj(x.kljuc, x.kol + 1)} aria-label={`Još jedan: ${x.ime}`}><Ikona ime="plus" v={16} /></button>
            </div>
          ) : <span className="komada">{x.kol} kom.</span>}
        </li>
      ))}
    </ul>
  )
}

export default function Fioka() {
  const { korpa, kolicina, iznos, broj, otvorena, setOtvorena } = useStanje()
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setOtvorena(false) }, [pathname])
  useEffect(() => {
    const d = ref.current
    if (otvorena && !d.open) d.showModal()
    if (!otvorena && d.open) d.close()
  }, [otvorena])
  return (
    <dialog ref={ref} className="fioka" aria-label="Korpa" onClose={() => setOtvorena(false)} onClick={(e) => { if (e.target === ref.current) setOtvorena(false) }}>
      <div className="fioka-sadrzaj">
        <header>
          <h2>Korpa ({broj})</h2>
          <button type="button" onClick={() => setOtvorena(false)} aria-label="Zatvori korpu"><Ikona ime="zatvori" /></button>
        </header>
        {korpa.length ? (
          <>
            <Stavke stavke={korpa} mijenjaj={kolicina} />
            <footer>
              <p className="red"><span>Međuzbir</span><b>{KM(iznos)}</b></p>
              <Link className="dugme veliko" to="/narudzba" viewTransition onClick={() => setOtvorena(false)}>Naruči <Ikona ime="strelica" /></Link>
              <button type="button" className="veza" onClick={() => setOtvorena(false)}>Nastavi kupovinu</button>
            </footer>
          </>
        ) : (
          <footer>
            <p>Korpa je prazna.</p>
            <Link className="dugme veliko" to="/slozi" viewTransition onClick={() => setOtvorena(false)}>Složite svoj krevet</Link>
          </footer>
        )}
      </div>
    </dialog>
  )
}
