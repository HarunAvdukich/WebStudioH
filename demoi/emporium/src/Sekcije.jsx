import { useEffect, useMemo, useState } from 'react'
import { poc, budzet, km, broj, mn, cijena, slika, OSNOVA } from './podaci'
import { AGENTICE, GLAVNA_RECENZIJA, RECENZIJE, PITANJA, MAIL, TEL, TEL_T, wa, radi } from './firma'
import { Roletna, useVidljiv } from './Prozor'

const Raspon = ({ id, v, na, min, max, korak, children }) => (
  <label className="klizac" htmlFor={id}>
    <span>{children}</span>
    <input id={id} type="range" min={min} max={max} step={korak} value={v} style={{ '--p': (v - min) / (max - min) }} aria-valuetext={km(v)} onChange={(e) => na(+e.target.value)} />
  </label>
)

export function Budzet({ k, otvori, trebaKatalog }) {
  const [b, setB] = useState(120000)
  const r = useMemo(() => (k ? { stan: budzet(k, 'stan', b), kuca: budzet(k, 'kuca', b), zemljiste: budzet(k, 'zemljiste', b) } : poc.budzet), [k, b])
  // Stan i kuća su uvijek u istoj razmjeri; kad postanu veliki, zajedno se smanje.
  const najv = Math.max(13, Math.sqrt(r.stan?.m || 0), Math.sqrt(r.kuca?.m || 0))
  const Tlocrt = ({ m }) => <div className="tlocrt" style={{ '--s': Math.sqrt(m) / najv, '--m': 1 / najv }}><i /><b>{broj(m)} m²</b></div>
  const kol = [['stan', 'Stan', 'stan', 'stana', 'stanova'], ['kuca', 'Kuća', 'kuća', 'kuće', 'kuća'], ['zemljiste', 'Zemljište', 'parcela', 'parcele', 'parcela']]
  return (
    <section className="budzet" aria-labelledby="budzet-n" onPointerEnter={trebaKatalog} onFocus={trebaKatalog}>
      <div className="glava">
        <h2 id="budzet-n">Šta dobijete za {km(b)}?</h2>
        <Raspon id="budzet" v={b} na={(v) => { trebaKatalog(); setB(v) }} min={40000} max={500000} korak={5000}>Pomjerite svoj budžet</Raspon>
      </div>
      <div className="tri">
        {kol.map(([v, ime, j, d, p]) => {
          const o = r[v]
          return (
            <div key={v} className={`za za-${v}`}>
              <div className="crtez">{!o ? null : v === 'zemljiste' ? <div className="parcela"><b>{broj(o.m)} m²</b></div> : <Tlocrt m={o.m} />}</div>
              <h3>{ime}</h3>
              {o ? <>
                <p>{o.n === 1 ? 'Jedini oglas u toj cijeni.' : `Tipična veličina, ${o.n} ${mn(o.n, j, d, p)} u toj cijeni.`}</p>
                <a className="mali" href={`#n-${o.x.id}`} onClick={(e) => { e.preventDefault(); otvori(o.x) }}><img src={slika(o.x)} alt="" width="640" height="427" loading="lazy" /><span><b>{cijena(o.x)}</b>{o.x.n}</span></a>
              </> : <p>U toj cijeni trenutno nemamo nijedan oglas.</p>}
            </div>
          )
        })}
      </div>
      <p className="sitno">Stan i kuća su nacrtani u istoj razmjeri, krevet je 160×200 cm. Računamo oglase do 15% ispod te cijene, iz ponude od 21. 12. 2026. Nije procjena.</p>
    </section>
  )
}

export function Prodajete() {
  const [c, setC] = useState(150000)
  return (
    <section className="prodajete" id="prodajete" aria-labelledby="prodajete-n">
      <div className="lijevo">
        <h2 id="prodajete-n">Prodajete? Vodimo sve do isplate.</h2>
        <p>Napravimo fotografije i video, oglasimo nekretninu, pregovaramo umjesto Vas, skupimo papire, zakažemo notara i organizujemo isplatu.</p>
        <Raspon id="trazim" v={c} na={setC} min={20000} max={600000} korak={5000}><span>Koliko tražite za nekretninu?</span><b>{km(c)}</b></Raspon>
        <a className="dugme" href={wa(`Dobar dan, želim prodati nekretninu. Tražim oko ${km(c)}. Kad možete doći pogledati?`)} target="_blank" rel="noopener">Ponudite nekretninu</a>
      </div>
      <div className="provizije">
        {[[2, 'Ekskluzivno zastupanje', 'Prodaju vodimo samo mi, uz manju proviziju.'], [3, 'Obično posredovanje', 'Nekretninu možete oglasiti i kod drugih.']].map(([p, i, t]) => (
          <div key={p} className={`p${p}`}><h3>{i}</h3><p className="posto">{p}%</p><p>{t} Platite {km((c * p) / 100)}.</p><p className="ostaje">Vama ostaje <b>{km((c * (100 - p)) / 100)}</b></p></div>
        ))}
      </div>
    </section>
  )
}

