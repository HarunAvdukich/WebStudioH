// Dva snimka sa telefona iz stvarnog rada, sa potpisom ispod. `spoj` je oznaka na strelici
// između njih, kad jedan snimak vodi u drugi.
export default function DvaTelefona({ tel, spoj, children }) {
  return (
    <figure className="iz-veza">
      <div className={`iz-veza__scena${spoj ? '' : ' je-bez-spoja'}`}>
        {tel.map((t, i) => (
          <div className="iz-tel" key={t.src}>
            <p>{t.ime}</p>
            <img src={t.src} width="780" height="1688" alt={t.alt} loading="lazy" decoding="async" className={t.odVrha ? 'je-od-vrha' : undefined} />
            {spoj && i === 0 && (
              <span className="iz-veza__spoj" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                <b>{spoj}</b>
              </span>
            )}
          </div>
        ))}
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  )
}
