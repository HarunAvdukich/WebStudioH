import { googleRecenzije as g } from '../../recenzije.js'
import { google } from '../../data.js'
import { datum } from '../../brojke.js'
import './google.css'

// Recenzije sa Google profila firme, od riječi do riječi, sa datumom provjere i linkom na profil.
// Na engleskom ide prevod, sa napomenom. Podaci su u src/recenzije.js.
const T = {
  bs: { na: 'na Googleu', stanje: 'Prepisano sa Google profila', link: 'Pročitajte na Googleu', navod: ['„', '“'] },
  en: { na: 'on Google', stanje: 'Translated from Bosnian, from our Google profile on', link: 'Read them on Google', navod: ['“', '”'] },
}
const broj = (jezik) => (jezik === 'en' ? `${g.broj} reviews` : `${g.broj} ${g.broj % 10 >= 2 && g.broj % 10 <= 4 && ![12, 13, 14].includes(g.broj % 100) ? 'recenzije' : 'recenzija'}`)
const ocjena = (jezik) => g.ocjena.toFixed(1).replace('.', jezik === 'en' ? '.' : ',')

export function Zvjezdice() {
  return (
    <svg className="gr-zv" viewBox="0 0 120 22" width="120" height="22" fill="currentColor" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`translate(${i * 24.5} 0)`} d="M11 1.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L11 16.5l-5.8 3.1 1.1-6.5L1.6 8.5l6.5-.9z" />
      ))}
    </svg>
  )
}

// Kratka oznaka: "5,0 na Googleu, 3 recenzije", vodi na profil.
export function GoogleOcjena({ jezik = 'bs', className = '' }) {
  const t = T[jezik]
  return (
    <a className={`gr-oznaka ${className}`} href={google.profil} target="_blank" rel="noopener">
      <Zvjezdice />
      <span><b>{ocjena(jezik)} {t.na}</b> {broj(jezik)}</span>
    </a>
  )
}

export default function GoogleRecenzije({ jezik = 'bs' }) {
  const t = T[jezik]
  return (
    <div className="gr">
      <p className="gr-gore">
        <strong>{ocjena(jezik)}</strong>
        <span>
          <Zvjezdice />
          {t.na}, {broj(jezik)}
        </span>
      </p>
      <ul>
        {g.lista.map((r) => (
          <li key={r.ko}>
            <blockquote>{t.navod[0]}{r[jezik]}{t.navod[1]}</blockquote>
            <cite>{r.ko}</cite>
          </li>
        ))}
      </ul>
      <p className="gr-dno">
        {t.stanje} {datum(g.datum, jezik)} <a href={google.profil} target="_blank" rel="noopener">{t.link}</a>
      </p>
    </div>
  )
}
