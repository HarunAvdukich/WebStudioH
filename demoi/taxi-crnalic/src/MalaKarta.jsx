import { useEffect, useMemo, useRef, useState } from 'react'
import { P, glatko, MJESTA, CESTE, putanja, tackeRute, MORE, OTOCI, NERETVA, JEZERO, GRANICE, RELACIJE } from './geo.js'
import { IMENA } from './tekst.js'

// Mala noćna karta: kopno, more, granice i ceste u tonovima noći, ruta zlatna.
const OZNAKE = [
  ['mostar', 'grad', 'd'], ['sarajevo', 'grad', 'd'], ['dubrovnik', 'grad', 'l'], ['split', 'grad', 'd'], ['kotor', 'grad', 'd'],
  ['dubAero', 'aero', 'd'], ['splitAero', 'aero', 'l'], ['sarAero', 'aero', 'l'], ['mostarAero', 'aero', 'l'],
  ['blagaj', 'mjesto', 'd'], ['pocitelj', 'mjesto', 'd'], ['medjugorje', 'mjesto', 'g'], ['kravice', 'mjesto', 'l'],
  ['capljina', 'malo', 'l'], ['metkovic', 'malo', 'l'], ['neum', 'malo', 'l'], ['jablanica', 'malo', 'l'], ['konjic', 'malo', 'd'],
  ['siroki', 'malo', 'l'], ['imotski', 'malo', 'g'], ['stolac', 'malo', 'd'], ['trebinje', 'malo', 'd'], ['hercegNovi', 'malo', 'l'], ['ljubuski', 'malo', 'l'],
]
const CILJEVI = new Map(RELACIJE.filter((r) => !r.tura).map((r) => [r.cilj, r.id]))
const AVION = 'M0 -9 L1.6 -2.5 L9 1.5 L9 3.5 L1.6 1.4 L1.3 6 L3.6 7.8 L3.6 9.3 L0 8.2 L-3.6 9.3 L-3.6 7.8 L-1.3 6 L-1.6 1.4 L-9 3.5 L-9 1.5 L-1.6 -2.5 Z'

function pogled(W, H, ruta) {
  const p = ruta.map(P)
  const xs = p.map((t) => t[0]), ys = p.map((t) => t[1])
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
  const pad = 60
  const bw = Math.max(x1 - x0 + pad * 2, 300), bh = Math.max(y1 - y0 + pad * 2, 230)
  const s = Math.min(W / bw, H / bh, 1.6)
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  return [cx - W / s / 2, cy - H / s / 2, W / s, H / s]
}

const ease = (t) => 1 - Math.pow(2, -10 * t)

