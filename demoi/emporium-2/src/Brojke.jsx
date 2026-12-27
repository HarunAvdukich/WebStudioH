// Cijena na brojčaniku: svaka cifra se okrene na novu. Čitač ekrana dobija običan broj.
const CIFRE = ['\u00a0', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// Širina svake cifre u serifnom pismu (em): bez toga bi "147" imalo rupu iza jedinice.
const SIRINA = [.46, .25, .4, .37, .39, .38, .4, .36, .43, .4]
export function Brojke({ n, mjesta = 6, cls = '' }) {
  const c = String(Math.round(n)).padStart(mjesta, ' ')
  return (
    <span className={`brojke ${cls}`} aria-hidden="true">
      {[...c].map((z, i) => {
        const prazna = z === ' ', tacka = i > 0 && (c.length - i) % 3 === 0
        return [
          tacka && <span key={`t${i}`} className={`tacka${c[i - 1] === ' ' ? ' prazna' : ''}`}>.</span>,
          <span key={i} className={`cif${prazna ? ' prazna' : ''}`} style={prazna ? undefined : { '--w': SIRINA[z] }}><i style={{ '--d': prazna ? 0 : +z + 1, '--i': i }}>{CIFRE.map((q) => <b key={q}>{q}</b>)}</i></span>,
        ]
      })}
    </span>
  )
}

export const STR = { l: 'M15 5l-7 7 7 7', d: 'M9 5l7 7-7 7', s: 'M4 12h15M13 6l6 6-6 6' }
export const Str = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STR[d]} /></svg>

export const SrceZnak = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C7 16.6 3.5 13.3 3.5 9.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.5 2.7c0 4.1-3.5 7.4-8.5 11.3z" /></svg>

// Jeftinije (p = -1) i Skuplje (p = 1): tanka dugmad sa iznosom sljedećeg koraka, ista u budžetu i u ponudi.
export const Korak = ({ p, m, ...o }) => (
  <button type="button" className={`korak${p > 0 ? ' desno' : ''}`} {...o}><Str d={p < 0 ? 'l' : 'd'} /><span><b>{p < 0 ? 'Jeftinije' : 'Skuplje'}</b><small>{m}</small></span></button>
)
