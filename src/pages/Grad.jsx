import { marked } from 'marked'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { mrvice, usluga } from '../components/JsonLd.jsx'
import { CestaPitanja, VrhDvoje } from '../components/stranica/dijelovi.jsx'
import ZavrsniPoziv from '../components/stranica/ZavrsniPoziv.jsx'
import SkicaUzivo from '../components/naslovna/SkicaUzivo.jsx'
import Povezano from '../components/stranica/Povezano.jsx'
import DvaTelefona from '../components/izrada/DvaTelefona.jsx'
import VezaSaOlxom from '../components/izrada/VezaSaOlxom.jsx'
import { waLink } from '../lib/whatsapp.js'
import { formatDate } from '../data.js'
import { recenzije } from '../recenzije.js'
import { poSlugu } from '../stranice/dokaz.js'
import { POTREBE, cijeneOd, cijenaGrada, cijenaObjasnjenje, cjenovnikGrada, opisGrada, pitanjaGrada, pregledano, putGrada } from '../stranice/gradovi.js'
import { gradPrimjeri } from '../stranice/gradPrimjeri.js'
import { SNIMCI, gradRadovi } from '../stranice/gradRadovi.js'
import '../components/stranica/stranica.css'
import '../components/izrada/izrada.css'
import '../components/izrada/grad.css'

const Naslov = ({ id, t }) => <h2 className="st-h2" id={id}>{t[0]} <span>{t[1]}</span></h2>

