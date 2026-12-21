// Cijena na brojčaniku: svaka cifra se okrene na novu. Čitač ekrana dobija običan broj.
const CIFRE = ['\u00a0', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// Praznina lijevo od svake cifre u ovom slovu (u em), da prva cifra stoji tačno na ivici teksta.
const LIJEVO = [0.036, 0.057, 0.05, 0.039, 0.023, 0.038, 0.036, 0.037, 0.03, 0.036]
// pomak=false za druga slova (serifni brojevi u prijedlozima nemaju tu prazninu).
export function Brojke({ n, mjesta = 6, cls = '', pomak = true }) {
  const t = String(Math.round(n)), c = t.padStart(mjesta, ' ')
  return (
    <span className={`brojke ${cls}`} aria-hidden="true" style={pomak ? { marginLeft: `${-LIJEVO[t[0]]}em` } : undefined}>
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

// Isto dugme u prvom ekranu i u ponudi: Jeftinije, Skuplje, a na kraju niza put u cijelu ponudu.
const ZNAK = { manje: 'M4 12h16', vise: 'M4 12h16M12 4v16', sve: 'M12 4v15M5 12l7 7 7-7' }
export const Korak = ({ znak, t, m, cls = '', ...p }) => (
  <button type="button" className={`korak ${cls}`} {...p}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ZNAK[znak]} /></svg><span><b>{t}</b><small>{m}</small></span></button>
)
