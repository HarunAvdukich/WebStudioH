// Tri glavne ponude: šta dobijate uz svaku. Cijene "od" su na prvom ekranu.
export default function Ponude({ t }) {
  return (
    <section className="sek bez-vrha" id="ponude">
      <div className="okvir">
        <h2 className="n2">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
        <div className="pon-mreza">
          {t.lista.map((p) => (
            <article className="pon" id={'ponuda-' + p.id} key={p.id}>
              <h3>{p.ime}</h3>
              <p className="pon-opis">{p.opis}</p>
              <ul className="pon-stavke">
                {p.stavke.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="pon-uz">{p.uz}</p>
              <a className="dugme drugo" href={p.link}>{p.dugme}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
