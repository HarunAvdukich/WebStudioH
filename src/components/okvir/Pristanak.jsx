import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useOkvir } from '../../lib/useOkvir.js'
import { trebaPitati, pokreniPiksel, odluci, pratiStranicu } from '../../lib/metaPiksel.js'

// Traka za pristanak na Meta piksel. Vidi je samo posjetilac sa Meta reklame, dok ne odluči
// (src/lib/metaPiksel.js). Bez odluke piksel se ne učitava.
export default function Pristanak() {
  const { pathname } = useLocation()
  const [vidljiva, setVidljiva] = useState(false)
  const t = useOkvir().okvir.pristanak

  useEffect(() => {
    pokreniPiksel()
    setVidljiva(trebaPitati())
  }, [])
  useEffect(() => pratiStranicu(), [pathname])

  if (!vidljiva) return null
  const izaberi = (da) => {
    odluci(da)
    setVidljiva(false)
  }
  return (
    <div className="ok-pristanak" role="region" aria-label={t.oznaka}>
      <p>
        {t.tekst}{' '}
        <Link to={t.put} data-bez-zavjese>
          {t.vise}
        </Link>
      </p>
      <div className="ok-pristanak__dugmad">
        <button type="button" className="ok-pristanak__da" onClick={() => izaberi(true)}>
          {t.da}
        </button>
        <button type="button" className="ok-pristanak__ne" onClick={() => izaberi(false)}>
          {t.ne}
        </button>
      </div>
    </div>
  )
}
