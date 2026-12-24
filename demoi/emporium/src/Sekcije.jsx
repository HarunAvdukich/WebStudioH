import { useEffect, useState } from 'react'
import { poc, km, slika, OSNOVA } from './podaci'
import { BLOG, spisak, van } from './Prvi'
import { doma, linkNekretnine } from './put'
import { Znak } from './Brojke'
import { AGENTICE, RECENZIJE, PITANJA, OCJENA, MAIL, TEL, TEL_T, GOOGLE, wa, radi } from './firma'
import NATPISI from './karta.json'

const KORACI = [['Fotografije i video', 'Napravimo ih za Vaš oglas.'], ['Oglas i pregovori', 'Oglasimo i pregovaramo umjesto Vas.'], ['Papiri i notar', 'Skupimo papire i zakažemo notara.'], ['Isplata', 'Organizujemo isplatu.']]
const PRODAJEM = [['Stan', 'stan'], ['Kuća', 'kuću'], ['Zemljište', 'zemljište'], ['Poslovni prostor', 'poslovni prostor']]
export function Prodajete() {
  const [sta, setSta] = useState('stan')
  return (
    <section className="pro" id="prodajete" aria-labelledby="prodajete-n">
      <div className="pro-t">
        <h2 id="prodajete-n">Prodajete? Vodimo Vas do isplate.</h2>
        <ol className="kor4">{KORACI.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ol>
      </div>
      <div className="pro-s">
        <img src={`${OSNOVA}/velike/47694.webp`} alt="Auto Emporium Nekretnina ispred kuće" width="1200" height="800" loading="lazy" />
        <div className="pon">
          <p id="sta-n">Šta prodajete?</p>
          <div className="red" role="group" aria-labelledby="sta-n">{PRODAJEM.map(([n, q]) => <button key={q} className="cip" type="button" aria-pressed={sta === q} onClick={() => setSta(q)}>{n}</button>)}</div>
          <a className="dugme tam" href={wa(`Dobar dan, želim prodati ${sta}. Kad možete doći pogledati?`)} target="_blank" rel="noopener">Ponudite {sta}</a>
        </div>
      </div>
    </section>
  )
}

// Sve tri zajedno, na jednoj podlozi, a ispod svake njen broj telefona. Zvanje je isto, pa stoji jednom.
// Broj uz agenticu je isti broj koji klik otvori: posebno prodaja, posebno najam.
export const Agentice = () => (
  <section className="ag" id="agenti" aria-labelledby="agenti-n">
    <div className="nas"><h2 id="agenti-n">Naši agenti</h2><p>Svaku nekretninu vodi jedna od njih. Nazovite je direktno.</p></div>
    <div className="tim">
      {AGENTICE.map((a) => (
        <article key={a.k}>
          <img className="por" src={`${OSNOVA}/tim/${a.slika}.webp`} alt={a.ime} width="640" height="491" loading="lazy" />
          <div className="tj">
            <h3>{a.ime}</h3>
            <a className="broj-a" href={`tel:${a.tel}`} aria-label={`Nazovite ${a.koga}, ${a.telT}`}><Znak z="tel" />{a.telT}</a>
            <p><a className="veza" href={wa(`Dobar dan ${a.k}, imam pitanje u vezi nekretnine.`, a.tel)} target="_blank" rel="noopener">WhatsApp</a><a className="veza" href={`mailto:${a.mail}`}>Email</a></p>
            <ul className="tri" aria-label={`Iz ponude koju vodi ${a.ime}`}>{poc.vodi[a.k].map((x) => <li key={x.id}><a href={linkNekretnine(x)} data-foto="" aria-label={`${x.n}, ${km(x.c)}`}><span className="film"><img src={slika(x)} alt="" width="640" height="427" loading="lazy" /></span>{km(x.c)}</a></li>)}</ul>
            <p><a className="veza" href={`${OSNOVA}/nekretnine?g=${a.k}`}>{poc.broj[`prodaja-${a.k}`]} u prodaji</a><a className="veza" href={`${OSNOVA}/nekretnine?a=najam&g=${a.k}`}>{poc.broj[`najam-${a.k}`]} u najmu</a></p>
          </div>
        </article>
      ))}
    </div>
  </section>
)

const ZVIJEZDA = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z'
// Znak Googlea i zvjezdica su jednom u stranici (symbol), a recenzije ih samo ponove (use).
export const Simboli = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <symbol id="zv" viewBox="0 0 24 24"><path d={ZVIJEZDA} /></symbol>
    <symbol id="g-znak" viewBox="0 0 48 48"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.1z" /><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.6-3.9-12.3-9.1H4.4v5.7C8 41.1 15.4 46 24 46z" /><path fill="#FBBC05" d="M11.7 28.2c-.4-1.3-.7-2.7-.7-4.2s.3-2.9.7-4.2v-5.7H4.4C2.9 17.1 2 20.4 2 24s.9 6.9 2.4 9.9l7.3-5.7z" /><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 29.9 2 24 2 15.4 2 8 6.9 4.4 14.1l7.3 5.7c1.7-5.2 6.6-9.1 12.3-9.1z" /></symbol>
  </svg>
)
const Zvijezde = ({ o = 5 }) => (
  <span className="zvj" role="img" aria-label={`Ocjena ${String(o).replace('.', ',')} od 5`}>{[0, 1, 2, 3, 4].map((z) => <svg key={z} aria-hidden="true">{o - z < 1 && <use href="#zv" className="pr" />}<use href="#zv" style={o - z < 1 ? { clipPath: `inset(0 ${Math.round((1 - o + z) * 100)}% 0 0)` } : undefined} /></svg>)}</span>
)
// Duga recenzija pokaže prvi pasus, a ostatak je doslovno iza "Cijela recenzija".
export const Recenzija = ({ r }) => {
  const [p, ...jos] = r.t.split('\n\n')
  return (
    <figure>
      <blockquote><p>{p}</p>{jos.length > 0 && <details><summary>Cijela recenzija</summary>{jos.map((q) => <p key={q}>{q}</p>)}</details>}</blockquote>
      <figcaption>
        <span className="ko">{r.i}<Zvijezde /></span>
        <svg className="g-znak" role="img" aria-label="Google"><use href="#g-znak" /></svg>
      </figcaption>
    </figure>
  )
}
// Jedna recenzija krupno, ostale sitnije ispod nje. Na telefonu se listaju prstom.
export const Recenzije = () => (
  <section className="rec" aria-labelledby="recenzije-n">
    <Simboli />
    <div className="ocj">
      <h2 id="recenzije-n">Recenzije na Googleu</h2>
      <p className="br">{String(OCJENA.o).replace('.', ',')}</p>
      <div><Zvijezde o={OCJENA.o} /><p>Prosjek iz {OCJENA.n} recenzije</p></div>
      <a className="veza" href={GOOGLE} target="_blank" rel="noopener">Pročitajte sve na Googleu</a>
    </div>
    <div className="cit">{[1, 0, 2, 3, 4, 5].map((i) => <Recenzija key={i} r={RECENZIJE[i]} />)}</div>
  </section>
)

