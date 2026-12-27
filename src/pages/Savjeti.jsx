import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { Vrh } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import { posts } from '../posts.js'
import { popuni } from '../lib/whatsapp.js'
import { narudzba } from '../stranice/cijene.js'
import { seo, vrh, kartica, izdvojeno, teme, poziv } from '../stranice/savjeti.js'
import '../components/stranica/stranica.css'
import '../components/savjeti/savjeti.css'

const clanak = (slug) => posts.find((p) => p.slug === slug)

// Savjeti (/savjeti): prvo pitanje koje svi postave, sa cijenama na kartici, pa ostali vodiči
// složeni po temama. Dugmad na vrhu vode na temu.
export default function Savjeti() {
  const prvi = clanak(izdvojeno.slug)
  return (
    <div className="st st-savjeti">
      <Seo punNaslov={seo.naslov} description={seo.opis} path="/savjeti" />
      <Vrh nad={vrh.nad} naslov={vrh.naslov} uvod={vrh.uvod}>
        <nav className="st-skok" aria-label="Teme">
          {teme.map((t) => (
            <a key={t.id} href={`#${t.id}`}>{t.naslov}</a>
          ))}
        </nav>
      </Vrh>
      <section className="st-dio sv-dio">
        <div className="st-sirina">
          <Link to={`/savjeti/${prvi.slug}`} className="sv-prvi">
            <span className="sv-prvi__tekst">
              <small>{izdvojeno.nad}</small>
              <strong>{prvi.title}</strong>
              <span>{prvi.excerpt}</span>
              <em>{izdvojeno.dugme}</em>
            </span>
            <span className="sv-prvi__cijene">
              {narudzba.kartice.filter((k) => /\d/.test(k.cijena.od)).map((k) => (
                <span key={k.ime}>{k.ime}<b>{k.cijena.od}</b></span>
              ))}
            </span>
          </Link>
          {teme.map((t) => (
            <section key={t.id} id={t.id} className="sv-tema" aria-labelledby={`${t.id}-n`}>
              <div className="sv-tema__n">
                <div>
                  <h2 id={`${t.id}-n`}>{t.naslov}</h2>
                  <p>{t.opis}</p>
                </div>
                <img src={t.slika.src} width={t.slika.w} height={t.slika.h} alt="" loading="lazy" decoding="async" />
              </div>
              <ul className="sv-lista">
                {t.clanci.map(clanak).map((p) => (
                  <li key={p.slug}>
                    <Link to={`/savjeti/${p.slug}`}>
                      <h3>{p.title}</h3>
                      <p>{p.excerpt}</p>
                      <span>{popuni(kartica.citanja, { n: p.read })}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <ZavrsniPoziv {...poziv} />
    </div>
  )
}
