import { Link, useLocation } from 'react-router-dom'
import { useOkvir } from '../../lib/useOkvir.js'

// Prekidač BS / EN: ista stranica na drugom jeziku, a gdje je nema, početna tog jezika.
export default function Jezik() {
  const { pathname } = useLocation()
  const { jezik, okvir, drugaVerzija } = useOkvir()
  return (
    <div className="ok-jezik" role="group" aria-label={okvir.jezik}>
      {['bs', 'en'].map((kod) => {
        const ovaj = kod === jezik
        return (
          <Link key={kod} to={ovaj ? pathname : drugaVerzija} hrefLang={kod} lang={kod} aria-current={ovaj ? 'true' : undefined} aria-label={okvir.jezici[kod]}>
            {kod.toUpperCase()}
          </Link>
        )
      })}
    </div>
  )
}
