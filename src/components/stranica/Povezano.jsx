import { Link } from 'react-router-dom'
import { posts } from '../../posts.js'
import { gradovi as sviGradovi, putGrada } from '../../stranice/gradovi.js'
import { putDjelatnosti } from '../../stranice/djelatnosti.js'
import { povezano, SKICA, PROVJERA } from '../../stranice/mreza.js'

// Blok pod tekstom stranice: besplatna skica i provjera sajta, pa nekoliko stranica iste teme.
// Veze su prave (<a>), vidljive i bez JavaScripta, da se stranice međusobno nađu i čitaocu i Googleu.
export default function Povezano({ kontekst }) {
  const v = povezano(kontekst)
  const clanci = v.clanci.map((s) => posts.find((p) => p.slug === s)).filter(Boolean)
  const kartice = v.bezProvjere ? [SKICA] : [SKICA, PROVJERA]
  return (
    <section className="st-dio pz" aria-label="Povezano">
      <div className="st-sirina">
        <div className="pz-kartice">
          {kartice.map((k) => (
            <Link key={k.put} className="pz-kartica" to={k.put}>
              <strong>{k.naslov}</strong>
              <span>{k.opis}</span>
              <em>{k.dugme} →</em>
            </Link>
          ))}
        </div>
        <div className="pz-liste">
          {clanci.length > 0 && (
            <nav aria-label="Vodiči">
              <h2>Pročitajte i</h2>
              <ul>{clanci.map((p) => <li key={p.slug}><Link to={`/savjeti/${p.slug}`}>{p.title}</Link></li>)}</ul>
            </nav>
          )}
          {v.djelatnosti.length > 0 && (
            <nav aria-label="Djelatnosti">
              <h2>Web stranica za Vašu djelatnost</h2>
              <ul>{v.djelatnosti.map((d) => <li key={d.slug}><Link to={putDjelatnosti(d)}>{d.nominativ}</Link></li>)}</ul>
            </nav>
          )}
          {v.gradovi.length > 0 && (
            <nav aria-label="Gradovi">
              <h2>Izrada web stranica po gradovima</h2>
              <ul>{v.gradovi.map((g) => <li key={g.slug}><Link to={putGrada(g)}>{g.ime}</Link></li>)}</ul>
            </nav>
          )}
        </div>
      </div>
    </section>
  )
}
