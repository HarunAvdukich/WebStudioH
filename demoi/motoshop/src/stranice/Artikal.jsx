import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useKatalog, useDetalj, slika, km, odgovara, slugBr } from '../podaci.js'
import { useKorpa } from '../korpa.jsx'
import { useGaraza } from '../garaza.jsx'
import { FIRMA, whatsapp } from '../firma.js'
import { Kolica, Plus, Kvacica, WhatsApp, Upozorenje } from '../ikone.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
import Tablica from '../dijelovi/Tablica.jsx'
import Nema from './Nema.jsx'

function Galerija({ slike, alt }) {
  const [i, setI] = useState(0)
  const traka = useRef(null)
  const idiNa = (n) => { const t = traka.current; if (t) t.scrollTo({ left: n * t.clientWidth, behavior: 'smooth' }) }
  const onScroll = () => { const t = traka.current; if (t) setI(Math.round(t.scrollLeft / t.clientWidth)) }
  return (
    <div className="galerija">
      <div className="traka-slika" ref={traka} onScroll={onScroll}>
        {slike.map((s, n) => <div key={s} className="slajd"><img src={slika(s, true)} alt={n === 0 ? alt : ''} width="640" height="640" loading={n ? 'lazy' : 'eager'} fetchpriority={n ? undefined : 'high'} decoding="async" /></div>)}
      </div>
      {slike.length > 1 && (
        <div className="male" role="tablist" aria-label="Slike dijela">
          {slike.map((s, n) => <button key={s} role="tab" aria-selected={n === i} aria-label={`Slika ${n + 1}`} onClick={() => idiNa(n)}><img src={slika(s)} alt="" width="64" height="64" loading="lazy" /></button>)}
        </div>
      )}
    </div>
  )
}

