// Bok gume sa oznakom dimenzije, kao što piše na pravoj gumi.
// Izabrani dio oznake (širina, visina, promjer) svijetli, a guma se okrene
// jednom kad se dimenzija promijeni. Broj rupa na felgi prati raspon šarafa.
import { useId } from 'react'

const C = 300
const tacka = (r, ug) => [C + r * Math.cos((ug * Math.PI) / 180), C + r * Math.sin((ug * Math.PI) / 180)]
function luk(r, od, do_, smjer = 1) {
  const [x1, y1] = tacka(r, od), [x2, y2] = tacka(r, do_)
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 ${smjer} ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

export default function Bok({ g, tekst, aktivno = null, rupe = 5, okret = 0, natpis = 'AUTO BEČAREVIĆ · GRAČANICA', prazno = false, className = '' }) {
  const id = useId().replace(/:/g, '')
  const dijelovi = tekst || [
    ['sir', String(g.sir)], ['', '/'], ['vis', String(g.vis)], ['', ' R'], ['pr', String(g.pr)],
    ...(g.li ? [['', ' '], ['li', `${g.li}${g.si || ''}`]] : []),
  ]
  const zubi = Array.from({ length: 64 }, (_, i) => i * (360 / 64))
  const krakovi = Array.from({ length: 5 }, (_, i) => i * 72)
  const rupice = Array.from({ length: rupe }, (_, i) => i * (360 / rupe) - 90)
  return (
    <svg className={'bok ' + className + (prazno ? ' bok-prazno' : '')} viewBox="0 0 600 600" role="img"
      aria-label={'Bok gume, oznaka ' + (tekst || []).map((x) => x[1]).join('') + (tekst ? '' : `${g.sir}/${g.vis} R${g.pr}${g.li ? ' ' + g.li + (g.si || '') : ''}`)}>
      <defs>
        <radialGradient id={id + 'r'} cx="50%" cy="50%" r="50%">
          <stop offset="62%" stopColor="#1a1c1f" />
          <stop offset="80%" stopColor="#2b2e33" />
          <stop offset="93%" stopColor="#1d1f22" />
          <stop offset="100%" stopColor="#111214" />
        </radialGradient>
        <linearGradient id={id + 'f'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f2" />
          <stop offset=".45" stopColor="#a9aeb5" />
          <stop offset=".55" stopColor="#c9cdd2" />
          <stop offset="1" stopColor="#6d7279" />
        </linearGradient>
        <radialGradient id={id + 'h'} cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#5b6067" />
          <stop offset="1" stopColor="#24272b" />
        </radialGradient>
        <path id={id + 'gore'} d={luk(236, 198, 342)} />
        <path id={id + 'dolje'} d={luk(250, 140, 40, 0)} />
      </defs>
      <g className="bok-okret" style={{ transform: `rotate(${okret}deg)` }}>
        <circle cx={C} cy={C} r="292" fill={`url(#${id}r)`} />
        {zubi.map((u) => (
          <rect key={u} x={C - 7} y={C - 292} width="14" height="26" rx="2" fill="#0e0f11" transform={`rotate(${u} ${C} ${C})`} />
        ))}
        <circle cx={C} cy={C} r="266" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
        <circle cx={C} cy={C} r="196" fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="6" />
        {/* felga */}
        <circle cx={C} cy={C} r="188" fill={`url(#${id}f)`} />
        <circle cx={C} cy={C} r="174" fill="#1b1d20" />
        {krakovi.map((u) => (
          <g key={u} transform={`rotate(${u} ${C} ${C})`}>
            <path d={`M${C - 15} ${C - 52} L${C - 26} ${C - 168} L${C - 6} ${C - 170} L${C - 3} ${C - 54} Z`} fill={`url(#${id}f)`} />
            <path d={`M${C + 3} ${C - 54} L${C + 6} ${C - 170} L${C + 26} ${C - 168} L${C + 15} ${C - 52} Z`} fill={`url(#${id}f)`} />
          </g>
        ))}
        <circle cx={C} cy={C} r="58" fill={`url(#${id}f)`} />
        <circle cx={C} cy={C} r="44" fill={`url(#${id}h)`} />
        {rupice.map((u) => { const [x, y] = tacka(36, u); return <circle key={u} cx={x} cy={y} r="5.5" fill="#0d0e10" /> })}
        <circle cx={C} cy={C} r="13" fill="#2c3035" />
      </g>
      <text className="bok-oznaka" dy="16">
        <textPath href={`#${id}gore`} startOffset="50%" textAnchor="middle">
          {dijelovi.map(([k, t], i) => <tspan key={i} className={k && k === aktivno ? 'svijetli' : k ? 'broj' : ''}>{t}</tspan>)}
        </textPath>
      </text>
      <text className="bok-natpis" dy="6">
        <textPath href={`#${id}dolje`} startOffset="50%" textAnchor="middle">{natpis}</textPath>
      </text>
    </svg>
  )
}
