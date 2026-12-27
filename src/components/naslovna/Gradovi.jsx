import { useState } from 'react'

// Mapa BiH sa gradovima za koje postoji stranica. Natpis stoji uz veća mjesta, a za ostala se
// pokaže pod mišem ili fokusom. Isti linkovi su i u spisku ispod (za telefon i čitač ekrana).
const OBRIS = 'M399.7 69.3L400.6 72.7L398.2 84.4L393.6 97L386.2 110L378.5 122.4L376.4 128.9L375.9 139.3L374.9 147.5L376 151.9L378.5 156.1L387.1 159.4L398.7 167.6L408.5 178.3L421.2 190.5L425.1 195L425.1 199.8L421.4 203.4L410.6 204.8L399.4 203.7L395.1 202.5L391 204L388.6 206.7L389.9 210L401.4 224.8L414.8 245.9L415.5 255.1L413.9 262.2L410.8 267.2L405.2 266.3L401 262.5L394.6 262.7L389.6 263.8L383.1 271.5L379.9 271.2L374.3 272.3L370.8 273.8L365.2 271.6L359.3 270.1L356.8 272.5L355.7 277L359.3 285.1L366.1 297.9L365 307.6L359.8 308.7L355.1 300.6L350.9 299.3L346.1 299.5L335.1 309L327 316.9L325.1 322.4L322.2 328.4L321.3 332.8L321.5 347.3L306.9 349.7L303.9 351.8L302.1 356.2L303.3 374.9L304.5 384.9L312.8 400.4L313.1 405.2L311.9 408.5L306 414.6L303.2 416.8L301.3 417.5L291.6 413.5L287 411.6L267.6 397.9L259 390.3L245.5 380.4L237.1 374.7L232.9 366.1L226.2 364.2L218.4 366.9L209.5 360.7L215.7 357.5L217.3 354.5L216.5 350.5L213.7 345.1L189.7 321.6L177.9 305.6L176 299.9L175.9 284.6L173.1 281L155.4 274L135.7 254.1L115.4 234.7L112.6 229.2L102.1 214.5L89.4 201.1L79.2 192.5L70.8 182.8L61.5 169.2L56.7 148.7L52.5 130.4L49.6 123.3L43.7 120.8L25.5 99.2L10 86.6L10.1 73L12.7 50.4L15.6 24.6L19.3 21.1L26.4 19.1L34.4 19.9L41.5 23L55.4 40.7L63.3 47.5L70.1 50.2L77.8 42.7L87.4 27.2L95.7 19L123.7 22L137.5 10L159.8 25.7L169 28.1L174.2 25.9L181.3 26.9L196.9 31.5L200.6 33.4L205.3 33.1L216.8 27L220.8 27.7L234 39.8L240.7 39.9L248.7 34.7L253.8 30.2L269 33.6L277.7 31.5L285 31.3L292.8 33.4L300 36.2L306.9 38.6L325.7 39.9L334.7 47.5L338.3 54.9L338.4 59.4L339.3 64.3L344.5 69L355.8 71.7L362.9 71.1L366.7 70.8L376.3 66.5L387.7 64.3L395.9 66.9L399.7 69.3Z'

// slug: [x, y, gdje je natpis (d desno, l lijevo, g gore, n dole), stalno vidljiv]
const MJESTA = {
  sarajevo: [298.8, 223.1, 'd', 1], 'banja-luka': [166.9, 85.7, 'n', 1], tuzla: [327.2, 120.8, 'n', 1], zenica: [244.3, 171, 'g', 1],
  mostar: [233.5, 300, 'd', 1], bijeljina: [385.2, 87.9, 'g', 1], prijedor: [115.4, 54.5, 'n', 1], brcko: [341.5, 70.7, 'g', 0],
  doboj: [263.3, 91.8, 'g', 0], cazin: [32.3, 56.4, 'd', 0], bihac: [24.2, 79.7, 'n', 1], travnik: [218.2, 167.6, 'l', 0],
  gracanica: [287.6, 96, 'n', 0], lukavac: [311.2, 120.3, 'l', 0], visoko: [273.4, 203.1, 'l', 0], livno: [147.2, 227.4, 'n', 1],
  'siroki-brijeg': [210.4, 294, 'l', 0], gorazde: [359.5, 251.3, 'd', 1],
}
const NATPIS = { d: [10, 4, 'start'], l: [-10, 4, 'end'], g: [0, -11, 'middle'], n: [0, 19, 'middle'] }

export default function Gradovi({ gradovi, naslov }) {
  const [aktivan, setAktivan] = useState(null)
  const prati = (s) => ({ onMouseEnter: () => setAktivan(s), onMouseLeave: () => setAktivan(null), onFocus: () => setAktivan(s), onBlur: () => setAktivan(null) })
  return (
    <div className="gradovi">
      <svg className="mapa" viewBox="0 0 435 428" aria-hidden="true">
        <defs>
          <pattern id="mapa-tacke" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" /></pattern>
        </defs>
        <path className="mapa-obris" d={OBRIS} />
        <path d={OBRIS} fill="url(#mapa-tacke)" />
        {gradovi.map((g) => {
          const m = MJESTA[g.slug]
          if (!m) return null
          const [x, y, poz, stalno] = m
          const [dx, dy, anchor] = NATPIS[poz]
          return (
            <a key={g.slug} href={g.link} tabIndex={-1} className={'mjesto' + (stalno ? ' stalno' : '') + (aktivan === g.slug ? ' on' : '')} {...prati(g.slug)}>
              <circle className="m-tac" cx={x} cy={y} r="4.2" />
              <circle className="m-hit" cx={x} cy={y} r="14" />
              <text x={x + dx} y={y + dy} textAnchor={anchor}>{g.ime}</text>
            </a>
          )
        })}
      </svg>
      <p className="gradovi-spisak">
        <b>{naslov}</b>{' '}
        {gradovi.map((g, i) => (
          <span key={g.slug}>
            <a className={aktivan === g.slug ? 'on' : ''} href={g.link} {...prati(g.slug)}>{g.ime}</a>
            {i < gradovi.length - 1 ? ', ' : '.'}
          </span>
        ))}
      </p>
    </div>
  )
}
