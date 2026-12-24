import { useEffect, useState } from 'react'
import './ponuda.css'
import { OSNOVA, cijena, km, kolicina, kratko, ucitajKatalog, katalogOdmah } from './podaci'
import { wa } from './firma'
import { linkNekretnine } from './put'
import { Kartica } from './Kartica'
import { useSacuvane } from './sacuvane'

// Spisak kupca na jednom mjestu: jedan klik ga pošalje agenciji ili ukućanima.
export default function StranaSacuvane() {
  const [k, setK] = useState(katalogOdmah)
  const [greska, setGreska] = useState(false)
  const ids = useSacuvane()
  useEffect(() => { document.title = 'Sačuvane nekretnine | Emporium Nekretnine' }, [])
  useEffect(() => { if (!k) ucitajKatalog().then(setK, () => setGreska(true)) }, [k])
  // Nekretnina koja više nije u ponudi ispadne sa spiska.
  const l = k ? ids.map((i) => k.find((x) => x.id === i)).filter(Boolean) : null
  const red = (l || []).map((x, i) => `${i + 1}. ${kratko(x)}${x.e ? `, ID ${x.e}` : ''}, ${cijena(x)}\n${location.origin}${linkNekretnine(x)}`).join('\n\n')
  const jedna = l?.length === 1
  return (
    <div className="strana-ponuda sacuvane">
      <div className="ponuda-glava">
        <div className="broj-rez">
          <h1>Sačuvane nekretnine</h1>
          {l?.length > 0 && <p>{kolicina(l.length, 'sve')}{l.length > 1 && l.every((x) => x.c && x.a === 'prodaja') ? `, od ${km(Math.min(...l.map((x) => x.c)))} do ${km(Math.max(...l.map((x) => x.c)))}` : ''}. Spisak ostaje u ovom pregledniku.</p>}
        </div>
        {l?.length > 0 && (
          <div className="sac-d">
            <a className="dugme pun" href={wa(`Dobar dan, ${jedna ? 'zanima me ova nekretnina. Kad je mogu pogledati?' : 'zanimaju me ove nekretnine. Kad ih mogu pogledati?'}\n\n${red}`)} target="_blank" rel="noopener">Zakažite obilazak</a>
            <a className="dugme obris" href={`https://wa.me/?text=${encodeURIComponent(`${jedna ? 'Pogledaj ovu nekretninu' : 'Pogledaj ove nekretnine'}:\n\n${red}`)}`} target="_blank" rel="noopener">Pošaljite nekome</a>
          </div>
        )}
      </div>
      {greska && <p className="prazno">Ponuda se nije učitala. Provjerite internet i osvježite stranicu.</p>}
      {l?.length > 0 && <div className="mreza">{l.map((x, i) => <Kartica key={x.id} x={x} zurno={i < 3} prst />)}</div>}
      {l?.length === 0 && (
        <div className="prazno">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#z-srce" /></svg>
          <p>Još niste sačuvali nijednu. Pritisnite srce na oglasu koji Vam se sviđa i naći ćete ga ovdje.</p>
          <a className="dugme pun" href={`${OSNOVA}/nekretnine`}>Pogledajte ponudu</a>
        </div>
      )}
    </div>
  )
}
