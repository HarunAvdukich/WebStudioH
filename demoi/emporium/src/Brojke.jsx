// Cijena na brojčaniku: svaka cifra se okrene na novu. Čitač ekrana dobija običan broj.
const CIFRE = ['\u00a0', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
export function Brojke({ n, mjesta = 6, cls = '' }) {
  const t = String(Math.round(n)), c = t.padStart(mjesta, ' ')
  return (
    <span className={`brojke ${cls}`} aria-hidden="true">
      {[...c].map((z, i) => {
        const prazna = z === ' ', tacka = i > 0 && (c.length - i) % 3 === 0
        return [
          tacka && <span key={`t${i}`} className={`tacka${c[i - 1] === ' ' ? ' prazna' : ''}`}>.</span>,
          <span key={i} className={`cif${prazna ? ' prazna' : ''}`}><i style={{ '--d': prazna ? 0 : +z + 1, '--i': i }}>{CIFRE.map((q) => <b key={q}>{q}</b>)}</i></span>,
        ]
      })}
    </span>
  )
}
