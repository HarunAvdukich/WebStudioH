import { useKoraci } from './koraci.js'
import './tok.css'

const TRAJANJE = 2600

// Desna strana prvog ekrana: jedan po jedan zahtjev kupca prolazi kroz stranicu.
// Stigne poruka, stranica odgovori, pa se vidi šta je urađeno. Klik na zahtjev ili na scenu
// pomjera priču; `fokus` je red s uslugom nad kojim je miš.
export default function VrhTok({ s, fokus }) {
  const { ref, k, setK, ide } = useKoraci(s.zahtjevi.length * 3, TRAJANJE, 2)
  const i = Math.floor(k / 3)
  const korak = k % 3
  const z = s.zahtjevi[i]
  return (
    <div className="tok" ref={ref} data-fokus={fokus || undefined}>
      <button type="button" className="tok-scena" onClick={() => setK((k + 1) % (s.zahtjevi.length * 3))} aria-label={s.dalje}>
        <span className="tok-stranica">
          <span className="tok-traka" aria-hidden="true"><i /><i /><i /><span>{s.adresa}</span></span>
          <img src={s.src} srcSet={`${s.mala} 720w, ${s.src} 1200w`} sizes="(max-width: 1100px) 80vw, 36vw" width="1200" height="769" alt={s.alt} fetchpriority="high" />
          {korak > 0 && <span className="tok-odgovor" key={i}>{z.naStranici}</span>}
        </span>
        <span className="tok-poruka" key={'p' + i}><b>{z.od}</b>{z.tekst}</span>
        {korak === 2 && <span className="tok-ishod" key={'i' + i}>{z.ishod}</span>}
      </button>
      <div className="tok-izbor" role="group" aria-label={s.izbor}>
        {s.zahtjevi.map((x, n) => (
          <button type="button" key={x.od} aria-pressed={n === i} onClick={() => setK(n * 3)}>
            {x.od}
            <i aria-hidden="true">{n === i && <i key={k} className={ide ? 'ide' : undefined} style={{ '--od': korak / 3, '--do': (korak + 1) / 3, '--t': `${TRAJANJE}ms` }} />}</i>
          </button>
        ))}
      </div>
    </div>
  )
}
