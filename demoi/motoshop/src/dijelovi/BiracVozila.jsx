import { useState } from 'react'
import { useKatalog } from '../podaci.js'
import { useGaraza } from '../garaza.jsx'
import { Strelica } from '../ikone.jsx'

// Dva izbora: marka, pa model. Bez izabranog modela važe svi modeli marke.
export default function BiracVozila({ onGotovo, tamno, dugme = 'Pokaži dijelove' }) {
  const k = useKatalog()
  const g = useGaraza()
  const [vm, setVm] = useState(g.vm)
  const [mo, setMo] = useState(g.mo)
  const marka = k?.marke.get(vm)
  const potvrdi = (e) => { e.preventDefault(); g.postavi(vm, mo); onGotovo?.(vm, mo) }
  return (
    <form className={tamno ? 'birac tamno' : 'birac'} onSubmit={potvrdi}>
      <label>
        <span>Marka</span>
        <select value={vm} onChange={(e) => { setVm(e.target.value); setMo('') }} disabled={!k}>
          <option value="">Sve marke</option>
          {k?.vozila.map((v) => <option key={v.s} value={v.s}>{v.n} ({v.b})</option>)}
        </select>
      </label>
      <label>
        <span>Model</span>
        <select value={mo} onChange={(e) => setMo(e.target.value)} disabled={!marka || !marka.m.length}>
          <option value="">{marka?.m.length ? 'Svi modeli' : vm ? 'Nema posebnih modela' : 'Prvo izaberite marku'}</option>
          {marka?.m.map((m) => <option key={m.s} value={m.s}>{m.n} ({m.b})</option>)}
        </select>
      </label>
      <button className="dugme zuto" type="submit" disabled={!k}>{vm ? dugme : 'Cijeli katalog'} <Strelica /></button>
    </form>
  )
}
