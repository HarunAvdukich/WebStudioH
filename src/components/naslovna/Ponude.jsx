// Tri glavne ponude: slika kako radi, tri stvari, cijena i jedno dugme.
function Slika({ p }) {
  if (p.slika) return <img src={p.slika.src} width={p.slika.w} height={p.slika.h} alt={p.slika.alt} loading="lazy" decoding="async" />
  if (p.razgovor) {
    return (
      <div className="pon-chat">
        <p>{p.razgovor[0]}</p>
        <p>{p.razgovor[1]}</p>
      </div>
    )
  }
  return (
    <ul className="pon-tabla">
      {p.redovi.map((r) => <li key={r.ime}><b>{r.ime}</b><em>{r.ceka}</em></li>)}
    </ul>
  )
}

export default function Ponude({ t }) {
  return (
    <section className="sek" id="ponude">
      <div className="okvir">
        <h2 className="n2">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
        <div className="pon-mreza">
          {t.lista.map((p) => (
            <article className="pon" id={'ponuda-' + p.id} key={p.id}>
              <div className="pon-slika"><Slika p={p} /></div>
              <h3>{p.ime}</h3>
              <p className="pon-opis">{p.opis}</p>
              <ul className="pon-stavke">
                {p.stavke.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="pon-cijena"><b>{p.cijena}</b><span>{p.uz}</span></p>
              <a className="dugme drugo" href={p.link}>{p.dugme}</a>
            </article>
          ))}
        </div>
        <p className="pon-napomena">{t.napomena}</p>
      </div>
    </section>
  )
}
