// Kako izgleda podsjetnik koji vlasnik dobije na WhatsApp (prikaz, ništa se ne šalje).
import { AMBULANTA, datumLijepo, dativ } from '../podaci.js'
import { Znak } from '../ikone.jsx'

export default function PorukaPodsjetnik({ vlasnik = 'Ana', ljubimac = 'Bobi', vakcina = 'godišnja vakcina', datum, termin = '09:20' }) {
  const kad = datum ? datumLijepo(datum) : '12. decembra'
  return (
    <figure className="poruka" aria-label="Primjer podsjetnika na WhatsApp">
      <div className="poruka__vrh">
        <Znak velicina={30} natpis={false} />
        <div><b>Vetanova</b><small>poslovni račun</small></div>
      </div>
      <div className="poruka__tijelo">
        <p className="poruka__balon">
          Dobar dan, {vlasnik}! 🐾 {dativ(ljubimac)} ističe {vakcina.charAt(0).toLowerCase() + vakcina.slice(1)} {kad}.
          Imamo slobodan termin u {termin}. Odgovorite <b>DA</b> i upisaćemo Vas, ili izaberite drugi termin:
          <span className="poruka__link">hunar.ba/demo-vetanova/zakazivanje</span>
          <span className="poruka__vrijeme">08:00</span>
        </p>
        <p className="poruka__balon poruka__balon--moj">DA 👍<span className="poruka__vrijeme">08:14 ✓✓</span></p>
        <p className="poruka__balon">Upisani ste. Vidimo se {kad} u {termin}. Dežurni telefon: {AMBULANTA.telefon}<span className="poruka__vrijeme">08:14</span></p>
      </div>
      <figcaption className="sr">Ambulanta šalje podsjetnik sedam dana prije, vlasnik potvrdi jednom riječju.</figcaption>
    </figure>
  )
}
