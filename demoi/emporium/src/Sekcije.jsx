import { useEffect, useState } from 'react'
import { poc, km, uUrl, OSNOVA } from './podaci'
import { doma } from './put'
import { AGENTICE, RECENZIJE, PITANJA, MAIL, TEL, TEL_T, GOOGLE, wa, radi } from './firma'
import { Brojke } from './Brojke'

// Klizač sa dugmadima minus i plus, za one kojima je povlačenje teško.
function Klizac({ id, t, v, na, min, max, korak, vrijednost }) {
  const d = (p) => na(Math.max(min, Math.min(max, v + p)))
  return (
    <div className="klizac">
      <label htmlFor={id}>{t}</label>
      <button type="button" aria-label="Manje" disabled={v <= min} onClick={() => d(-korak * 2)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /></svg></button>
      <input id={id} type="range" min={min} max={max} step={korak} value={v} style={{ '--p': (v - min) / (max - min) }} aria-valuetext={vrijednost} onChange={(e) => na(+e.target.value)} />
      <button type="button" aria-label="Više" disabled={v >= max} onClick={() => d(korak * 2)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M12 4v16" /></svg></button>
    </div>
  )
}

export function Prodajete() {
  const [c, setC] = useState(150000)
  return (
    <section className="prodajete" id="prodajete" aria-labelledby="prodajete-n">
      <div className="tekst">
        <h2 id="prodajete-n">Prodajete? Vodimo Vas do isplate.</h2>
        <p>Napravimo fotografije i video, oglasimo nekretninu, pregovaramo umjesto Vas, skupimo papire, zakažemo notara i organizujemo isplatu.</p>
      </div>
      <img className="auto" src={`${OSNOVA}/velike/47694.webp`} alt="Auto Emporium Nekretnina parkiran ispred kuće" width="1200" height="800" loading="lazy" />
      <div className="racun">
        <Klizac id="trazim" t={<>Tražim <b>{km(c)}</b></>} v={c} na={setC} min={20000} max={600000} korak={5000} vrijednost={km(c)} />
        <div className="provizije">
          {[[2, 'Prodajemo samo mi'], [3, 'Oglašavate i kod drugih']].map(([p, i]) => (
            <div key={p}><h3>{i}</h3><p>Vama ostaje</p><p className="ostaje"><Brojke n={(c * (100 - p)) / 100} /> <span>KM</span><span className="skriven">{km((c * (100 - p)) / 100)}</span></p><p>Naša provizija je {p}%, to je {km((c * p) / 100)}.</p></div>
          ))}
        </div>
        <a className="dugme bijelo" href={wa(`Dobar dan, želim prodati nekretninu. Tražim oko ${km(c)}. Kad možete doći pogledati?`)} target="_blank" rel="noopener">Ponudite svoju nekretninu</a>
      </div>
    </section>
  )
}

// Broj uz agenticu je isti broj koji klik otvori: posebno prodaja, posebno najam.
export const Agentice = () => (
  <section className="agentice" id="agentice" aria-labelledby="agentice-n">
    <h2 id="agentice-n">S kim ćete razgovarati</h2>
    <div className="tim">
      {AGENTICE.map((a) => (
        <div key={a.k} className="agentica">
          <div className="portret"><img src={`${OSNOVA}/tim/${a.slika}.webp`} alt={a.ime} width="640" height="491" loading="lazy" /></div>
          <div className="o">
            <div>
              <h3>{a.ime}</h3>
              <a className="dugme obris" href={`tel:${a.tel}`}>Nazovite {a.koga} <b>{a.telT}</b></a>
            </div>
            <p>Vodi <a href={`${OSNOVA}/nekretnine?g=${a.k}`}>{poc.broj[`prodaja-${a.k}`]} u prodaji</a> i <a href={`${OSNOVA}/nekretnine?a=najam&g=${a.k}`}>{poc.broj[`najam-${a.k}`]} u najmu</a></p>
            <a className="mail" href={`mailto:${a.mail}`}>Pošaljite email</a>
          </div>
        </div>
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
export const Recenzija = ({ r, cls }) => (
  <figure className={cls}>
    <blockquote>{r.t.split('\n\n').map((p) => <p key={p}>{p}</p>)}</blockquote>
    <figcaption>
      <span className="ko">{r.i}<span className="zvjezdice" role="img" aria-label="Ocjena 5 od 5">{[0, 1, 2, 3, 4].map((z) => <svg key={z} aria-hidden="true"><use href="#zv" /></svg>)}</span></span>
      <svg className="g-znak" role="img" aria-label="Google"><use href="#g-znak" /></svg>
    </figcaption>
  </figure>
)
// Prva je najduža i stoji sama u koloni; ostale se dijele u dvije kolone.
export const Recenzije = () => (
  <section className="recenzije" aria-labelledby="recenzije-n">
    <Simboli />
    <div className="glava"><h2 id="recenzije-n">Šta kažu na Googleu</h2><a href={GOOGLE} target="_blank" rel="noopener">Pročitajte sve recenzije na Googleu</a></div>
    <div className="rec">
      <Recenzija r={RECENZIJE[0]} cls="glavna" />
      <div className="rec-kol">{RECENZIJE.slice(1).filter((_, j) => j % 2 === 0).map((r) => <Recenzija key={r.i} r={r} />)}</div>
      <div className="rec-kol">{RECENZIJE.slice(1).filter((_, j) => j % 2 === 1).map((r) => <Recenzija key={r.i} r={r} />)}</div>
    </div>
  </section>
)

export const Pitanja = () => (
  <section className="pitanja" id="pitanja" aria-labelledby="pitanja-n">
    <h2 id="pitanja-n">Šta nas ljudi najčešće pitaju</h2>
    <div>{PITANJA.map(([p, o], i) => <details key={p} open={i < 1}><summary>{p}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /><path className="usp" d="M12 4v16" /></svg></summary><p>{o}</p></details>)}</div>
  </section>
)

const MREZE = [['Facebook', 'https://www.facebook.com/emporium.brcko'], ['Instagram', 'https://www.instagram.com/emporiumnekretnine'], ['TikTok', 'https://www.tiktok.com/@emporiumnekretnine'], ['LinkedIn', 'https://www.linkedin.com/company/emporium-nekretnine']]
// Dugmad na dnu telefona. Stranica nekretnine ima svoja: poziv agentici koja je vodi.
// Karta je Googleova i učita se tek kad joj se kupac približi. Tačka je iz njihove stranice Kontakt.
const KARTA = `https://www.google.com/maps?q=${encodeURIComponent('Emporium Nekretnine, Ive Andrića 11, Brčko')}&ll=44.875184,18.810468&z=17&hl=bs&output=embed`
const PUT = 'https://www.google.com/maps/dir/?api=1&destination=44.875184,18.810468'
const lista = (f, t, n) => [`${OSNOVA}/nekretnine${uUrl(f)}`, t, n]
const B = poc.broj
const STUPCI = [
  ['Kupovina', [lista({ v: 'stan' }, 'Stanovi', B['prodaja-stan']), lista({ v: 'kuca' }, 'Kuće', B['prodaja-kuca']), lista({ v: 'zemljiste' }, 'Zemljišta', B['prodaja-zemljiste']), lista({ v: 'poslovni' }, 'Poslovni prostori', B['prodaja-poslovni']), lista({ v: 'garaza' }, 'Garaže', B['prodaja-garaza'])]],
  ['Najam', [lista({ a: 'najam', v: 'stan' }, 'Stanovi', B['najam-stan']), lista({ a: 'najam', v: 'poslovni' }, 'Poslovni prostori', B['najam-poslovni'])]],
  ['Agencija', [[`${OSNOVA}/o-nama`, 'O nama'], [doma('#prodajete'), 'Prodajete?'], [doma('#agentice'), 'Agentice'], [doma('#pitanja'), 'Pitanja']]],
]

export function Podnozje({ bezTrake }) {
  const [s, setS] = useState(null)
  useEffect(() => { const t = () => setS(radi()); t(); const i = setInterval(t, 60000); return () => clearInterval(i) }, [])
  const w = wa('Dobar dan, imam pitanje u vezi nekretnine.')
  return (
    <>
      <footer id="kontakt">
        <div className="f-kontakt">
          <h2>Nazovite ili dođite</h2>
          <a className="broj-tel" href={`tel:${TEL}`}>{TEL_T}</a>
          <p className="f-dugmad"><a className="dugme bijelo" href={w} target="_blank" rel="noopener">Pišite na WhatsApp</a><a className="dugme obris" href={`mailto:${MAIL}`}>Pošaljite email</a></p>
          <dl>
            <div><dt>Kancelarija</dt><dd>Ive Andrića 11, Brčko<br /><a href={PUT} target="_blank" rel="noopener">Kako do nas</a></dd></div>
            <div><dt>Radno vrijeme</dt><dd>Ponedjeljak do petak 9 do 17 h<br />Subota 9 do 14 h{s && <span className={`f-sad${s.otvoreno ? ' da' : ''}`}>{s.t}</span>}</dd></div>
          </dl>
        </div>
        <iframe className="f-karta" src={KARTA} title="Karta: Emporium Nekretnine, Ive Andrića 11, Brčko" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <div className="f-dno">
          <a className="f-logo" href={doma()} aria-label="Emporium Nekretnine, početna"><img src={`${OSNOVA}/logo-svijetao.svg`} alt="" width="400" height="207" loading="lazy" /></a>
          {STUPCI.map(([n, l]) => <nav key={n} aria-label={n}><h3>{n}</h3><ul>{l.map(([h, t, b]) => <li key={h}><a href={h}>{t}{b && <span>{b}</span>}</a></li>)}</ul></nav>)}
          <nav aria-label="Društvene mreže"><h3>Pratite nas</h3><ul>{MREZE.map(([t, h]) => <li key={t}><a href={h} target="_blank" rel="noopener">{t}</a></li>)}</ul></nav>
        </div>
        <p className="hunar"><a href={`mailto:${MAIL}`}>{MAIL}</a><span>Skica sajta. Izradio <a href="https://hunar.ba" target="_blank" rel="noopener">hunar</a></span></p>
      </footer>
      {!bezTrake && <div className="traka"><a className="dugme bijelo" href={`tel:${TEL}`}>Nazovite</a><a className="dugme obris" href={w} target="_blank" rel="noopener">WhatsApp</a></div>}
    </>
  )
}
