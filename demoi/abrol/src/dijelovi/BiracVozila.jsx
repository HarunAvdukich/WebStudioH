import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKatalog, odgovara, broj } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'

// Marka -> model, pa "Prikaži dijelove". Izbor se pamti kao "moje vozilo".
export default function BiracVozila({ id = 'bv', kompaktno = false, ostani = false, onIzbor }) {
  const k = useKatalog()
  const { voz, setVoz } = useVozilo()
  const nav = useNavigate()
  const [m, setM] = useState(voz?.m || '')
  const [mo, setMo] = useState(voz?.mo || '')
  useEffect(() => { setM(voz?.m || ''); setMo(voz?.mo || '') }, [voz?.m, voz?.mo])

  const marka = k?.marka[m]
  const n = k && m ? k.artikli.filter((a) => { const o = odgovara(a, { m, mo }); return o === 'da' || o === 'marka' || o === 'sva' }).length : 0

  function posalji(e) {
    e.preventDefault()
    if (!m) { document.getElementById(id + '-m')?.focus(); return }
    setVoz({ m, mo })
    onIzbor?.()
    if (!ostani) nav('/dijelovi')
  }

  return (
    <form className={'birac' + (kompaktno ? ' kompaktno' : '')} onSubmit={posalji}>
      <div className="birac-polje">
        <label htmlFor={id + '-m'}><span className="korak">1</span> Marka</label>
        <select id={id + '-m'} value={m} onChange={(e) => { setM(e.target.value); setMo('') }}>
          <option value="">Izaberite</option>
          {k?.marke.map((x) => <option key={x.s} value={x.s}>{x.n} ({x.broj})</option>)}
        </select>
      </div>
      <div className="birac-polje">
        <label htmlFor={id + '-mo'}><span className="korak">2</span> Model</label>
        <select id={id + '-mo'} value={mo} onChange={(e) => setMo(e.target.value)} disabled={!marka}>
          <option value="">{marka ? 'Svi modeli' : 'Prvo marka'}</option>
          {marka?.modeli.map((x) => <option key={x.n} value={x.n}>{x.n} ({x.b})</option>)}
        </select>
      </div>
      <button className="dugme dugme-crveno birac-dugme" type="submit">
        <Ikona ime="trazi" vel={19} />
        <span>{m ? `Prikaži ${broj(n, 'dio', 'dijela', 'dijelova')}` : 'Prikaži dijelove'}</span>
      </button>
    </form>
  )
}