// Izrada web stranica za firme iz jednog grada (/izrada-web-stranica/<slug>): stvaran rad na vrhu,
// cijena, zašto taj rad odgovara gradu, šta je u tom gradu posebno, izmišljen primjer i pitanja.
export default function Grad({ g }) {
  const put = putGrada(g)
  const opis = opisGrada(g)
  const primjer = gradPrimjeri[g.slug]
  const r = gradRadovi[g.slug]
  const rad = poSlugu(r.rad)
  const citat = recenzije[r.rad]
  // Drugi rad iz iste grupe, da svaka stranica vodi i na web shop i na zakazivanje.
  const jos = poSlugu(r.rad === 'smarttime' ? 'mrt' : 'smarttime')
  // FAQPage: ista pitanja kao u tekstu, bez markdown linkova.
  const cist = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'bs',
    mainEntity: [{ q: `Koliko košta izrada web stranice ${g.u}?`, a: cijenaGrada() }, ...pitanjaGrada(g)].map((x) => ({
      '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: cist(x.a) },
    })),
  }
  return (
    <div className="st st-izrada st-grad">
      <Seo
        punNaslov={g.seoNaslov || `Izrada web stranica ${g.ime} ${cijeneOd.stranica} · Hunar`}
        description={opis}
        path={put}
        image="/og/izrada-web-stranica.png"
        podaci={[
          usluga({ path: put, naziv: `Izrada web stranica ${g.ime}`, opis, grad: g.ime, od: cijeneOd.stranica }),
          faq,
          mrvice([
            { ime: 'Početna', path: '/' },
            { ime: 'Izrada web stranica', path: '/izrada-web-stranica' },
            { ime: g.ime, path: put },
          ]),
        ]}
      />
      <VrhDvoje
        naslov={g.h1 || `Izrada web stranica za firme ${g.iz}.`}
        uvod={g.uvod}
        desno={r.olx ? <VezaSaOlxom /> : (
          <DvaTelefona tel={SNIMCI[r.rad].tel}>{SNIMCI[r.rad].potpis}</DvaTelefona>
        )}
      >
        <div className="st-dvoje__akcije">
          <a className="ok-dugme" href={waLink(`Dobar dan, zanima me izrada web stranice za firmu ${g.iz}.`)} target="_blank" rel="noopener">Zatražite ponudu</a>
          <Link className="st-veza" to="/skica">Besplatna skica</Link>
        </div>
      </VrhDvoje>
      <article>
        <section className="st-dio gr-cijena" aria-labelledby="cijena">
          <div className="st-sirina iz-dvije">
            <div>
              <h2 className="st-h2" id="cijena">Koliko košta izrada web stranice {g.u}?</h2>
              <p className="st-uvod">{cijenaObjasnjenje}</p>
            </div>
            <div>
              <table className="gr-tabela">
                <thead><tr><th scope="col">Usluga</th><th scope="col">Osnovno</th><th scope="col">Plus</th></tr></thead>
                <tbody>
                  {cjenovnikGrada.map((u) => (
                    <tr key={u.ime}>
                      <th scope="row"><Link to={u.put}>{u.ime}</Link></th>
                      <td>{u.osnovno}</td>
                      <td>{u.plus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="gr-napomena">Sve dogovaramo preko WhatsAppa, telefona i maila, pa ne morate dolaziti na sastanke. Pogledajte <Link to="/cijene">šta ulazi u svaki paket</Link> ili <Link to="/kontakt">pošaljite šta Vam treba</Link>. Cijene pregledane <time dateTime={pregledano}>{formatDate(pregledano)}</time></p>
            </div>
          </div>
        </section>
        <section className="st-dio gr-rad" id="rad" aria-labelledby="rad-naslov">
          <div className="st-sirina iz-dvije">
            <div>
              <Naslov id="rad-naslov" t={r.naslov} />
              <p className="gr-tekst">{r.tekst}</p>
              <p className="iz-rad__veze">
                <a href={rad.url} target="_blank" rel="noopener">Otvorite {rad.koga || rad.ime}</a>
                <Link to={`/radovi/${rad.slug}`}>Kako smo je napravili</Link>
              </p>
            </div>
            <div className="iz-rad gr-dokaz">
              {r.broj && <p className="iz-rad__broj"><b>{r.broj.broj}</b> {r.broj.uz}</p>}
              {!citat && <img className="gr-slika" src={`/radovi/${rad.slug}-mala.webp`} width="720" height="461" alt={rad.slika.alt} loading="lazy" decoding="async" />}
              {citat && (
                <blockquote>
                  <p>{citat.bs}</p>
                  <cite>{citat.ime}</cite>
                </blockquote>
              )}
              <p className="gr-jos">Uz ovaj rad imamo još dosta projekata, na primjer <Link to={`/radovi/${jos.slug}`}>{jos.ime}</Link>. Pitajte nas za primjer iz Vaše branše.</p>
            </div>
          </div>
        </section>
        <section className="st-dio st-krem gr-lokalno" aria-labelledby="lokalno">
          <div className="st-sirina">
            <div className="gr-par">
              <div>
                <h2 className="st-h2" id="lokalno">{g.lokalno.naslov}</h2>
                <p className="gr-tekst">{g.lokalno.tekst}</p>
              </div>
              <div>
                <h3 className="gr-h3">Šta firmama {g.iz} najčešće treba</h3>
                <ul className="gr-lista">{POTREBE[g.slug].map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
            {g.dodatno && (
              <div className="gr-par gr-par--jos">
                {g.dodatno.map((d) => (
                  <div key={d.naslov}>
                    <h2 className="gr-h2">{d.naslov}</h2>
                    <p className="gr-tekst" dangerouslySetInnerHTML={{ __html: marked.parseInline(d.tekst) }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <section className="st-dio gr-primjer" aria-labelledby="primjer">
          <div className="st-sirina iz-dvije">
            <div>
              <h2 className="st-h2" id="primjer">Kako bismo složili <span>Vašu stranicu.</span></h2>
              <p className="gr-tekst">Izmišljen primjer: {primjer.firma}. Kupac u Google piše {primjer.upiti.map((u) => `„${u}“`).join(' ili ')}, pa stranica treba imati:</p>
              <ul className="gr-lista">{primjer.plan.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div>
              <h3 className="gr-h3">Upišite naziv svoje firme</h3>
              <SkicaUzivo pocetna={primjer.skica} ime={`Vaša firma ${g.ime}`} dugme={false} />
            </div>
          </div>
        </section>
        <section className="st-dio iz-pitanja" aria-labelledby="pitanja">
          <div className="st-sirina iz-dvije">
            <h2 className="st-h2" id="pitanja">Česta pitanja <span>{g.iz}.</span></h2>
            <CestaPitanja lista={pitanjaGrada(g).map((x) => ({ p: x.q, html: marked.parseInline(x.a) }))} />
          </div>
        </section>
      </article>
      <Povezano kontekst={{ tip: 'grad', g }} />
      <ZavrsniPoziv
        nad={`Za firme ${g.iz}`}
        naslov="Šta treba Vašoj firmi?"
        opis="Pošaljite šta nudite i šta Vam treba. Odgovaramo lično i pripremamo ponudu prema obimu."
        dugme="Pišite nam na WhatsApp"
        ili="ili nazovite"
        poruka={`Dobar dan, zanima me ponuda za firmu ${g.iz}. Bavimo se: `}
        className="iz-kraj"
      />
    </div>
  )
}
