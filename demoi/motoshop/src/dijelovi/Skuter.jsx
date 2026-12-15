import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useKatalog } from '../podaci.js'

// Crtež skutera sa strane. Svaki dio vodi u svoju vrstu u katalogu (uz izabrano vozilo).
// [vrsta, naziv, položaj broja, dijelovi crteža]
const T = {
  gume: [1, 'Gume', [772, 292]],
  kocnice: [2, 'Kočnice', [668, 392]],
  retrovizori: [3, 'Retrovizori', [538, 74]],
  viziri: [4, 'Viziri', [622, 46]],
  koferi: [5, 'Koferi', [134, 132]],
  svjetla: [6, 'Svjetla', [92, 236]],
  izduvni: [7, 'Auspusi', [132, 412]],
  variomati: [8, 'Variomat i rolnice', [236, 306]],
  remenovi: [9, 'Remenovi', [330, 392]],
  filteri: [10, 'Filteri', [338, 250]],
  karburatori: [11, 'Karburatori', [414, 292]],
  akumulatori: [12, 'Akumulatori', [468, 330]],
  elektronika: [13, 'Elektronika', [276, 246]],
}

function Dio({ vr, aktivna, postavi, children }) {
  const [br, naziv, [x, y]] = T[vr]
  return (
    <Link to={`/katalog?vrsta=${vr}`} className={`dio${aktivna === vr ? ' aktivan' : ''}`} onMouseEnter={() => postavi(vr)} onMouseLeave={() => postavi(null)} onFocus={() => postavi(vr)} onBlur={() => postavi(null)} aria-label={`${naziv}, otvori u katalogu`}>
      <g className="oblik">{children}</g>
      <g className="broj" transform={`translate(${x} ${y})`}><circle r="15" /><text y="5.500" textAnchor="middle">{br}</text></g>
    </Link>
  )
}

export default function Skuter() {
  const k = useKatalog()
  const [aktivna, postavi] = useState(null)
  const d = { aktivna, postavi }
  const ref = useRef(null)
  // Crtež se jednom nacrta: svaki oblik dobije dužinu 1 i svoje kašnjenje.
  useEffect(() => {
    const el = ref.current
    if (!el || !document.documentElement.classList.contains('pokret')) return
    el.querySelectorAll('path, circle, rect, ellipse, line').forEach((o, i) => { o.setAttribute('pathLength', '1'); o.style.setProperty('--k', i) })
    el.classList.add('crta')
  }, [])
  return (
    <div className="skuter" ref={ref}>
      <svg viewBox="0 0 880 470" role="group" aria-label="Skuter sa strane: izaberite dio da vidite ponudu">
        <line className="tlo-linija" x1="30" y1="431" x2="850" y2="431" />
        {/* Nosači i kućište, bez klika */}
        <g className="masa">
          <path d="M109 312C100 285 104 262 124 250C130 228 170 216 230 214L400 208C418 208 424 222 410 230L374 252C352 280 330 300 301 310A96 96 0 0 0 109 312Z" />
          <path d="M395 330L548 348C562 348 570 340 574 320L580 346L548 364L395 356Z" />
          <path d="M606 150C640 140 668 160 660 196L628 214C610 190 604 170 606 150Z" />
        </g>
        <g className="tijelo">
          <path d="M122 250C130 228 170 216 230 214L400 208C418 208 424 222 410 230C380 244 250 246 150 262C128 266 118 258 122 250Z" />
          <path d="M124 262C108 278 104 296 109 312" />
          <path d="M109 310A96 96 0 0 1 301 310" />
          <path d="M301 310C330 300 352 280 374 252L410 230" />
          <path d="M395 354C430 362 480 362 548 362" />
          <path d="M395 330L548 348C562 348 570 340 574 320C586 270 596 220 604 160" />
          <path d="M606 150C640 140 668 160 660 196L628 214C610 190 604 170 606 150Z" />
          <path d="M612 148L690 345" className="vilica" />
          <path d="M600 140L552 130" />
          <path d="M594 310A100 100 0 0 1 786 310" />
        </g>
        <Dio vr="gume" {...d}>
          {[205, 690].map((cx) => (
            <g key={cx} transform={`translate(${cx} 345)`}>
              <circle r="80" className="guma" /><circle r="52" />
              {[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1="14" y1="0" x2="50" y2="0" transform={`rotate(${a + 15})`} />)}
              <circle r="11" />
            </g>
          ))}
        </Dio>
        <Dio vr="kocnice" {...d}>
          <g transform="translate(690 345)"><circle r="34" /><circle r="24" strokeDasharray="3 6" /><path d="M-14 -44h28v20h-28z" /></g>
        </Dio>
        <Dio vr="retrovizori" {...d}><path d="M590 132L566 92" /><ellipse cx="556" cy="78" rx="22" ry="12" transform="rotate(-18 556 78)" /></Dio>
        <Dio vr="viziri" {...d}><path d="M600 138C588 108 580 84 592 58L610 54C606 84 618 110 628 136" /></Dio>
        <Dio vr="koferi" {...d}><path d="M70 150h140a12 12 0 0 1 12 12v40a12 12 0 0 1-12 12H70a12 12 0 0 1-12-12v-40a12 12 0 0 1 12-12Z" /><path d="M58 182h164M168 176h24v12h-24z" /><path d="M96 214l-6 14M190 214l6 14" /></Dio>
        <Dio vr="svjetla" {...d}><path d="M96 246h14v28H96z" /><ellipse cx="642" cy="172" rx="12" ry="19" transform="rotate(14 642 172)" /></Dio>
        <Dio vr="izduvni" {...d}><path d="M120 378C120 366 130 362 142 362L300 372C312 373 316 392 304 394L142 392C128 392 120 388 120 378Z" /><path d="M374 360C352 372 330 374 306 376" /></Dio>
        <Dio vr="variomati" {...d}><rect x="230" y="318" width="164" height="54" rx="27" /><circle cx="262" cy="345" r="14" /><circle cx="360" cy="345" r="8" /></Dio>
        <Dio vr="remenovi" {...d}><path d="M262 331L360 337M262 359L360 353" /></Dio>
        <Dio vr="filteri" {...d}><rect x="300" y="262" width="68" height="30" rx="8" /><path d="M316 266v22M328 266v22M340 266v22M352 266v22" /></Dio>
        <Dio vr="karburatori" {...d}><rect x="372" y="274" width="34" height="20" rx="4" /><circle cx="392" cy="270" r="7" /></Dio>
        <Dio vr="akumulatori" {...d}><rect x="420" y="332" width="100" height="24" rx="4" strokeDasharray="8 5" /><path d="M432 326h10M498 326h10" /></Dio>
        <Dio vr="elektronika" {...d}><rect x="252" y="256" width="46" height="24" rx="5" /><path d="M298 268h20" /></Dio>
      </svg>
      <ol className="skuter-lista" aria-label="Dijelovi sa crteža">
        {Object.entries(T).map(([vr, [br, naziv]]) => (
          <li key={vr}>
            <Link to={`/katalog?vrsta=${vr}`} className={aktivna === vr ? 'aktivan' : ''} onMouseEnter={() => postavi(vr)} onMouseLeave={() => postavi(null)}>
              <b>{br}</b><span>{naziv}</span>{k?.vrste[vr] && <small>{k.vrste[vr].broj}</small>}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
