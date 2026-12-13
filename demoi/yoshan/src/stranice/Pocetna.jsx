import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useKatalog, slika, tisuce } from '../podaci.js'
import { Lupa, Strelica, WhatsApp } from '../ikone.jsx'
import { FIRMA, whatsapp } from '../firma.js'
import { useVidljivo } from '../pokret.js'
import ZidKamera from '../dijelovi/ZidKamera.jsx'
import Planer from '../dijelovi/Planer.jsx'
import Kartica from '../dijelovi/Kartica.jsx'

const BRZO = [['Kamere', '/katalog?vrsta=kamere'], ['Snimači', '/katalog?vrsta=snimaci'], ['Interfoni', '/katalog?vrsta=interfoni'], ['Alarmi', '/katalog?vrsta=alarmi'], ['Samsung', '/katalog?br=samsung']]

function Red({ k, o, i }) {
  const [ref, v] = useVidljivo()
  const slike = k.artikli.filter((a) => k.vrste[a.vr].o === o.s && a.img).slice(0, 3)
  const vrste = Object.entries(k.vrste).filter(([, x]) => x.o === o.s).sort((a, b) => b[1].broj - a[1].broj).slice(0, 3).map(([, x]) => x.n)
  return (
    <li ref={ref} className={v ? 'vidljivo' : ''} style={{ '--i': i }}>
      <Link to={`/katalog?odjel=${o.s}`}>
        <span className="red-naziv"><strong>{o.n}</strong><small>{vrste.join(', ')}</small></span>
        <span className="red-slike" aria-hidden="true">{slike.map((a) => <img key={a.id} src={slika(a.img)} alt="" width="56" height="56" loading="lazy" />)}</span>
        <span className="red-broj"><b>{tisuce(o.broj)}</b><Strelica /></span>
      </Link>
    </li>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  const idi = useNavigate()
  const [q, setQ] = useState('')
  if (!k) return <div className="ucitava" role="status">Učitavam katalog…</div>
  const sCijenom = k.artikli.filter((a) => a.c && a.img).slice(0, 12)
  const brendovi = k.brendovi.slice(0, 14)
  return (
    <>
      <section className="hero">
        <div className="sirina hero-u">
          <div className="hero-tekst">
            <h1>Sigurnost i tehnika za Vaš dom i firmu</h1>
            <p>Hikvision kamere i snimači, kontrola pristupa, interfoni, alarmi, pa mobiteli i kućanski aparati. <strong>{tisuce(k.ukupno)} artikala</strong> iz Cazina, a cijenu sistema nam jednostavno zatražite.</p>
            <form className="hero-trazi" role="search" onSubmit={(e) => { e.preventDefault(); idi(`/katalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`) }}>
              <Lupa />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Šta tražite? Npr. kamera 4 MP, DS-7604" aria-label="Pretraga artikala" enterKeyHint="search" autoComplete="off" />
              <button type="submit">Traži</button>
            </form>
            <ul className="brzo">{BRZO.map(([t, u]) => <li key={t}><Link to={u}>{t}</Link></li>)}</ul>
            <div className="hero-dugmad">
              <a className="dugme akc" href="#planer">Složi sistem nadzora <Strelica /></a>
              <a className="dugme duh" href={whatsapp('Poštovani, trebala bi mi ponuda za video nadzor.')} target="_blank" rel="noopener"><WhatsApp /> Pišite nam</a>
            </div>
          </div>
          <ZidKamera k={k} />
        </div>
      </section>

      <Planer k={k} />

      <section className="sirina odjeli-sek" aria-labelledby="h-odjeli">
        <h2 id="h-odjeli">Pregled po odjelima</h2>
        <ul className="odjeli-lista">{k.odjeli.map((o, i) => <Red key={o.s} k={k} o={o} i={i} />)}</ul>
      </section>

      <section className="sirina odmah" aria-labelledby="h-odmah">
        <div className="sek-glava"><h2 id="h-odmah">Odmah za naručiti</h2><Link to="/katalog?cijena=da" className="veza">Svi sa cijenom <Strelica /></Link></div>
        <div className="traka-kartica">{sCijenom.map((a, i) => <Kartica key={a.id} k={k} a={a} red={i} />)}</div>
      </section>

      <section className="sirina marke" aria-labelledby="h-marke">
        <h2 id="h-marke">Brendovi u ponudi</h2>
        <ul>{brendovi.map((b) => <li key={b.s}><Link to={`/katalog?br=${b.s}`}>{b.n}<small>{b.b}</small></Link></li>)}</ul>
      </section>

      <section className="upit-poziv">
        <div className="sirina upit-u">
          <div><h2>Ne nalazite ono što Vam treba?</h2><p>Većina profesionalne opreme nema javnu cijenu. Pošaljite nam šta Vam treba, a odgovaramo u toku radnog vremena: {FIRMA.radnoVrijeme}.</p></div>
          <div className="upit-dugmad">
            <a className="dugme akc" href={whatsapp('Poštovani, zanima me ponuda.')} target="_blank" rel="noopener"><WhatsApp /> WhatsApp {FIRMA.mobitel}</a>
            <a className="dugme duh" href={`tel:${FIRMA.mobitel2Tel}`}>Zovite {FIRMA.mobitel2}</a>
          </div>
        </div>
      </section>
    </>
  )
}
