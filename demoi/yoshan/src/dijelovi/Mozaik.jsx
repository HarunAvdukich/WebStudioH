import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { slika, artikala } from '../podaci.js'
import { smanjeno } from '../pokret.js'
import { Strelica } from '../ikone.jsx'

const PLOCICE = [
  { o: 'nadzor', vr: ['kamere', 'snimaci'] },
  { o: 'mobiteli', vr: ['mobiteli', 'satovi'] },
  { o: 'racunari', vr: ['laptopi', 'rmonitori'] },
  { o: 'tv', vr: ['tvovi', 'zvucnici'] },
  { o: 'dom', vr: ['kuhinja', 'klima', 'ciscenje'] },
  { o: 'pristup', vr: ['interfoni', 'pristup'] },
]

// Mozaik odjela: svaka pločica ima svoju boju, a artikal u njoj se povremeno mijenja.
export default function Mozaik({ k }) {
  const plocice = useMemo(() => PLOCICE.map((c, i) => {
    const odjel = k.odjeli.find((o) => o.s === c.o)
    const slike = c.vr.flatMap((v) => k.artikli.filter((a) => a.vr === v && a.img).slice(0, 6)).slice(0, 5)
    return { ...c, i, odjel, slike }
  }), [k])
  const [korak, setKorak] = useState(0)
  useEffect(() => {
    if (smanjeno()) return
    const t = setInterval(() => setKorak((x) => x + 1), 3600)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="zid" role="group" aria-label="Odjeli prodavnice">
      {plocice.map((c) => {
        const a = c.slike[(korak + c.i * 2) % Math.max(1, c.slike.length)]
        return (
          <Link key={c.o} to={`/katalog?odjel=${c.o}`} className="kanal" style={{ '--i': c.i }}>
            {a && <img key={a.id} className="feed" src={slika(a.img, true)} alt="" width="320" height="240" loading={c.i < 2 ? 'eager' : 'lazy'} decoding="async" />}
            <span className="kanal-ime"><span><strong>{c.odjel.n}</strong><small>{artikala(c.odjel.broj)}</small></span><Strelica /></span>
          </Link>
        )
      })}
    </div>
  )
}
