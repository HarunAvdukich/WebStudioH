import './tok.css'

// Desna strana prvog ekrana: poruke kupaca same ulaze u stranicu, a izlaze obavljen posao.
// Scena se naginje za mišem (nagib.js), a red s uslugom lijevo istakne svoj dio (`fokus`).
export default function VrhTok({ s, fokus }) {
  return (
    <div className="tok" data-fokus={fokus || undefined}>
      <div className="tok-scena">
        <div className="tok-stranica">
          <div className="tok-traka" aria-hidden="true"><i /><i /><i /><span>{s.adresa}</span></div>
          <img src={s.src} srcSet={`${s.mala} 720w, ${s.src} 1200w`} sizes="(max-width: 1100px) 80vw, 36vw" width="1200" height="769" alt={s.alt} fetchpriority="high" />
        </div>
        <ul className="tok-ulaz" aria-label={s.ulazIme}>
          {s.ulaz.map((p, i) => <li key={p.od} style={{ '--i': i }}><b>{p.od}</b>{p.tekst}</li>)}
        </ul>
        <ul className="tok-izlaz" aria-label={s.izlazIme}>
          {s.izlaz.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}
        </ul>
      </div>
    </div>
  )
}
