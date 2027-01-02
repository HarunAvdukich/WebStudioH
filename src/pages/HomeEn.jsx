import Seo from '../components/Seo.jsx'
import Naslovna from '../components/naslovna/Naslovna.jsx'
import * as english from '../pocetna.en.js'
import * as naslovna from '../naslovna.en.js'
import { VERZIJE_POCETNE } from './Home.jsx'

// Engleska početna (od 27. 12. 2026): ista stranica kao bosanska, tekst iz naslovna.en.js.
// Naslov i opis za Google su i dalje u pocetna.en.js.
export default function HomeEn() {
  return (
    <>
      <Seo path="/en" punNaslov={english.seo.naslov} description={english.seo.opis} kartica={english.kartica} image="/og/en.jpg" jezik="en" verzije={VERZIJE_POCETNE} />
      <Naslovna t={naslovna} />
    </>
  )
}
