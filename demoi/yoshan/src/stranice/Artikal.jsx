import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useKatalog, useDetalj, slika, km } from '../podaci.js'
import { useKorpa } from '../korpa.jsx'
import { FIRMA, whatsapp } from '../firma.js'
import { Kolica, Plus, Kvacica, WhatsApp, Telefon } from '../ikone.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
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
        <div className="male" role="tablist" aria-label="Slike artikla">
          {slike.map((s, n) => <button key={s} role="tab" aria-selected={n === i} aria-label={`Slika ${n + 1}`} onClick={() => idiNa(n)}><img src={slika(s)} alt="" width="64" height="64" loading="lazy" /></button>)}
        </div>
      )}
    </div>
  )
}

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const a = k?.poSlugu.get(slug)
  const d = useDetalj(a?.id)
  const { dodaj, stavke } = useKorpa()
  const [ok, setOk] = useState(false)
  useEffect(() => { if (a) document.title = `${a.n} · YOSHAN` ; return () => { document.title = 'YOSHAN · Video nadzor, kontrola pristupa i tehnika · Cazin' } }, [a?.id])
  if (!k) return <div className="ucitava" role="status">Učitavam…</div>
  if (!a) return <Nema />
  const vrsta = k.vrste[a.vr]
  const odjel = k.odjeli.find((o) => o.s === vrsta.o)
  const slicni = k.artikli.filter((x) => x.vr === a.vr && x.id !== a.id && x.img).sort((x, y) => (x.br === a.br ? -1 : 0) - (y.br === a.br ? -1 : 0) || (!!y.c - !!x.c)).slice(0, 8)
  const slike = d?.sl?.length ? d.sl : a.img ? [a.img] : []
  const uKorpi = stavke.find((x) => x.id === a.id)
  const klik = () => { dodaj(a); setOk(true); setTimeout(() => setOk(false), 1600) }
  const upit = whatsapp(`Poštovani, zanima me: ${a.n} (šifra ${a.id}). Je li dostupno i kolika je cijena?`)
  const akcija = (
    <>
      <button className={ok ? 'dugme tamno ok' : 'dugme tamno'} onClick={klik}>{ok ? <><Kvacica strokeWidth="3" /> Dodano</> : a.c ? <><Kolica /> U korpu</> : <><Plus /> Dodaj u upit</>}</button>
      <a className="dugme duh" href={upit} target="_blank" rel="noopener"><WhatsApp /> Upit</a>
    </>
  )
  return (
    <article className="sirina artikal">
      <nav className="mrvice" aria-label="Putanja"><Link to="/">Početna</Link> <span>/</span> <Link to={`/katalog?odjel=${odjel.s}`}>{odjel.n}</Link> <span>/</span> <Link to={`/katalog?vrsta=${a.vr}`}>{vrsta.n}</Link></nav>
      <div className="art-glavno">
        {slike.length ? <Galerija slike={slike} alt={a.n} /> : <div className="galerija"><div className="slajd bez">Slika na upit</div></div>}
        <div className="art-info">
          <p className="art-vrsta">{a.br ? <Link to={`/katalog?br=${a.br.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{a.br}</Link> : null}{a.br ? ' · ' : ''}{vrsta.j}</p>
          <h1>{a.n}</h1>
          <p className="art-sifra">Šifra {a.id}{d?.sku ? ` · ${d.sku}` : ''}{a.u ? ' · polovno' : ''}</p>
          <div className="art-cijena">
            <strong className={a.c ? '' : 'upit'}>{a.o > a.c && a.c > 0 && <s>{km(a.o)}</s>}{km(a.c)}</strong>
            {!a.c && <p>Cijenu i dostupnost javljamo na upit, obično isti radni dan.</p>}
          </div>
          <div className="art-akcija">{akcija}</div>
          {uKorpi && <p className="u-korpi"><Kvacica width="16" height="16" strokeWidth="3" /> U korpi: {uKorpi.kol} <Link to="/korpa">Otvori korpu</Link></p>}
          <ul className="art-obecanja">
            {d?.gar && <li>{d.gar === 1 ? '1 godina' : `${d.gar} ${d.gar < 5 ? 'godine' : 'godina'}`} garancije</li>}
            {d?.fis && <li>Fiskalni račun</li>}
            {d?.rate && <li>Kupovina na rate do {d.rate} mjeseca preko UniCredit banke</li>}
            <li>Isporuka širom BiH</li>
            <li>Savjet pri izboru opreme: <a href={`tel:${FIRMA.mobitelTel}`}>{FIRMA.mobitel}</a></li>
          </ul>
        </div>
      </div>

      <div className="art-opis">
        {!d && <div className="kostur" aria-hidden="true"><i /><i /><i /></div>}
        {d?.in?.length > 0 && <section><h2>O artiklu</h2>{d.in.map((p, i) => <p key={i}>{p}</p>)}</section>}
        {d?.sk?.map((s) => <section key={s.h}><h2>{s.h}</h2><ul className="lista">{s.i.map((x, i) => <li key={i}>{x}</li>)}</ul></section>)}
        {d?.sp?.length > 0 && <section><h2>Tehničke specifikacije</h2><dl className="spec">{d.sp.map(([n, v], i) => <div key={i}><dt>{n}</dt><dd>{v}</dd></div>)}</dl></section>}
        {d && !d.in?.length && !d.sk?.length && !d.sp?.length && <p className="bez-opisa">Opis ovog artikla šaljemo na upit.</p>}
      </div>

      {slicni.length > 0 && (
        <section className="slicni" aria-labelledby="h-slicni">
          <h2 id="h-slicni">Slično</h2>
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
