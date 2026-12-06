import { useEffect, useMemo, useRef, useState } from 'react'
import { P, glatko, MJESTA, CESTE, putanja, tackeRute, MORE, OTOCI, BRDA, PLANINE, NIZIJE, NERETVA, JEZERO, PRITOKE, GRANICE, RELACIJE } from './geo.js'
import { IMENA } from './tekst.js'

// Mjesta sa oznakom na karti: [id, vrsta, smjer natpisa].
const OZNAKE = [
  ['mostar', 'grad', 'd'], ['sarajevo', 'grad', 'd'], ['dubrovnik', 'grad', 'l'], ['split', 'grad', 'd'],
  ['kotor', 'grad', 'd'], ['dubAero', 'aero', 'd'], ['splitAero', 'aero', 'l'], ['sarAero', 'aero', 'l'], ['mostarAero', 'aero', 'l'],
  ['blagaj', 'mjesto', 'd'], ['pocitelj', 'mjesto', 'd'], ['medjugorje', 'mjesto', 'g'], ['kravice', 'mjesto', 'l'],
  ['capljina', 'malo', 'l'], ['metkovic', 'malo', 'l'], ['neum', 'malo', 'l'], ['jablanica', 'malo', 'l'], ['konjic', 'malo', 'd'],
  ['siroki', 'malo', 'l'], ['imotski', 'malo', 'g'], ['stolac', 'malo', 'd'], ['trebinje', 'malo', 'd'], ['hercegNovi', 'malo', 'l'], ['ljubuski', 'malo', 'l'],
]
const CILJEVI = new Map(RELACIJE.filter((r) => !r.tura).map((r) => [r.cilj, r.id]))

const AVION = 'M0 -9 L1.6 -2.5 L9 1.5 L9 3.5 L1.6 1.4 L1.3 6 L3.6 7.8 L3.6 9.3 L0 8.2 L-3.6 9.3 L-3.6 7.8 L-1.3 6 L-1.6 1.4 L-9 3.5 L-9 1.5 L-1.6 -2.5 Z'

const bbox = (tacke) => {
  const p = tacke.map(P)
  const xs = p.map((t) => t[0]), ys = p.map((t) => t[1])
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
}

// Koji dio mape (viewBox) staje u slobodni pravougaonik ekrana.
function pogled(W, H, okvir, ruta) {
  const [x0, y0, x1, y1] = bbox(ruta)
  const pad = 70
  const minW = 420, minH = 320
  let bw = Math.max(x1 - x0 + pad * 2, minW), bh = Math.max(y1 - y0 + pad * 2, minH)
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const fw = okvir.x1 - okvir.x0, fh = okvir.y1 - okvir.y0
  const s = Math.min(fw / bw, fh / bh, 1.25)
  const sx = (okvir.x0 + okvir.x1) / 2, sy = (okvir.y0 + okvir.y1) / 2
  return [cx - sx / s, cy - sy / s, W / s, H / s]
}

const ease = (t) => 1 - Math.pow(2, -10 * t)

