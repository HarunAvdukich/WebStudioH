import { Link } from 'react-router-dom'
import DvaTelefona from './DvaTelefona.jsx'

// Isti artikal u trgovini i na OLX-u, sa stvarnim vremenom iz testa. Snimci su sa mrt.ba
// (29. 9. 2026), a 14 sekundi je izmjereno na snimku sa stranice /olx.
const TEL = [
  { src: '/radovi/mrt-artikal.webp', alt: 'Kosilica Stiga Combi 53 SQ na mrt.ba po cijeni od 799 KM, sa dugmetom za korpu', ime: 'Web shop' },
  { src: '/radovi/mrt-olx.webp', alt: 'Ista kosilica kao OLX oglas po cijeni od 799 KM', ime: 'OLX oglas' },
]

export default function VezaSaOlxom() {
  return (
    <DvaTelefona tel={TEL} spoj="14 s">
      mrt.ba, test 6. 10. 2026: nova cijena iz shopa na OLX-u je za 14 sekundi.{' '}
      <Link to="/olx">Pogledajte snimak</Link>
    </DvaTelefona>
  )
}