export default function MalaKarta({ relacija, obrnuto, onIzaberi, jezik, t, smanjeno }) {
  const okvirRef = useRef(null)
  const [vel, setVel] = useState({ W: 560, H: 400 })
  useEffect(() => {
    const el = okvirRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setVel({ W: Math.max(200, Math.round(e.contentRect.width)), H: Math.max(160, Math.round(e.contentRect.height)) }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const { W, H } = vel
  const imena = IMENA[jezik]
  const ruta = relacija.ruta
  const cilj = useMemo(() => pogled(W, H, tackeRute(ruta)), [W, H, relacija.id])
  const [vb, setVb] = useState(cilj)
  const trenutni = useRef(cilj)
  const putRef = useRef(null)

  useEffect(() => {
    const od = trenutni.current
    if (smanjeno) { trenutni.current = cilj; setVb(cilj); return }
    let raf, start
    const korak = (ts) => {
      if (!start) start = ts
      const k = ease(Math.min(1, (ts - start) / 900))
      const v = od.map((a, i) => a + (cilj[i] - a) * k)
      trenutni.current = v
      setVb(v)
      if (k < 0.999) raf = requestAnimationFrame(korak)
    }
    raf = requestAnimationFrame(korak)
    return () => cancelAnimationFrame(raf)
  }, [cilj, smanjeno])

  // Iscrtavanje prati odabrani smjer vožnje.
  useEffect(() => {
    const el = putRef.current
    if (!el || smanjeno) return
    const L = el.getTotalLength()
    el.style.transition = 'none'
    el.style.strokeDasharray = `${L}`
    el.style.strokeDashoffset = `${L}`
    el.getBoundingClientRect()
    el.style.transition = 'stroke-dashoffset 1500ms cubic-bezier(0.16, 1, 0.3, 1) 200ms'
    el.style.strokeDashoffset = '0'
  }, [relacija.id, obrnuto, smanjeno])

  const s = W / vb[2]
  const px = (n) => n / s
  const d = putanja(obrnuto ? [...ruta].reverse() : ruta)
  const ciljId = relacija.tura ? 'mostar' : relacija.cilj
  const [lijevo, gore, sirina, visina] = cilj

  return (
    <div className="mk" ref={okvirRef}>
      <svg viewBox={vb.map((n) => n.toFixed(2)).join(' ')} preserveAspectRatio="xMidYMid meet" role="group" aria-label={t.karta}>
        <rect x="-2000" y="-2000" width="6000" height="6000" className="mk-kopno" />
        <path d={glatko(MORE, true)} className="mk-more" />
        {OTOCI.map((b, i) => <path key={i} d={glatko(b, true)} className="mk-kopno mk-obala" strokeWidth={px(1)} />)}
        <path d={glatko(MORE, true)} className="mk-obala" fill="none" strokeWidth={px(1)} />
        {GRANICE.map((g, i) => (
          <path key={i} d={glatko(g)} className="mk-granica" fill="none" strokeWidth={px(1)} strokeDasharray={`${px(5)} ${px(4)}`} />
        ))}
        <path d={glatko(NERETVA)} className="mk-rijeka" fill="none" strokeWidth={px(1.6)} strokeLinecap="round" />
        <path d={glatko(JEZERO, true)} className="mk-more mk-obala" strokeWidth={px(1)} />
        {CESTE.map((c, i) => <path key={i} d={putanja(c)} className="mk-cesta" fill="none" strokeWidth={px(1.3)} strokeLinecap="round" strokeLinejoin="round" />)}

        <path d={d} className="mk-ruta-sjaj" fill="none" strokeWidth={px(9)} strokeLinecap="round" strokeLinejoin="round" />
        <path ref={putRef} key={relacija.id} d={d} className="mk-ruta" fill="none" strokeWidth={px(2.6)} strokeLinecap="round" strokeLinejoin="round" />

        <g className="mk-mjesta">
          {OZNAKE.map(([id, vrsta, smjer]) => {
            const naRuti = ruta.includes(id)
            const izabrano = id === ciljId
            if ((vrsta === 'malo' || vrsta === 'mjesto') && !naRuti && !izabrano) return null
            const [x, y] = P(MJESTA[id])
            const rel = x > lijevo && x < lijevo + sirina && y > gore && y < gore + visina ? CILJEVI.get(id) : undefined
            const velicina = vrsta === 'grad' ? 12.5 : 11.5
            const r = vrsta === 'grad' ? 3.4 : 2.6
            const dx = smjer === 'l' ? -px(r + 7) : px(r + 7)
            const dy = smjer === 'g' ? -px(r + 7) : px(velicina * 0.36)
            const klik = rel ? () => onIzaberi(rel) : undefined
            return (
              <g
                key={id}
                className={`mk-mjesto ${vrsta}${rel ? ' moze' : ''}${izabrano ? ' izabrano' : ''}${naRuti ? ' na-ruti' : ''}`}
                onClick={klik}
                onKeyDown={rel ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); klik() } } : undefined}
                tabIndex={rel ? 0 : undefined}
                role={rel ? 'button' : undefined}
                aria-label={rel ? imena[id] : undefined}
                aria-pressed={rel ? izabrano : undefined}
              >
                {rel && <circle cx={x} cy={y} r={px(16)} fill="transparent" className="mk-pogodak" strokeWidth={px(2)} />}
                {vrsta === 'aero' ? (
                  <path d={AVION} transform={`translate(${x} ${y}) scale(${px(0.82)})`} className="mk-avion" />
                ) : (
                  <circle cx={x} cy={y} r={px(r)} className="mk-tocka" />
                )}
                <text x={x + dx} y={y + dy} fontSize={px(velicina)} textAnchor={smjer === 'l' ? 'end' : smjer === 'g' ? 'middle' : 'start'} strokeWidth={px(3)}>
                  {imena[id]}
                </text>
              </g>
            )
          })}
        </g>

        {relacija.vanKarte && (() => {
          const [x, y] = P(MJESTA.zagrebSmjer)
          return (
            <g className="mk-van">
              <path d={`M${x} ${y} l${px(-22)} ${px(-22)} m0 ${px(11)} v${px(-11)} h${px(11)}`} strokeWidth={px(1.8)} fill="none" />
              <text x={x - px(26)} y={y - px(28)} fontSize={px(12.5)} textAnchor="end" strokeWidth={px(3)}>Zagreb</text>
            </g>
          )
        })()}
      </svg>
    </div>
  )
}