// Kratak odgovor je najkrupniji, pa se pročita u prolazu; ništa se ne otvara.
export const Pitanja = () => (
  <section className="bijela" id="pitanja" aria-labelledby="pitanja-n">
    <h2 id="pitanja-n">Šta nas ljudi najčešće pitaju</h2>
    <dl className="pit2">
      {PITANJA.map(([p, o, d]) => <div key={p}><dt>{p}</dt><dd><b>{o}</b> {d}</dd></div>)}
      <div className="drugo"><dt>Imate drugo pitanje?</dt><dd><a className="dugme obris" href={wa('Dobar dan, imam pitanje.')} target="_blank" rel="noopener">Pišite na WhatsApp</a></dd></div>
    </dl>
  </section>
)

// Zvanični znakovi mreža.
const MREZE = [
  ['Facebook', 'https://www.facebook.com/emporium.brcko', 'M13.9 24v-8.5h2.8l.5-3.4h-3.3V9.8c0-1 .5-1.9 2-1.9h1.5V5s-1.4-.2-2.7-.2c-2.7 0-4.5 1.6-4.5 4.6v2.7h-3v3.4h3V24z'],
  ['Instagram', 'https://www.instagram.com/emporiumnekretnine', 'M7.5 1.7h9a5.8 5.8 0 0 1 5.8 5.8v9a5.8 5.8 0 0 1-5.8 5.8h-9a5.8 5.8 0 0 1-5.8-5.8v-9a5.8 5.8 0 0 1 5.8-5.8zm0 2.1a3.7 3.7 0 0 0-3.7 3.7v9a3.7 3.7 0 0 0 3.7 3.7h9a3.7 3.7 0 0 0 3.7-3.7v-9a3.7 3.7 0 0 0-3.7-3.7zM12 6.6a5.4 5.4 0 1 1 0 10.8 5.4 5.4 0 0 1 0-10.8zm0 2.1a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6zm5.6-3.6a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z'],
  ['TikTok', 'https://www.tiktok.com/@emporiumnekretnine', 'M12.5 0h3.9c.1 1.5.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8v4c-1.4 0-2.9-.3-4.2-1-.6-.2-1.1-.5-1.6-.9v8.8c-.1 1.4-.6 2.8-1.4 3.9a7.4 7.4 0 0 1-5.9 3.2 7.3 7.3 0 0 1-7.7-6.7v-1.5a7.5 7.5 0 0 1 8.7-6.7v4.5c-1-.3-2.1-.2-3 .4-.6.4-1.1 1-1.4 1.7-.2.5-.1 1.1-.1 1.6.2 1.7 1.8 3 3.5 2.9 1.1 0 2.2-.7 2.8-1.6.2-.4.4-.7.4-1.1.1-1.8.1-3.6.1-5.4z'],
  ['LinkedIn', 'https://www.linkedin.com/company/emporium-nekretnine', 'M20.4 20.5h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.5H3.6V9h3.5z'],
]
// Karta je nacrtana od pravih ulica (karta.py, OpenStreetMap) u bojama sajta; klik vodi u Google navigaciju.
const PUT = 'https://www.google.com/maps/dir/?api=1&destination=44.875174,18.810474'
const STUPCI = [
  ['Prodaja', spisak('prodaja').slice(1)],
  ['Izdavanje', spisak('najam').slice(1)],
  ['Agencija', [[`${OSNOVA}/o-nama`, 'O nama'], poc.ekskluzivno.length > 0 && [doma('#ekskluzivno'), 'Ekskluzivno'], [doma('#prodajete'), 'Prodajete?'], [doma('#agenti'), 'Naši agenti'], [BLOG, 'Blog']].filter(Boolean)],
]

