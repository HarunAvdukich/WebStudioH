import { ZnakPutanje } from '../pocetna/Znak.jsx'
import { LOGO_SIRINA, LOGO_VISINA } from '../pocetna/motor.js'

// Znak sa imenom za zaglavlje i podnožje. Naziv za čitač ekrana daje link oko njega.
export default function Logo() {
  return (
    <svg viewBox={`0 0 ${LOGO_SIRINA} ${LOGO_VISINA}`} aria-hidden="true">
      <ZnakPutanje />
    </svg>
  )
}