// Odgovor na pitanje "da li paše mom vozilu" je na vrhu, prije cijene.
function Pase({ a, g, k }) {
  const o = odgovara(a, g)
  const nabroj = [...new Set([...(a.mo || []).map((s) => k.modeli.get(s)?.marka.n + ' ' + k.modeli.get(s)?.n), ...(a.vm || []).filter((s) => !(a.mo || []).some((m) => m.startsWith(s + '-'))).map((s) => k.marke.get(s)?.n)])]
  return (
    <div className={`pase ${o || 'bez'}`}>
      {o === 'da' && <p><Kvacica width="18" height="18" strokeWidth="3" /> <b>Odgovara za {g.ime}</b></p>}
      {o === 'marka' && <p><Upozorenje width="18" height="18" /> <b>Navedeno je za {g.marka.n}, ali ne i model.</b> Pošaljite nam model i godište da potvrdimo prije kupovine.</p>}
      {o === 'ne' && <p><Upozorenje width="18" height="18" /> <b>U oglasu nije navedeno {g.ime}.</b> Provjerite sa nama prije kupovine.</p>}
      {(o === 'opste' || !o) && <p>{o === 'opste' ? 'Za ovaj dio nije naveden model vozila, pošaljite nam svoj da potvrdimo.' : 'Izaberite svoj skuter u zaglavlju da vidite odgovara li dio.'}</p>}
      {nabroj.length > 0 && <p className="pase-lista"><span>Navedeno za:</span> {nabroj.join(', ')}</p>}
    </div>
  )
}

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const g = useGaraza()
  const a = k?.poSlugu.get(slug)
  const d = useDetalj(a?.id)
  const { dodaj, stavke } = useKorpa()
  const [ok, setOk] = useState(false)
  useEffect(() => { if (a) document.title = `${a.n} · MOTO SHOP MS`; return () => { document.title = 'MOTO SHOP MS · Dijelovi za skutere, motocikle i quadove · Banja Luka' } }, [a?.id])
  if (!k) return <div className="ucitava" role="status">Učitavam…</div>
  if (!a) return <Nema />
  const vrsta = k.vrste[a.vr]
  const odjel = k.odjeli.find((o) => o.s === vrsta.o)
  const slicni = k.artikli.filter((x) => x.vr === a.vr && x.id !== a.id && x.img).sort((x, y) => (odgovara(y, g) === 'da') - (odgovara(x, g) === 'da') || (x.br === a.br ? -1 : 0) - (y.br === a.br ? -1 : 0)).slice(0, 8)
  const slike = d?.sl?.length ? d.sl : a.img ? [a.img] : []
  const uKorpi = stavke.find((x) => x.id === a.id)
  const klik = () => { dodaj(a); setOk(true); setTimeout(() => setOk(false), 1600) }
  const upit = whatsapp(`Zdravo, zanima me dio: ${a.n} (šifra ${a.id}).${g.ime ? ` Vozim ${g.ime}, da li odgovara?` : ''}`)
  const akcija = (
    <>
      <button className={ok ? 'dugme zuto ok' : 'dugme zuto'} onClick={klik}>{ok ? <><Kvacica strokeWidth="3" /> Dodano</> : a.c ? <><Kolica /> U korpu</> : <><Plus /> Dodaj u upit</>}</button>
      <a className="dugme duh" href={upit} target="_blank" rel="noopener"><WhatsApp /> Pitaj</a>
    </>
  )
  return (
    <article className="sirina artikal">
      <nav className="mrvice" aria-label="Putanja"><Link to="/">Početna</Link> <span>/</span> <Link to={`/katalog?odjel=${odjel.s}`}>{odjel.n}</Link> <span>/</span> <Link to={`/katalog?vrsta=${a.vr}`}>{vrsta.n}</Link></nav>
      <div className="art-glavno">
        {slike.length ? <Galerija slike={slike} alt={a.n} /> : <div className="galerija"><div className="slajd bez">Slika na upit</div></div>}
        <div className="art-info">
          <p className="art-vrsta">{a.br ? <Link to={`/katalog?br=${slugBr(a.br)}`}>{a.br}</Link> : null}{a.br ? ' · ' : ''}{vrsta.j}</p>
          <h1>{a.n}</h1>
          <p className="art-sifra"><Tablica tekst={`ŠIFRA ${a.id}`} mala />{a.u ? <span>polovno</span> : <span>novo</span>}</p>
          <Pase a={a} g={g} k={k} />
          <div className="art-cijena">
            <strong className={a.c ? '' : 'upit'}>{a.o > a.c && a.c > 0 && <s>{km(a.o)}</s>}{km(a.c)}</strong>
            {!a.c && <p>Cijenu javljamo na upit, obično isti radni dan.</p>}
          </div>
          <div className="art-akcija">{akcija}</div>
          {uKorpi && <p className="u-korpi"><Kvacica width="16" height="16" strokeWidth="3" /> U korpi: {uKorpi.kol} <Link to="/korpa">Otvori korpu</Link></p>}
          <ul className="art-obecanja">
            <li>Plaćanje pouzećem, isporuka za 24 do 48 sati</li>
            <li>Poštarina {FIRMA.postarina} KM, lično preuzimanje u {FIRMA.grad}u je besplatno</li>
            <li>Savjet pri izboru dijela: <a href={`tel:${FIRMA.mobitelTel}`}>{FIRMA.mobitel}</a></li>
          </ul>
        </div>
      </div>

      <div className="art-opis">
        {!d && <div className="kostur" aria-hidden="true"><i /><i /><i /></div>}
        {d?.in?.length > 0 && <section><h2>O dijelu</h2>{d.in.map((p, i) => <p key={i}>{p}</p>)}</section>}
        {d?.sp?.length > 0 && <section><h2>Podaci o dijelu</h2><dl className="spec">{d.sp.map(([n, v], i) => <div key={i}><dt>{n}</dt><dd>{v}</dd></div>)}</dl></section>}
        {d && !d.in?.length && !d.sp?.length && <p className="bez-opisa">Za ovaj dio je dovoljan naziv. Za sve ostalo pitajte nas.</p>}
      </div>

      {slicni.length > 0 && (
        <section className="slicni" aria-labelledby="h-slicni">
          <h2 id="h-slicni">Slični dijelovi</h2>
          <div className="traka-kartica">{slicni.map((x, i) => <Kartica key={x.id} k={k} a={x} red={i} />)}</div>
        </section>
      )}

      <div className="art-traka" role="region" aria-label="Brza narudžba">
        <div><strong className={a.c ? '' : 'upit'}>{km(a.c)}</strong><small>{a.n}</small></div>
        <div className="art-traka-dugmad">{akcija}</div>
      </div>
    </article>
  )
}
