// Duži tekst usluge kao spisak redova: naslov i kratka rečenica se vide, a ostatak se otvara na
// dodir. Tekst je u HTML-u i prije otvaranja, a <details> radi i bez JavaScripta.
export default function Vise({ naslov, uvod, dijelovi }) {
  return (
    <section className="st-dio iz-vise" aria-labelledby="vise">
      <article className="st-sirina iz-dvije">
        <div>
          <h2 className="st-h2" id="vise">{naslov[0]} <span>{naslov[1]}</span></h2>
          <p className="st-uvod">{uvod}</p>
        </div>
        <div className="iz-redovi">
          {dijelovi.map((d) => (
            <details key={d.naslov}>
              <summary>
                <span>
                  <h3>{d.naslov}</h3>
                  <small>{d.kratko}</small>
                </span>
                <i className="cp__plus" aria-hidden="true" />
              </summary>
              <div className="st-tekst" dangerouslySetInnerHTML={{ __html: d.html }} />
            </details>
          ))}
        </div>
      </article>
    </section>
  )
}
