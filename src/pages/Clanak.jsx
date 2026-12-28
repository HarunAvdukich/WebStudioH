import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import Seo from '../components/Seo.jsx'
import { clanak as clanakLd, mrvice, pitanjaClanka } from '../components/JsonLd.jsx'
import Sadrzaj from '../components/savjeti/Sadrzaj.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import NotFound from './NotFound.jsx'
import { posts } from '../posts.js'
import { formatDate } from '../data.js'
import { popuni } from '../lib/whatsapp.js'
import { clanak as t, poziv } from '../stranice/savjeti.js'
import '../components/stranica/stranica.css'
import '../components/savjeti/savjeti.css'
import '../components/savjeti/crtezi.css'
import '../components/stranica/dokaz.css'

// Članak (/savjeti/<slug>): naslov i "Ukratko" (3 do 4 reda, polje `ukratko`), sadržaj koji prati
// čitanje, pa tekst iz src/content/posts/<slug>.md sa crtežima iz components/savjeti/crtezi.js.
export default function Clanak() {
  const { slug } = useParams()
  const ref = useRef(null)
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />

  return (
    <div className="st st-clanak">
      <Seo
        title={post.seoTitle || post.title}
        path={`/savjeti/${post.slug}`}
        description={post.excerpt}
        tip="article"
        podaci={[
          clanakLd(post),
          mrvice([
            { ime: t.mrvice.pocetna, path: '/' },
            { ime: t.mrvice.savjeti, path: '/savjeti' },
            { ime: post.title, path: `/savjeti/${post.slug}` },
          ]),
          ...(post.pitanja.length ? [pitanjaClanka(post)] : []),
        ]}
      />
      <Head>
        <meta property="article:published_time" content={post.date} />
        {post.updated && <meta property="article:modified_time" content={post.updated} />}
      </Head>

      <header className="cl-vrh">
        <div className="st-vrh__sjaj" aria-hidden="true" />
        <div className="st-sirina cl-vrh__in">
          <div>
            <nav className="sd-mrvice" aria-label={t.mrvice.savjeti}>
              <Link to="/savjeti">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 12H5m0 0 6-6m-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {t.svi}
              </Link>
            </nav>
            <h1 className="st-h1 cl-vrh__h1">{post.title}</h1>
            <p className="cl-vrh__meta">
              {t.objavljeno} {formatDate(post.date)}
              {post.updated && post.updated !== post.date && (
                <>
                  {' · '}
                  {t.dopunjeno} {formatDate(post.updated)}
                </>
              )}
              {' · '}
              {popuni(t.citanja, { n: post.read })}
            </p>
          </div>
          <div className="cl-ukratko">
            <h2>{t.ukratko}</h2>
            <ul>
              {post.ukratko.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </div>
        </div>
      </header>

      <section className="st-tekst-dio">
        <div className="st-sirina cl-mreza">
          {post.naslovi.length > 0 && <Sadrzaj clanak={ref} naslovi={post.naslovi} minuta={post.minuta} t={t} />}
          <article className="st-tekst" ref={ref} dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </section>

      <Povezano kontekst={{ tip: 'clanak', slug: post.slug }} />
      <ZavrsniPoziv {...poziv} />
    </div>
  )
}
