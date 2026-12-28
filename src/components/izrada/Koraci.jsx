// Kako teče posao, sa iznosom koji se plaća u svakom koraku (kao na početnoj). Svijetli dio.
export default function Koraci({ t }) {
  return (
    <section className="st-dio st-krem iz-tok" aria-labelledby="koraci">
      <div className="st-sirina">
        <h2 className="st-h2" id="koraci">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
        <ol className="iz-koraci">
          {t.lista.map((k) => (
            <li key={k.ime} className={k.puno ? 'je-puno' : undefined}>
              <p className="iz-koraci__iznos"><span>Plaćate</span> <b>{k.iznos}</b></p>
              <div>
                <h3>{k.ime}</h3>
                <p>{k.opis}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
