import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { slika, artikala } from '../podaci.js'
import { smanjeno } from '../pokret.js'

const pad = (n) => String(n).padStart(2, '0')
function Vrijeme() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i) }, [])
  return <time className="tc" dateTime={t.toISOString()}>{pad(t.getDate())}.{pad(t.getMonth() + 1)}.{t.getFullYear()} {pad(t.getHours())}:{pad(t.getMinutes())}:{pad(t.getSeconds())}</time>
}

const KANALI = [
  { o: 'nadzor', vr: ['kamere', 'snimaci'] },
  { o: 'pristup', vr: ['pristup', 'interfoni'] },
  { o: 'alarmi', vr: ['alarmi', 'ozvucenje'] },
  { o: 'mobiteli', vr: ['mobiteli'] },
  { o: 'racunari', vr: ['laptopi', 'rmonitori'] },
  { o: 'tv', vr: ['tvovi', 'zvucnici'] },
]

// Zid od šest "kamera": svaka prikazuje jedan odjel, a slika se povremeno mijenja.
export default function ZidKamera({ k }) {
  const kanali = useMemo(() => KANALI.map((c, i) => {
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
      {kanali.map((c) => {
        const a = c.slike[(korak + c.i * 2) % Math.max(1, c.slike.length)]
        return (
          <Link key={c.o} to={`/katalog?odjel=${c.o}`} className="kanal" style={{ '--i': c.i }}>
            <span className="signal" aria-hidden="true" />
            {a && <img key={a.id} className="feed" src={slika(a.img, true)} alt="" width="320" height="240" loading={c.i < 2 ? 'eager' : 'lazy'} decoding="async" />}
            <span className="hud gore"><b>CAM {pad(c.i + 1)}</b><span className="rec"><i />REC</span></span>
            <span className="hud dolje"><span><strong>{c.odjel.n}</strong><small>{artikala(c.odjel.broj)}</small></span>{c.i === 0 ? <Vrijeme /> : null}</span>
            <span className="okvir" aria-hidden="true" />
          </Link>
        )
      })}
    </div>
  )
}