export default function Karta({ W, H, okvir, relacija, onIzaberi, jezik, t, smanjeno }) {
  const imena = IMENA[jezik]
  const ruta = relacija.ruta
  const cilj = useMemo(() => pogled(W, H, okvir, tackeRute(ruta)), [W, H, okvir.x0, okvir.y0, okvir.x1, okvir.y1, relacija.id])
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

  // Ruta se iscrta kao crvena cesta, od Mostara prema cilju.
  useEffect(() => {
    const el = putRef.current
    if (!el || smanjeno) return
    const L = el.getTotalLength()
    el.style.transition = 'none'
    el.style.strokeDasharray = `${L}`
    el.style.strokeDashoffset = `${L}`
    el.getBoundingClientRect()
    el.style.transition = 'stroke-dashoffset 1400ms cubic-bezier(0.16, 1, 0.3, 1) 250ms'
    el.style.strokeDashoffset = '0'
  }, [relacija.id, smanjeno])

  const s = W / vb[2] // piksela po jedinici karte
  const px = (n) => n / s
  const d = putanja(ruta)
  const sredina = tackeRute(ruta)[Math.floor(ruta.length / 2)]
  const [mx, my] = P(sredina)
  const ciljId = relacija.tura ? 'mostar' : relacija.cilj

  return (
    <svg className="karta" viewBox={vb.map((n) => n.toFixed(2)).join(' ')} preserveAspectRatio="xMidYMid meet" role="img" aria-label={t.karta}>
      <defs>
        <pattern id="srafura" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <path d="M0 5h6" stroke="#8e6a3c" strokeWidth="1.1" strokeLinecap="round" />
        </pattern>
        <pattern id="valovi" width="26" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 8q6.5-5 13 0t13 0" fill="none" stroke="#7fb3d8" strokeWidth="0.9" />
        </pattern>
      </defs>
      <rect x="-2000" y="-2000" width="6000" height="6000" fill="var(--nizina)" />
      {BRDA.map((b, i) => <path key={i} d={glatko(b, true)} fill="var(--brda)" />)}
      {NIZIJE.map((b, i) => <path key={i} d={glatko(b, true)} fill="var(--nizina)" />)}
      {PLANINE.map((b, i) => (
        <g key={i}><path d={glatko(b, true)} fill="var(--planine)" /><path d={glatko(b, true)} fill="url(#srafura)" opacity="0.55" /></g>
      ))}
      <path d={glatko(MORE, true)} fill="var(--more)" />
      <path d={glatko(MORE, true)} fill="url(#valovi)" opacity="0.5" />
      {OTOCI.map((b, i) => <path key={i} d={glatko(b, true)} fill="var(--nizina)" stroke="#5f93bb" strokeWidth={px(1)} />)}
      <path d={glatko(MORE, true)} fill="none" stroke="#5f93bb" strokeWidth={px(1.2)} />

      {GRANICE.map((g, i) => (
        <path key={i} d={glatko(g)} fill="none" stroke="#6b4f86" strokeWidth={px(2)} strokeDasharray={`${px(9)} ${px(4)} ${px(1.5)} ${px(4)}`} opacity="0.8" />
      ))}

      <path d={glatko(NERETVA)} fill="none" stroke="var(--voda)" strokeWidth={px(3.2)} strokeLinecap="round" />
      {PRITOKE.map((p, i) => <path key={i} d={glatko(p)} fill="none" stroke="var(--voda)" strokeWidth={px(1.8)} />)}
      <path d={glatko(JEZERO, true)} fill="var(--more)" stroke="var(--voda)" strokeWidth={px(1)} />

      {CESTE.map((c, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={putanja(c)} stroke="var(--tinta)" strokeWidth={px(5.5)} />
          <path d={putanja(c)} stroke="var(--cesta)" strokeWidth={px(3.4)} />
        </g>
      ))}

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke="var(--tinta)" strokeWidth={px(11)} opacity="0.9" />
        <path d={d} stroke="var(--cesta)" strokeWidth={px(9)} />
        <path ref={putRef} key={relacija.id} d={d} stroke="var(--ruta)" strokeWidth={px(6)} />
      </g>

      <g className="karta-tekst" fontSize={px(13)}>
        <text x={P([43.03, 18.62])[0]} y={P([43.03, 18.62])[1]} className="zemlja" fontSize={px(17)} letterSpacing={px(6)}>{t.zemlje.bih}</text>
        <text x={P([43.86, 16.3])[0]} y={P([43.86, 16.3])[1]} className="zemlja" fontSize={px(17)} letterSpacing={px(6)}>{t.zemlje.hr}</text>
        <text x={P([42.6, 18.86])[0]} y={P([42.6, 18.86])[1]} className="zemlja" fontSize={px(15)} letterSpacing={px(5)}>{t.zemlje.me}</text>
        <text x={P([42.5, 17.15])[0]} y={P([42.5, 17.15])[1]} className="voda more-ime" fontSize={px(22)} letterSpacing={px(3)}>{t.voda.more}</text>
        <text transform={`translate(${P([43.5, 17.835])[0]} ${P([43.5, 17.835])[1]}) rotate(84)`} className="voda" fontSize={px(14)}>{t.voda.neretva}</text>
        <text transform={`translate(${P([43.19, 17.79])[0]} ${P([43.19, 17.79])[1]}) rotate(52)`} className="voda" fontSize={px(13)}>{t.voda.neretva}</text>
      </g>

      <g className="mjesta">
        {OZNAKE.map(([id, vrsta, smjer]) => {
          const [x, y] = P(MJESTA[id])
          const rel = CILJEVI.get(id)
          const izabrano = id === ciljId
          const vel = vrsta === 'grad' ? 15 : vrsta === 'mjesto' ? 13.5 : vrsta === 'aero' ? 12.5 : 11.5
          const r = vrsta === 'grad' ? 7 : vrsta === 'malo' ? 3.6 : 5
          const dx = smjer === 'l' ? -px(r + 6) : px(r + 6)
          const dy = smjer === 'g' ? -px(r + 6) : px(vel * 0.35)
          const klik = rel ? () => onIzaberi(rel) : undefined
          const naRuti = ruta.includes(id)
          const natpis = vrsta !== 'malo' || naRuti || s >= 0.85
          return (
            <g
              key={id}
              className={`mjesto ${vrsta}${rel ? ' moze' : ''}${izabrano ? ' izabrano' : ''}`}
              onClick={klik}
              onKeyDown={rel ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); klik() } } : undefined}
              tabIndex={rel ? 0 : undefined}
              role={rel ? 'button' : undefined}
              aria-label={rel ? imena[id] : undefined}
              aria-pressed={rel ? izabrano : undefined}
            >
              {rel && <circle cx={x} cy={y} r={px(18)} fill="transparent" />}
              {vrsta === 'aero' ? (
                <g transform={`translate(${x} ${y}) scale(${px(1)})`}>
                  <circle r="11" className="aero-krug" />
                  <path d={AVION} className="aero-avion" />
                </g>
              ) : vrsta === 'grad' ? (
                <g><circle cx={x} cy={y} r={px(r)} className="tocka" strokeWidth={px(2.2)} /><circle cx={x} cy={y} r={px(r - 3.4)} className="jezgro" /></g>
              ) : (
                <circle cx={x} cy={y} r={px(r)} className="tocka" strokeWidth={px(1.8)} />
              )}
              {natpis && <text x={x + dx} y={y + dy} fontSize={px(vel)} textAnchor={smjer === 'l' ? 'end' : smjer === 'g' ? 'middle' : 'start'} strokeWidth={px(3.5)}>
                {vrsta === 'grad' ? imena[id].toUpperCase() : imena[id]}
              </text>}
            </g>
          )
        })}
      </g>

      {relacija.vanKarte && (() => {
        const [x, y] = P(MJESTA.zagrebSmjer)
        return (
          <g className="van-karte">
            <path d={`M${x} ${y} l${px(-26)} ${px(-26)} m0 ${px(14)} v${px(-14)} h${px(14)}`} stroke="var(--ruta)" strokeWidth={px(3)} fill="none" />
            <text x={x - px(30)} y={y - px(34)} fontSize={px(15)} textAnchor="end" strokeWidth={px(3.5)}>Zagreb {relacija.km} km</text>
          </g>
        )
      })()}

      <g className="km-oznaka" transform={`translate(${mx} ${my})`}>
        <rect x={px(-30)} y={px(-15)} width={px(60)} height={px(26)} rx={px(2)} strokeWidth={px(1.5)} />
        <text y={px(4)} fontSize={px(15)} textAnchor="middle">{relacija.km} km</text>
      </g>
    </svg>
  )
}
