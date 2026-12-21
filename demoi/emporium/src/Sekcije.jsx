import { useEffect, useState } from 'react'
import { poc, km, OSNOVA } from './podaci'
import { AGENTICE, GLAVNA_RECENZIJA, RECENZIJE, PITANJA, MAIL, TEL, TEL_T, GOOGLE, wa, radi } from './firma'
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
        <h2 id="prodajete-n">Prodajete? Dođemo mi Vama.</h2>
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
        <a className="dugme ljub" href={wa(`Dobar dan, želim prodati nekretninu. Tražim oko ${km(c)}. Kad možete doći pogledati?`)} target="_blank" rel="noopener">Ponudite svoju nekretninu</a>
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
          <img src={`${OSNOVA}/tim/${a.slika}.webp`} alt={a.ime} width="640" height="491" loading="lazy" />
          <div className="o">
            <h3>{a.ime}</h3>
            <a className="dugme lim" href={`tel:${a.tel}`}>Nazovite {a.koga} <b>{a.telT}</b></a>
            <p>Vodi <a href={`${OSNOVA}/nekretnine?g=${a.k}`}>{poc.broj[`prodaja-${a.k}`]} u prodaji</a> i <a href={`${OSNOVA}/nekretnine?a=najam&g=${a.k}`}>{poc.broj[`najam-${a.k}`]} u najmu</a></p>
            <a className="mail" href={`mailto:${a.mail}`}>Pošaljite email</a>
          </div>
        </div>
      ))}
    </div>
  </section>
)

const Recenzija = ({ r, cls }) => { const l = /[\u0400-\u04ff]/; return <figure className={cls}><blockquote lang={l.test(r.t) ? 'sr-Cyrl' : undefined}>{r.t}</blockquote><figcaption lang={l.test(r.i) ? 'sr-Cyrl' : undefined}>{r.i}</figcaption></figure> }
export const Recenzije = () => (
  <section className="recenzije" aria-labelledby="recenzije-n">
    <div className="glava"><h2 id="recenzije-n">Šta kažu na Googleu</h2><a href={GOOGLE} target="_blank" rel="noopener">Pročitajte sve recenzije na Googleu</a></div>
    <div><Recenzija r={GLAVNA_RECENZIJA} cls="glavna" /><Recenzija r={RECENZIJE[2]} /></div>
    <div>{[0, 1, 3].map((i) => <Recenzija key={i} r={RECENZIJE[i]} />)}</div>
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
export function Podnozje({ bezTrake }) {
  const [s, setS] = useState(null)
  useEffect(() => { const t = () => setS(radi()); t(); const i = setInterval(t, 60000); return () => clearInterval(i) }, [])
  const w = wa('Dobar dan, imam pitanje u vezi nekretnine.')
  return (
    <>
      <footer id="kontakt">
        <div className="poziv"><h2>Nazovite nas</h2><a className="broj-tel" href={`tel:${TEL}`}>{TEL_T}</a><p>{s ? `${s.t}. ` : ''}Ponedjeljak do petak od 9 do 17 h, subota od 9 do 14 h.</p></div>
        <div className="adresa">
          <img src={`${OSNOVA}/logo-svijetao.svg`} alt="Emporium Nekretnine" width="400" height="207" loading="lazy" />
          <p>Ive Andrića 11, Brčko<br /><a href={GOOGLE} target="_blank" rel="noopener">Pokaži na karti</a></p>
          <p><a href={w} target="_blank" rel="noopener">Pišite na WhatsApp</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
          <p className="mreze">{MREZE.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noopener">{t}</a>)}</p>
        </div>
        <p className="hunar">Skica sajta. Izradio <a href="https://hunar.ba" target="_blank" rel="noopener">hunar</a></p>
      </footer>
      {!bezTrake && <div className="traka"><a className="dugme lim" href={`tel:${TEL}`}>Nazovite</a><a className="dugme bijelo" href={w} target="_blank" rel="noopener">WhatsApp</a></div>}
    </>
  )
}
