import { BAZA } from '../podaci.js'

// Njihov pravi logo (znak sa slova NP). Bijela pozadina logotipa je dio njega, pa u podnožju stoji na bijeloj ploči.
export default function Znak() {
  return <span className="znak"><img src={BAZA + 'slike/logo-znak.webp'} alt="NP Originali Nino" /></span>
}
