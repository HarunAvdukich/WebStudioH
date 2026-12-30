import SkicaUzivo from './SkicaUzivo.jsx'
import Izlog from './Izlog.jsx'
import Tabla from '../ai/Tabla.jsx'
import { waLink } from '../../lib/whatsapp.js'
import Gradovi from './Gradovi.jsx'
import GoogleRecenzije, { GoogleOcjena } from '../stranica/GoogleRecenzije.jsx'
import { recenzije } from '../../recenzije.js'
import { POCETNA } from '../../mjerenja.js'
import { datum } from '../../brojke.js'
import './naslovna.css'

// Početna na oba jezika (/ i /en). Tekst je u src/naslovna.js i src/naslovna.en.js, a zaglavlje
// i podnožje su isti kao na ostalim stranicama (okvir/).
// Redoslijed prati pitanja kupca: kako bi izgledala moja, šta ste već uradili, koliko košta,
// kad plaćam, ko ste vi, imate li primjer za moj posao.
const TEL = 'tel:+387603000751'
const van = { target: '_blank', rel: 'noopener' }
const PSI = 'https://pagespeed.web.dev/analysis?url=https://hunar.ba/&form_factor=desktop'

const PETLJA = 'M0,0 V159 A149,149 0 0 0 298,159 V96.009 A57,57 0 0 0 220,149 V159 A71,71 0 0 1 78,159 V0 Z'

function Ik({ d, sw = 2, children, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {d ? <path d={d} /> : children}
    </svg>
  )
}

const STRELICA = 'M5 12h14M13 6l6 6-6 6'
const WA_IK = 'M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z'
const TEL_IK = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z'

const KANAL_IK = {
  skica: <Ik d={STRELICA} />,
  whatsapp: <Ik d={WA_IK} />,
  viber: <Ik d="M4 5h16v11H8l-4 4z" />,
  mail: <Ik><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Ik>,
}

function Petlja() {
  return (
    <svg className="petlja crta" viewBox="-10 -10 446 330" aria-hidden="true">
      <path pathLength="1" d={PETLJA} />
      <path pathLength="1" d={PETLJA} transform="rotate(180 213 154)" />
    </svg>
  )
}

// Link: `van` otvara novu karticu, `direktno` preskače zavjesu (statični demo).
const L = ({ l, children, ...r }) => (
  <a href={l.link} {...(l.van ? van : {})} {...(l.direktno ? { 'data-bez-zavjese': '' } : {})} {...r}>{children}</a>
)

function Naslov({ t, opis }) {
  return (
    <div className="sek-zag">
      <h2 className="n2">{t[0]} <span>{t[1]}</span></h2>
      {opis && <p>{opis}</p>}
    </div>
  )
}

// Uz tri rada stoje riječi klijenta, a uz rad bez odobrene recenzije druga brojka.
function Rad({ r, t, jezik }) {
  const k = recenzije[r.id]
  const navod = jezik === 'en' ? ['“', '”'] : ['„', '“']
  const brojke = r.brojke || [{ broj: r.broj, uz: r.uz }]
  return (
    <article className="rad">
      <div className="tekst">
        <p className="nad">{r.nad}</p>
        <h3>{r.ime}</h3>
        <p>{r.opis}</p>
        {brojke.map((b, i) => (
          <p className="mjera" key={b.uz}><b>{b.broj}</b> {b.uz}{i === brojke.length - 1 && <> <span>({r.datum})</span></>}</p>
        ))}
        {k && <blockquote><p>{navod[0]}{k[jezik]}{navod[1]}</p></blockquote>}
        <p className="linkovi">
          <a href={r.url || k.put} {...van}>{t.otvori} {r.koga || r.ime}</a>
          <a href={r.put}>{t.studija}</a>
        </p>
      </div>
      <div className="slika"><img src={r.slika.src} width={r.slika.w} height={r.slika.h} loading="lazy" decoding="async" alt={r.slika.alt} /></div>
    </article>
  )
}

