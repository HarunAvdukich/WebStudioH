// Početne cijene na prvom ekranu stranice Cijene: usluga vodi na svoje pakete ispod.
export default function Cjenik({ t, n }) {
  return (
    <div className="cj">
      <h2>{t.naslov}</h2>
      <ul>
        {n.kartice.map((k, i) => (
          <li key={k.ime}>
            <a href={`#paket-${i + 1}`}>
              <span>{k.ime}</span>
              <span className="cj__iznos">
                {k.cijena.bilo && <span className="cj__bilo"><span className="sr-only">{n.bilo} </span><s>{k.cijena.bilo}</s></span>}
                <b>{k.cijena.od}</b>
              </span>
            </a>
          </li>
        ))}
        <li>
          <p>
            <span>{t.domena.ime}</span>
            <b>{t.domena.cijena}</b>
          </p>
        </li>
        <li>
          <p>
            <span>{t.odrzavanje.ime} <small>{t.odrzavanje.uz}</small></span>
            <b>{t.odrzavanje.cijena}</b>
          </p>
        </li>
      </ul>
      <p className="ci-akcija"><b>{n.akcija.oznaka}</b> {n.akcija.tekst} {t.napomena}</p>
    </div>
  )
}
