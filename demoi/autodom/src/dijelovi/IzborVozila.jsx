import { useMemo } from 'react'
import { popisVozila, odgovara, dijelova } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'

export default function IzborVozila({ k, dugme, onPrikazi }) {
  const { vozilo, setVozilo } = useVozilo()
  const p = useMemo(() => (k ? popisVozila(k, vozilo.marka, vozilo.model) : { marke: [], modeli: [], godine: [] }), [k, vozilo.marka, vozilo.model])
  const n = useMemo(() => (k && vozilo.marka ? k.artikli.filter((a) => odgovara(a, vozilo)).length : 0), [k, vozilo])
  const polje = (ime, vrijednost, opcije, novo, prazno, iskljuceno) => (
    <label>
      <span>{ime}</span>
      <select value={vrijednost || ''} onChange={(e) => novo(e.target.value)} disabled={iskljuceno}>
        <option value="">{prazno}</option>
        {opcije.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  )
  return (
    <form className="vozilo" onSubmit={(e) => { e.preventDefault(); onPrikazi?.() }}>
      {polje('Marka', vozilo.marka, p.marke.map((m) => [m, k.marke[m]]), (v) => setVozilo(v ? { marka: v } : {}), 'Sve marke', !k)}
      {polje('Model', vozilo.model, p.modeli.map((m) => [m, m]), (v) => setVozilo({ marka: vozilo.marka, model: v || undefined }), 'Svi modeli', !vozilo.marka)}
      {polje('Godište', vozilo.god, p.godine.map((g) => [g, g]), (v) => setVozilo({ ...vozilo, god: v || undefined }), 'Sva godišta', !vozilo.marka)}
      {dugme && <button className="dugme tamno" type="submit">{vozilo.marka ? `Prikaži ${dijelova(n)}` : 'Prikaži sve dijelove'}</button>}
      {!dugme && vozilo.marka && <button className="tekst" type="button" onClick={() => setVozilo({})}>Ukloni vozilo</button>}
    </form>
  )
}
