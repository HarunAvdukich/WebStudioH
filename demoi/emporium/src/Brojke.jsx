// Cijena na brojčaniku: svaka cifra se okrene na novu. Čitač ekrana dobija običan broj pored ovoga.
// Traka cifara je jedan komad teksta (prazno, pa 0 do 9 jedno ispod drugog), da HTML ostane mali.
const TRAKA = '\u00a0\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9'
export function Brojke({ n, mjesta = 6 }) {
  const c = String(Math.round(n)).padStart(mjesta, ' ')
  return (
    <span className="brojke" aria-hidden="true">
      {[...c].map((z, i) => {
        const p = z === ' '
        return [
          i > 0 && (c.length - i) % 3 === 0 && <span key={`t${i}`} className={c[i - 1] === ' ' ? 'tacka nema' : 'tacka'}>.</span>,
          <span key={i} className={p ? 'cif nema' : 'cif'}><i style={{ '--d': p ? 0 : +z + 1 }}>{TRAKA}</i></span>,
        ]
      })}
    </span>
  )
}

const STR = { l: 'M15 5l-7 7 7 7', d: 'M9 5l7 7-7 7', s: 'M4 12h15M13 6l6 6-6 6', dolje: 'M5 9l7 7 7-7' }
export const Str = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STR[d]} /></svg>

// Znakovi koji se ponavljaju na svakoj kartici su jednom u stranici (symbol), a kartice ih samo pozovu.
const ZNAK = {
  krevet: 'M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 16h18M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3',
  kada: 'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2',
  kv: 'M4 4h16v16H4zM8 4v3M12 4v4M16 4v3M4 8h3M4 12h4M4 16h3',
  foto: 'M4 8h3l2-3h6l2 3h3v11H4zM12 9.6a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8z',
  srce: 'M12 20.5C7 16.6 3.5 13.3 3.5 9.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.5 2.7c0 4.1-3.5 7.4-8.5 11.3z',
  tel: 'M6 3h3l2 5-2.4 1.6a11 11 0 0 0 5.8 5.8L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',
}
export const Znakovi = () => <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">{Object.entries(ZNAK).map(([k, d]) => <symbol key={k} id={`z-${k}`} viewBox="0 0 24 24"><path d={d} /></symbol>)}</svg>
export const Znak = ({ z }) => <svg aria-hidden="true"><use href={`#z-${z}`} /></svg>
