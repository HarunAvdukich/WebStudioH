// Rasklopljeni auto: svaki puni dio je link na te dijelove u katalogu.
// Geometrija je u sklopljenom položaju, a pom=[dx, dy] ga odmakne od karoserije.
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { odgovara, dijelova } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'

const Tocak = ({ x, guma }) => (
  <g>
    <circle className="puno" cx={x} cy="350" r="66" />
    {guma && <circle className="sara" cx={x} cy="350" r="56" strokeDasharray="7 7.66" />}
    <circle className="svijetlo" cx={x} cy="350" r={guma ? 40 : 47} />
    {[0, 72, 144, 216, 288].map((k) => (
      <path key={k} className="puno" transform={`rotate(${k} ${x} 350)`} d={`M${x - 6} 344 L${x - 9} 308 L${x + 9} 308 L${x + 6} 344 Z`} />
    ))}
    <circle className="puno" cx={x} cy="350" r="13" />
    <circle className="svijetlo" cx={x} cy="350" r="4" />
  </g>
)

const DIJELOVI = [
  { v: 'hauba', ime: 'Haube', pom: [0, -44], natpis: [250, 146],
    crtez: <path className="puno" d="M128 252C170 226 252 212 352 206L357 221C262 228 184 242 136 267Z" /> },
  { v: 'retrovizor', i: ['retrovizor', 'staklo', 'zmigavac'], ime: 'Retrovizori', pom: [-12, -68], natpis: [378, 100],
    crtez: <><path className="puno" d="M367 202C368 188 384 180 399 184C411 189 412 206 401 212L379 215Z" /><path className="svijetlo" d="M389 189c8-1 15 3 15 10s-5 9-10 9z" /></> },
  { v: 'maska', ime: 'Maske', pom: [-40, -112], natpis: [62, 130],
    crtez: <><path className="puno" d="M62 258h82l-10 40H72Z" /><path className="rez" d="M72 270h62M75 280h56M78 289h50" /></> },
  { v: 'far', ime: 'Farovi', pom: [-34, -12], natpis: [92, 228],
    crtez: <><path className="puno" d="M104 272C128 257 166 249 200 250L186 276C160 285 130 289 101 288Z" /><circle className="svijetlo" cx="132" cy="274" r="9" /><circle className="svijetlo" cx="160" cy="266" r="7" /></> },
  { v: 'branik', ime: 'Prednji branik', q: 'pz=prednji', pom: [-30, 6], natpis: [112, 405],
    crtez: <><path className="puno" d="M76 298C84 292 94 291 106 292L198 280C203 292 201 300 196 308C183 324 178 350 183 376L97 376C77 370 68 340 76 298Z" /><path className="rez" d="M82 346h78M88 360h70" /></> },
  { v: 'blatobran', ime: 'Blatobrani', pom: [0, -6], natpis: [452, 266], linija: 'M372 262H404',
    crtez: <path className="puno" d="M197 264C240 240 298 228 352 224C371 252 377 302 369 354L333 354C332 306 296 269 250 269C222 269 197 283 182 306C186 290 190 276 197 264Z" /> },
  { v: 'felge', ime: 'Felge', pom: [0, 24], natpis: [250, 466], crtez: <Tocak x={250} /> },
  { v: 'gume', ime: 'Gume', pom: [0, 24], natpis: [760, 466], crtez: <Tocak x={760} guma /> },
  { v: 'lajsna', ime: 'Lajsne i pragovi', pom: [0, 24], natpis: [505, 424],
    crtez: <><path className="puno" d="M384 361L668 359L660 378L392 380Z" /><path className="rez" d="M396 369h258" /></> },
  { v: 'stop', ime: 'Štop lampe', pom: [38, -22], natpis: [982, 178], sidro: 'end',
    crtez: <><path className="crveno" d="M846 214L884 214C899 228 908 247 909 262L867 262C857 248 848 230 846 214Z" /><path className="rez" d="M856 230h34M866 247h34" /></> },
  { v: 'branik2', vr: 'branik', ime: 'Zadnji branik', q: 'pz=zadnji', pom: [38, 6], natpis: [922, 404],
    crtez: <><path className="puno" d="M848 292L915 285C925 310 927 348 916 372L843 377C847 346 845 318 832 304Z" /><path className="rez" d="M852 352h62" /></> },
  { v: 'maglenka', ime: 'Maglenke', pom: [-74, 80], natpis: [44, 466],
    crtez: <><circle className="puno" cx="114" cy="348" r="18" /><circle className="svijetlo" cx="114" cy="348" r="9" /></> },
  { v: 'zastita', ime: 'Zaštita motora', pom: [-4, 94], natpis: [162, 492],
    crtez: <><path className="puno" d="M104 342h96l-12 24h-72Z" /><path className="rez" d="M128 350h12M158 350h12" /></> },
  { v: 'patosnice', ime: 'Patosnice', pom: [0, 148], natpis: [505, 496],
    crtez: <><path className="puno" d="M446 290h46l-6 30h-48ZM520 290h46l8 30h-48Z" /><path className="rez" d="M452 300h30M450 309h30M526 300h30M530 309h30" /></> },
]

export default function Auto({ k }) {
  const { vozilo } = useVozilo()
  const idi = useNavigate()
  const broj = useMemo(() => {
    const m = {}
    for (const d of DIJELOVI) {
      const vrste = d.i || [d.vr || d.v]
      const pz = d.q?.split('=')[1]
      m[d.v] = k ? k.artikli.filter((a) => vrste.includes(a.vr) && (!pz || a.pz === pz) && odgovara(a, ['felge', 'gume'].includes(d.v) && !k.artikli.some((x) => x.vr === d.v && x.m) ? {} : vozilo)).length : null
    }
    return m
  }, [k, vozilo])

  return (
    <svg className="auto" viewBox="0 82 986 430" role="group" aria-label="Rasklopljeni automobil: izaberite dio">
      <g className="skoljka" aria-hidden="true">
        <path className="staklo" d="M392 208L478 135Q490 125 508 125H576V208ZM592 125H704Q750 126 776 142L826 205L592 208Z" />
        <path d="M352 220L468 117Q488 104 520 103L710 101Q762 103 794 122L880 208Q902 222 906 260L912 286M356 214L878 210M182 306C176 322 172 336 171 352M369 354H680C680 306 714 270 760 270C806 270 842 306 844 354M381 218C372 252 372 304 381 352M584 212V354M708 212C712 242 704 274 690 296M135 267C170 252 270 232 352 224" />
        <path d="M536 236h30M660 234h30" strokeWidth="6" />
        <path className="tlo" d="M40 446H946" />
      </g>
      {DIJELOVI.map((d, i) => {
        const put = `/dijelovi?vrsta=${d.vr || d.v}${d.q ? '&' + d.q : ''}`
        const n = broj[d.v]
        return (
          <a key={d.v} href={'/demo-autodom' + put} className={'dio' + (n === 0 ? ' nema' : '')} style={{ '--i': i }}
            onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); idi(put) }}
            aria-label={`${d.ime}${n != null ? ', ' + dijelova(n) : ''}`}>
            <g className="komad" style={{ '--dx': `${d.pom[0]}px`, '--dy': `${d.pom[1]}px` }}>{d.crtez}</g>
            <g className="natpis">
              {d.linija && <path d={d.linija} />}
              <text x={d.natpis[0]} y={d.natpis[1]} textAnchor={d.sidro || 'middle'}>{d.ime}{n != null && <tspan dx="6">{n}</tspan>}</text>
            </g>
          </a>
        )
      })}
    </svg>
  )
}