// Dugmad na dnu telefona stoje uvijek. Stranica nekretnine ima svoja: poziv agentici koja je vodi.
export function Podnozje({ bezTrake }) {
  const [s, setS] = useState(null)
  useEffect(() => { const t = () => setS(radi()); t(); const i = setInterval(t, 60000); return () => clearInterval(i) }, [])
  const w = wa('Dobar dan, imam pitanje u vezi nekretnine.')
  return (
    <>
      <footer className="pod" id="kontakt">
        <div className="pod-g">
          <div className="pod-k">
            <h2>Nazovite ili dođite</h2>
            <a className="tel" href={`tel:${TEL}`}>{TEL_T}</a>
            <div className="red"><a className="dugme lim" href={w} target="_blank" rel="noopener">Pišite na WhatsApp</a><a className="dugme natam" href={`mailto:${MAIL}`}>Pošaljite email</a></div>
            <dl><dt>Kancelarija</dt><dd>Ive Andrića 11, 76100 Brčko</dd><dt>Radno vrijeme</dt><dd>Ponedjeljak do petak 9 do 17 h<br />Subota 9 do 14 h{s && <><br /><span className={`sad${s.otvoreno ? ' da' : ''}`}>{s.t}</span></>}</dd></dl>
          </div>
          <div className="kar2">
            <div className="plat" aria-hidden="true">
              <img src={`${OSNOVA}/karta.svg`} alt="" width="720" height="460" loading="lazy" />
              {NATPISI.map(([t, x, y, u]) => <span key={t} style={{ '--x': x, '--y': y, '--u': `${u}deg` }}>{t}</span>)}
            </div>
            <svg className="igl" viewBox="0 0 48 60" aria-hidden="true"><path className="t" d="M24 1a22 22 0 0 1 22 22c0 14-15 26-22 36C17 49 2 37 2 23A22 22 0 0 1 24 1z" /><path className="z" d="M14 33V20M19 33V14M24 33V17M29 33V12M34 33V19" /></svg>
            <a className="tu" href={PUT} target="_blank" rel="noopener"><b>Ive Andrića 11, Brčko</b><span>Otvorite navigaciju</span></a>
            <a className="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
          </div>
        </div>
        <div className="stu">
          <a href={doma()} aria-label="Emporium Nekretnine, početna"><img src={`${OSNOVA}/logo-svijetao.svg`} alt="" width="400" height="207" loading="lazy" /></a>
          {STUPCI.map(([n, l]) => <nav key={n} aria-label={`${n}, podnožje`}><h3>{n}</h3><ul>{l.map(([h, t, b]) => <li key={h}><a href={h} {...van(h)}>{t}{b && <span>{b}</span>}</a></li>)}</ul></nav>)}
          <nav aria-label="Društvene mreže"><h3>Pratite nas</h3><ul>{MREZE.map(([t, h, d]) => <li key={t}><a href={h} target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{t}</a></li>)}</ul></nav>
        </div>
        <div className="dno"><a href={`mailto:${MAIL}`}>{MAIL}</a><span>Skica sajta. Izradio <a href="https://hunar.ba" target="_blank" rel="noopener">hunar</a></span></div>
      </footer>
      {!bezTrake && <div className="traka"><a className="dugme lim" href={`tel:${TEL}`}>Nazovite</a><a className="dugme natam" href={w} target="_blank" rel="noopener">WhatsApp</a></div>}
    </>
  )
}
