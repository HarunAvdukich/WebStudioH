import { Link } from 'react-router-dom'

// Prvi ekran web shopa: isti artikal u trgovini i na OLX-u, sa stvarnim vremenom iz testa.
// Snimci su sa mrt.ba (29. 9. 2026), a 14 sekundi je izmjereno na snimku sa stranice /olx.
const TEL = [
  { src: '/radovi/mrt-artikal.webp', alt: 'Kosilica Stiga Combi 53 SQ na mrt.ba po cijeni od 799 KM, sa dugmetom za korpu', ime: 'Web shop' },
  { src: '/radovi/mrt-olx.webp', alt: 'Ista kosilica kao OLX oglas po cijeni od 799 KM', ime: 'OLX oglas' },
]

export default function VezaSaOlxom() {
  return (
    <figure className="iz-veza">
      <div className="iz-veza__scena">
        {TEL.map((t, i) => (
          <div className="iz-tel" key={t.src}>
            <p>{t.ime}</p>
            <img src={t.src} width="780" height="1688" alt={t.alt} loading="lazy" decoding="async" />
            {i === 0 && (
              <span className="iz-veza__spoj" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                <b>14 s</b>
              </span>
            )}
          </div>
        ))}
      </div>
      <figcaption>
        mrt.ba, test 6. 10. 2026: nova cijena iz shopa na OLX-u je za 14 sekundi.{' '}
        <Link to="/olx">Pogledajte snimak</Link>
      </figcaption>
    </figure>
  )
}
