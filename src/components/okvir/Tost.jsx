import { useEffect, useState } from 'react'
import { slusajTost } from '../../lib/tost.js'

// Potvrda na dnu ekrana. Stoji u stranici i dok je prazna, da je čitač ekrana pročita.
export default function Tost() {
  const [stanje, setStanje] = useState({ tekst: '', vidljiv: false })
  useEffect(() => {
    let tajmer = 0
    const prekini = slusajTost(({ tekst, trajanje }) => {
      clearTimeout(tajmer)
      setStanje({ tekst, vidljiv: true })
      tajmer = setTimeout(() => setStanje((s) => ({ ...s, vidljiv: false })), trajanje)
    })
    return () => {
      prekini()
      clearTimeout(tajmer)
    }
  }, [])
  return <div className={`ok-tost${stanje.vidljiv ? ' je-vidljiv' : ''}`} role="status" aria-live="polite">{stanje.tekst}</div>
}
