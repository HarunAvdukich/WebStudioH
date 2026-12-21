import { useEffect, useState } from 'react'
import { poc, km, mn, OSNOVA } from './podaci'
import { AGENTICE, GLAVNA_RECENZIJA, RECENZIJE, PITANJA, MAIL, TEL, TEL_T, wa, radi } from './firma'
import { Klizac } from './Ponuda'
import { Brojke } from './Brojke'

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

export const Agentice = ({ samo }) => (
  <section className="agentice" id="agentice" aria-labelledby="agentice-n">
    <h2 id="agentice-n">S kim ćete razgovarati</h2>
    <div className="tri">
      {AGENTICE.map((a) => (
        <div key={a.k} className="agentica">
          <img src={`${OSNOVA}/tim/${a.slika}.webp`} alt={a.ime} loading="lazy" />
          <h3>{a.ime}</h3>
          <a className="dugme lim" href={`tel:${a.tel}`}>Nazovite {a.koga}<b>{a.telT}</b></a>
          <p><a href={`mailto:${a.mail}`}>Pošaljite email</a><button type="button" onClick={() => samo(a.k)}>Vodi {poc.broj[a.k]} {mn(poc.broj[a.k], 'nekretninu', 'nekretnine', 'nekretnina')}</button></p>
        </div>
      ))}
    </div>
  </section>
)

export const Recenzije = () => (
  <section className="recenzije" aria-label="Recenzije sa Googlea">
    <figure className="glavna"><blockquote>{GLAVNA_RECENZIJA.t}</blockquote><figcaption>{GLAVNA_RECENZIJA.i}, recenzija na Googleu</figcaption></figure>
    <div>{RECENZIJE.map((r) => <figure key={r.i} lang={r.l}><blockquote>{r.t}</blockquote><figcaption>{r.i}</figcaption></figure>)}</div>
  </section>
)

export const Pitanja = () => (
  <section className="pitanja" id="pitanja" aria-labelledby="pitanja-n">
    <h2 id="pitanja-n">Šta nas ljudi najčešće pitaju</h2>
    <div>{PITANJA.map(([p, o], i) => <details key={p} open={i < 1}><summary>{p}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /><path className="usp" d="M12 4v16" /></svg></summary><p>{o}</p></details>)}</div>
  </section>
)

const MREZE = [['Facebook', 'https://www.facebook.com/emporium.brcko'], ['Instagram', 'https://www.instagram.com/emporiumnekretnine'], ['TikTok', 'https://www.tiktok.com/@emporiumnekretnine'], ['LinkedIn', 'https://www.linkedin.com/company/emporium-nekretnine']]
export function Podnozje() {
  const [s, setS] = useState(null)
  useEffect(() => { const t = () => setS(radi()); t(); const i = setInterval(t, 60000); return () => clearInterval(i) }, [])
  const w = wa('Dobar dan, imam pitanje u vezi nekretnine.')
  return (
    <>
      <footer id="kontakt">
        <div className="poziv"><h2>Nazovite nas</h2><a className="broj-tel" href={`tel:${TEL}`}>{TEL_T}</a><p>{s ? `${s.t}. ` : ''}Ponedjeljak do petak od 9 do 17 h, subota od 9 do 14 h.</p></div>
        <div className="adresa">
          <img src={`${OSNOVA}/logo-svijetao.svg`} alt="Emporium Nekretnine" width="400" height="207" loading="lazy" />
          <p>Ive Andrića 11, Brčko<br /><a href="https://www.google.com/maps/search/?api=1&query=Emporium+Nekretnine+Br%C4%8Dko" target="_blank" rel="noopener">Pokaži na karti</a></p>
          <p><a href={w} target="_blank" rel="noopener">Pišite na WhatsApp</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
          <p className="mreze">{MREZE.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noopener">{t}</a>)}</p>
        </div>
        <p className="hunar">Skica početne stranice. Izradio <a href="https://hunar.ba" target="_blank" rel="noopener">hunar</a></p>
      </footer>
      <div className="traka"><a className="dugme lim" href={`tel:${TEL}`}>Nazovite</a><a className="dugme bijelo" href={w} target="_blank" rel="noopener">WhatsApp</a></div>
    </>
  )
}
