import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGaraza } from '../garaza.jsx'
import BiracVozila from './BiracVozila.jsx'
import { Zatvori } from '../ikone.jsx'

export default function ListicVozila() {
  const g = useGaraza()
  const ref = useRef(null)
  const idi = useNavigate()
  useEffect(() => {
    const d = ref.current
    if (g.otvoren && !d.open) d.showModal()
    if (!g.otvoren && d.open) d.close()
  }, [g.otvoren])
  return (
    <dialog ref={ref} className="listic" onClose={() => g.setOtvoren(false)} onClick={(e) => { if (e.target === ref.current) g.setOtvoren(false) }} aria-label="Moj skuter">
      <div className="listic-u">
        <header><h2>Šta vozite?</h2><button onClick={() => g.setOtvoren(false)} aria-label="Zatvori"><Zatvori /></button></header>
        <p>Izaberite marku i model, pa shop pokazuje samo dijelove koji mu odgovaraju. Izbor se pamti dok ga ne uklonite.</p>
        <BiracVozila key={g.otvoren} onGotovo={() => { g.setOtvoren(false); idi('/katalog') }} />
        {g.vm && <button className="ukloni-v" onClick={() => { g.ocisti(); g.setOtvoren(false) }}>Ukloni izbor ({g.ime})</button>}
      </div>
    </dialog>
  )
}
