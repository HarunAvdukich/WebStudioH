import { useState } from 'react'
import './uzivo.css'

const RADNIH_DANA = 26
const oblik = (n, [jedan, dva, pet]) => (n % 10 === 1 && n % 100 !== 11 ? jedan : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? dva : pet)

// Čista računica iz onoga što posjetilac sam namjesti: poruke puta minute puta radni dani.
export default function Vrijeme({ t, wa }) {
  const [poruka, setPoruka] = useState(20)
  const [minuta, setMinuta] = useState(3)
  const sati = Math.round((poruka * minuta * RADNIH_DANA) / 60)
  const dana = Math.round(sati / 8)
  const tekst = t.poruka.replace('{n}', poruka)
  return (
    <section className="sek bez-vrha" id="vrijeme">
      <div className="okvir vr-mreza">
        <div>
          <h2 className="n2">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
          <label className="vr-klizac">
            <span>{t.dnevno}<b>{poruka}</b></span>
            <input type="range" min="5" max="100" step="5" value={poruka} onChange={(e) => setPoruka(+e.target.value)} />
          </label>
          <label className="vr-klizac">
            <span>{t.minuta}<b>{minuta}</b></span>
            <input type="range" min="1" max="10" value={minuta} onChange={(e) => setMinuta(+e.target.value)} />
          </label>
        </div>
        <div className="vr-zbir">
          <p aria-live="polite"><b>{sati} {oblik(sati, t.sati)}</b> {t.mjesecno}</p>
          {dana > 0 && <p>{t.toJe} {dana} {oblik(dana, t.dani)}.</p>}
          <p className="vr-racun">{t.racun.replace('{dana}', RADNIH_DANA)}</p>
          <a className="dugme zlatno" href={`${wa}?text=${encodeURIComponent(tekst)}`} target="_blank" rel="noopener">{t.dugme}</a>
        </div>
      </div>
    </section>
  )
}
