import { Link } from 'react-router-dom'
import { posts } from '../../posts.js'
import { putGrada } from '../../stranice/gradovi.js'
import { putDjelatnosti } from '../../stranice/djelatnosti.js'
import { povezano, SKICA, PROVJERA } from '../../stranice/mreza.js'
import './povezano.css'

// Blok pod tekstom stranice: besplatna skica i provjera sajta, pa nekoliko stranica iste teme.
// Veze su prave (<a>), vidljive i bez JavaScripta, da se stranice međusobno nađu i čitaocu i Googleu.
// Na telefonu se djelatnosti i gradovi listaju prstom u jednom redu, da blok ne zauzme dva ekrana.
const Strelica = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

function Red({ naslov, oznaka, stavke }) {
  return stavke.length > 0 ? (
    <nav className="uzt-red" aria-label={oznaka}>
      <h2>{naslov}</h2>
      <ul>{stavke.map((s) => <li key={s.put}><Link to={s.put}>{s.ime}</Link></li>)}</ul>
    </nav>
  ) : null
}

export default function Povezano({ kontekst }) {
  const v = povezano(kontekst)
  const clanci = v.clanci.map((s) => posts.find((p) => p.slug === s)).filter(Boolean)
  const besplatno = [!v.bezSkice && SKICA, !v.bezProvjere && PROVJERA].filter(Boolean)
  return (
    <section className="uzt" aria-label="Povezano">
      <div className="st-sirina">
        <div className="uzt-besplatno">
          {besplatno.map((k) => (
            <Link key={k.put} to={k.put}>
              <span><strong>{k.naslov}</strong> {k.opis}</span>
              <Strelica />
            </Link>
          ))}
        </div>
        <div className="uzt-liste">
          {clanci.length > 0 && (
            <nav className="uzt-clanci" aria-label="Vodiči">
              <h2>Pročitajte i</h2>
              <ul>{clanci.map((p) => <li key={p.slug}><Link to={`/savjeti/${p.slug}`}>{p.seoTitle || p.title}</Link></li>)}</ul>
            </nav>
          )}
          <div>
            <Red naslov="Web stranica za Vašu djelatnost" oznaka="Djelatnosti" stavke={v.djelatnosti.map((d) => ({ put: putDjelatnosti(d), ime: d.nominativ }))} />
            <Red naslov="Izrada web stranica po gradovima" oznaka="Gradovi" stavke={v.gradovi.map((g) => ({ put: putGrada(g), ime: g.ime }))} />
          </div>
        </div>
      </div>
    </section>
  )
}