export default function Naslovna({ t }) {
  const { hero, radovi, izlog, tabla, poslovi, sve, usluge, koraci, ko, mjerenja, djelatnosti, pitanja, poziv, ui } = t
  return (
    <div className="h" lang={t.jezik}>
      <section className="hero">
        <div className="okvir hero-mreza">
          <div>
            <p className="znacka">{hero.znacka}</p>
            <h1 className="naslov"><span>{hero.naslov[0]}</span> <span className="tise">{hero.naslov[1]} <em>{hero.naslov[2]}</em>.</span></h1>
            <p className="uvod"><b>{hero.uvod[0]}</b> {hero.uvod[1]}</p>
            {hero.ponuda && (
              <ul className="ponuda">
                {hero.ponuda.map((p) => (
                  <li key={p.ime}>
                    <a href={p.link}><b>{p.ime}</b><span>{p.opis}</span><em>{p.cijena}</em><Ik d={STRELICA} /></a>
                  </li>
                ))}
              </ul>
            )}
            <div className="akcije">
              <L l={ui.skica} className="dugme zlatno">{ui.skica.tekst}</L>
              <a className="dugme drugo" href={t.WA} {...van}><Ik d={WA_IK} /><span>{ui.whatsapp}</span></a>
            </div>
            {/* samo telefon: radovi se vide na prvom ekranu, a vode na dio ispod */}
            <p className="rade">
              <span>{hero.rade}</span>
              {radovi.lista.map((r) => (
                <a key={r.id} href="#radovi"><img src={`/radovi/${r.id}-mini.webp`} width="270" height="173" loading="lazy" decoding="async" alt="" />{r.ime}</a>
              ))}
            </p>
            <ul className="kuke">
              {hero.kuke.map((k) => <li key={k.b}><b>{k.b}</b>{k.s}</li>)}
              <li><GoogleOcjena jezik={t.jezik} /></li>
            </ul>
          </div>
          <div className="scena-skz">{izlog ? <Izlog t={izlog} jezik={t.jezik} /> : <SkicaUzivo jezik={t.jezik} />}</div>
        </div>
      </section>

      <section className="sek" id="radovi">
        <div className="okvir">
          <Naslov t={radovi.naslov} opis={radovi.opis} />
          <div className="radovi" role="region" aria-label={radovi.naslov.join(' ')} tabIndex={0}>
            {radovi.lista.map((r) => <Rad key={r.id} r={r} t={radovi} jezik={t.jezik} />)}
          </div>
          <div className="jos">
            <p><b>{radovi.jos[0]}</b> {radovi.jos[1]}</p>
            <a className="dugme drugo" href={radovi.svi.link}>{radovi.svi.tekst}</a>
          </div>
        </div>
      </section>

      {tabla && (
        <section className="sek bez-vrha" id="tabla">
          <div className="okvir tabla-mreza">
            <div>
              <h2 className="n2">{tabla.naslov[0]} <span>{tabla.naslov[1]}</span></h2>
              <p className="tabla-uvod">{tabla.uvod}</p>
              <ol className="tabla-koraci">
                {tabla.koraci.map((k) => <li key={k.b}><b>{k.b}</b> {k.s}</li>)}
              </ol>
              <p className="tabla-cijena"><b>{tabla.cijena}</b> {tabla.uz}</p>
              <a className="dugme zlatno" href={waLink(tabla.poruka)} {...van}><Ik d={WA_IK} />{tabla.dugme}</a>
            </div>
            <Tabla t={tabla} />
          </div>
          <div className="okvir poslovi">
            <h3>{poslovi.naslov}</h3>
            <dl>
              {poslovi.grupe.map((g) => <div key={g.ime}><dt>{g.ime}</dt><dd>{g.lista}</dd></div>)}
            </dl>
            <a className="dugme drugo" href={poslovi.link}>{poslovi.dugme}</a>
          </div>
        </section>
      )}

      {sve && (
        <section className="sek bez-vrha" id="sve">
          <div className="okvir">
            <Naslov t={sve.naslov} opis={sve.opis} />
            <div className="sve-mreza">
              {sve.grupe.map((g) => (
                <div key={g.ime}>
                  <h3>{g.ime}</h3>
                  <ul>
                    {g.lista.map((s) => <li key={s.ime}><L l={s}><b>{s.ime}</b><span>{s.opis}</span></L></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sek bez-vrha" id="cijene">
        <div className="okvir cjenik">
          <div className="lijevo">
            <h2 className="n2">{usluge.naslov[0]} <span>{usluge.naslov[1]}</span></h2>
            <p>{usluge.opis}</p>
            <a className="dugme drugo" href={usluge.sve.link}>{usluge.sve.tekst}</a>
          </div>
          <ul className="cj-lista">
            {usluge.lista.map((u) => (
              <li key={u.ime}>
                <a href={u.link}>
                  <b>{u.ime}</b>
                  <span className="cj-opis">{u.opis}</span>
                  <span className="cj-cijena">{u.cijena}</span>
                  <Ik d={STRELICA} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sek svijetla" id="placanje">
        <div className="okvir">
          <Naslov t={koraci.naslov} opis={koraci.opis} />
          <ol className="koraci">
            {koraci.lista.map((k) => (
              <li className={k.puno ? 'puno' : undefined} key={k.ime}>
                <p className="iznos"><span>{koraci.placate}</span> <b>{k.iznos}</b></p>
                <h3>{k.ime}</h3>
                <p>{k.opis}</p>
              </li>
            ))}
          </ol>
          <ul className="uz">
            {koraci.uz.map((u) => (
              <li key={u.naslov}>
                <h3>{u.naslov}</h3>
                <p>{u.tekst}</p>
                <L l={u}>{u.dugme}<Ik d={STRELICA} /></L>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sek" id="ko">
        <div className="okvir ko">
          <div>
            <h2 className="n2">{ko.naslov[0]} <span>{ko.naslov[1]}</span></h2>
            <p className="ko-ime"><b>{ko.ime}</b> {ko.uloga}</p>
            <p>{ko.tekst}</p>
            <p>{ko.vrijeme}</p>
            <div className="akcije">
              <a className="dugme zlatno" href={TEL}><Ik d={TEL_IK} />{t.telefon}</a>
              <a className="dugme drugo" href={ko.vise.link}>{ko.vise.tekst}</a>
            </div>
          </div>
          <GoogleRecenzije jezik={t.jezik} />
        </div>
        <div className="okvir">
          <div className="mjerenja">
            <p><b>{mjerenja.naslov}</b> {mjerenja.opis.replace('{datum}', datum(POCETNA.datum, t.jezik))}</p>
            <dl>
              {['brzina', 'pristupacnost', 'seo'].map((m) => <div key={m}><dt>{mjerenja.stavke[m]}</dt><dd>{POCETNA[m]}</dd></div>)}
              <div><dt>{mjerenja.stavke.veza}</dt><dd>A+</dd></div>
            </dl>
            <a href={PSI} {...van}>{mjerenja.dugme}<Ik d={STRELICA} /></a>
          </div>
        </div>
      </section>

      {djelatnosti && (
        <section className="sek bez-vrha" id="djelatnosti">
          <div className="okvir djel">
            <div>
              <h2 className="n2">{djelatnosti.naslov[0]} <span>{djelatnosti.naslov[1]}</span></h2>
              <p className="djel-opis">{djelatnosti.opis}</p>
              <ul className="djel-lista">
                {djelatnosti.lista.map((d) => <li key={d.link}><a href={d.link}>{d.ime}</a></li>)}
              </ul>
            </div>
            <Gradovi gradovi={t.gradovi} naslov={djelatnosti.gradovi} />
          </div>
        </section>
      )}

      <section className="sek bez-vrha" id="pitanja">
        <div className="okvir faq-mreza">
          <div className="lijevo">
            <h2 className="n2">{pitanja.naslov[0]} <span>{pitanja.naslov[1]}</span></h2>
            <p>{pitanja.opis}</p>
            <a className="dugme drugo" href={t.WA} {...van}>{pitanja.dugme}</a>
          </div>
          <div>
            {pitanja.lista.map((p) => (
              <details key={p.q}>
                <summary>{p.q}<span className="plus"><Ik d="M12 5v14M5 12h14" sw={2.2} /></span></summary>
                <p className="odg">{p.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="poziv">
        <div className="poziv-kutija">
          <Petlja />
          <div>
            <h2>{poziv.naslov}</h2>
            <p>{poziv.opis}</p>
          </div>
          <div className="kanali">
            {poziv.kanali.map((k) => (
              <L l={k} className={'kanal' + (k.vrsta === 'skica' ? ' zlatni' : '')} key={k.vrsta}>
                {KANAL_IK[k.vrsta]}<div>{k.ime}<span>{k.opis}</span></div><Ik className="str" d={STRELICA} />
              </L>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