const Lik = ({ a, otv, i }) => (
  <span className={`prozor veliki lik${otv ? ' otv' : ''}`} style={{ '--i': i * 3 }}><span className="okvir"><span className="otvor">
    <img src={`${OSNOVA}/tim/${a.slika}.webp`} alt={a.ime} loading="lazy" /><Roletna />
  </span></span><span className="klupica" aria-hidden="true" /></span>
)

export function Agentice({ samo }) {
  const [ref, v] = useVidljiv(0.3)
  return (
    <section className="agentice" id="agentice" aria-labelledby="agentice-n">
      <h2 id="agentice-n">Ko Vam otvara vrata</h2>
      <div className="tri" ref={ref}>
        {AGENTICE.map((a, i) => (
          <div key={a.k} className="agentica">
            <Lik a={a} otv={v} i={i} />
            <h3>{a.ime}</h3>
            <p><a href={`tel:${a.tel}`}>{a.telT}</a><a href={`mailto:${a.mail}`}>{a.mail.split('@')[0]}<wbr />@emporium-nekretnine.com</a></p>
            <button type="button" className="dugme sv" onClick={() => samo(a.k)}>{poc.broj[a.k]} {mn(poc.broj[a.k], 'nekretnina', 'nekretnine', 'nekretnina')}</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export const Recenzije = () => (
  <section className="recenzije" aria-label="Recenzije sa Googlea">
    <figure className="glavna"><blockquote>{GLAVNA_RECENZIJA.t}</blockquote><figcaption>{GLAVNA_RECENZIJA.i}, recenzija na Googleu</figcaption></figure>
    <div>{RECENZIJE.map((r) => <figure key={r.i} lang={r.l}><blockquote>{r.t}</blockquote><figcaption>{r.i}</figcaption></figure>)}</div>
  </section>
)

export const Pitanja = () => (
  <section className="pitanja" aria-labelledby="pitanja-n">
    <h2 id="pitanja-n">Prije nego nas nazovete</h2>
    <div>{PITANJA.map(([p, o], i) => <details key={p} open={i < 2}><summary>{p}<i aria-hidden="true" /></summary><p>{o}</p></details>)}</div>
  </section>
)

const MREZE = [['Facebook', 'https://www.facebook.com/emporium.brcko'], ['Instagram', 'https://www.instagram.com/emporiumnekretnine'], ['TikTok', 'https://www.tiktok.com/@emporiumnekretnine'], ['LinkedIn', 'https://www.linkedin.com/company/emporium-nekretnine']]
const SVJETLA = [1, 4, 9, 14]
export function Podnozje() {
  const [s, setS] = useState(null)
  useEffect(() => { const t = () => setS(radi()); t(); const i = setInterval(t, 60000); return () => clearInterval(i) }, [])
  return (
    <footer id="kontakt">
      <div className="kontakt">
        <img src={`${OSNOVA}/logo-svijetao.svg`} alt="Emporium Nekretnine" width="400" height="207" loading="lazy" />
        <p>Ive Andrića 11, Brčko<br /><a href={`tel:${TEL}`}>{TEL_T}</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
        <p>Ponedjeljak do petak 09 do 17 h, subota 09 do 14 h</p>
        <p className="mreze">{MREZE.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noopener">{t}</a>)}</p>
        <a className="dugme" href={wa('Dobar dan, imam pitanje u vezi nekretnine.')} target="_blank" rel="noopener">Pišite na WhatsApp</a>
      </div>
      <div className="noc">
        <div className="nz n1" aria-hidden="true"><i className="fasada" />{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className={`np${SVJETLA.includes(i) ? ' sv' : ''}`} />)}</div>
        <div className="nz n2"><i className="fasada" /><Lik a={AGENTICE[0]} otv={!!s?.otvoreno} i={0} /><p>{s ? s.t : 'Ive Andrića 11'}</p></div>
        <div className="nz n3" aria-hidden="true"><i className="fasada" />{[6, 7, 8, 9, 10, 11].map((i) => <i key={i} className={`np${SVJETLA.includes(i) ? ' sv' : ''}`} />)}</div>
      </div>
      <p className="hunar">Skica početne stranice. Izradio <a href="https://hunar.ba" target="_blank" rel="noopener">hunar</a></p>
    </footer>
  )
}
