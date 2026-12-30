// Desna strana prvog ekrana: stvaran web shop, a preko njega razgovor i tabla kao ilustracija.
export default function VrhSlika({ s }) {
  return (
    <figure className="vrh-slika">
      <div className="vrh-scena">
        <img src={s.src} srcSet={`${s.mala} 720w, ${s.src} 1200w`} sizes="(max-width: 1100px) 92vw, 46vw" width="1200" height="769" alt={s.alt} fetchpriority="high" />
        <div className="vrh-chat" aria-hidden="true">
          <p>{s.razgovor[0]}</p>
          <p>{s.razgovor[1]}</p>
        </div>
        <ul className="vrh-tabla" aria-hidden="true">
          {s.redovi.map((r) => <li key={r.ime}><b>{r.ime}</b><span>{r.stanje}</span></li>)}
        </ul>
      </div>
      <figcaption>{s.napomena}</figcaption>
    </figure>
  )
}
