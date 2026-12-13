import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import Veza from '../dijelovi/Veza.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
import Nema from './Nema.jsx'
import { useStanje } from '../stanje.jsx'
import { useKatalog, km, slika } from '../podaci.js'
import { letUKorpu, useIzranjanje } from '../pokreti.js'
import { FIRMA } from '../firma.js'
import { Plus, Minus, Srce, Kvaka, Kamion, Stit, Telefon, Strelica, Korpa, Lijevo, Desno } from '../ikone.jsx'

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const a = k?.poSlugu.get(slug)
  const { dodaj, korpaRef, fav, prebaciFav, vidjen } = useStanje()
  const [kol, setKol] = useState(1)
  const [sl, setSl] = useState(0)
  const [dodano, setDodano] = useState(false)
  const [traka, setTraka] = useState(false)
  const glavna = useRef(null)
  const dugme = useRef(null)
  const ref = useIzranjanje([a?.id])

  useEffect(() => { setSl(0); setKol(1); if (a) { vidjen(a.id); document.title = `${a.b} ${a.n} · TechZone` } return () => { document.title = 'TechZone · Računari, gaming i sigurnosna oprema · Sarajevo' } }, [a?.id])
  useEffect(() => {
    const el = dugme.current
    if (!el) return
    const o = new IntersectionObserver(([e]) => setTraka(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    o.observe(el)
    return () => o.disconnect()
  }, [a?.id])

  const slicni = useMemo(() => {
    if (!a || !k) return []
    const iste = k.artikli.filter((x) => x.id !== a.id && x.v === a.v)
    const sve = iste.length >= 4 ? iste : [...iste, ...k.artikli.filter((x) => x.id !== a.id && x.o === a.o && x.v !== a.v)]
    return sve.sort((x, y) => Math.abs(x.c - a.c) - Math.abs(y.c - a.c)).slice(0, 8)
  }, [a?.id, k])

  if (!k) return <div className="artikal artikal--ucitava"><div className="skel" style={{ aspectRatio: '1', borderRadius: 24 }} /><div><i className="skel skel--r" style={{ width: '30%' }} /><i className="skel skel--r" style={{ height: 38 }} /><i className="skel skel--r" style={{ width: '40%', height: 44 }} /></div></div>
  if (!a) return <Nema />

  const jeFav = fav.includes(a.id)
  const odjel = k.odjel[a.o]
  const vrsta = k.vrste[a.v]
  const mis = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    glavna.current?.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%')
    glavna.current?.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%')
  }
  const klik = async () => {
    setDodano(true)
    dodaj(a, kol, false)
    await letUKorpu(glavna.current, korpaRef.current)
    setTimeout(() => setDodano(false), 1100)
  }
  const redovi = [...a.k, ['Brend', a.b], a.sku && ['Šifra', a.sku], vrsta && ['Vrsta', vrsta.n]].filter(Boolean)
  const upit = `viber://chat?number=${encodeURIComponent(FIRMA.telefonLink)}`

  return (
    <div ref={ref} className="artikal-stranica">
      <nav className="mrvice" aria-label="Putanja">
        <Veza to="/">Početna</Veza><span>/</span>
        <Veza to={`/prodavnica?odjel=${a.o}`}>{odjel?.n}</Veza><span>/</span>
        <Veza to={`/prodavnica?odjel=${a.o}&vrsta=${a.v}`}>{vrsta?.n}</Veza>
      </nav>

      <div className="artikal">
        <div className="galerija">
          <div className="galerija__glavna" onPointerMove={mis} ref={null}>
            <i className="znak znak--gl" /><i className="znak znak--gd" /><i className="znak znak--dl" /><i className="znak znak--dd" />
            <img key={sl} ref={glavna} src={slika(a.sl[sl])} alt={`${a.b} ${a.n}`} fetchpriority="high" />
            {a.sl.length > 1 && (
              <>
                <button type="button" className="galerija__strelica galerija__strelica--l" onClick={() => setSl((sl + a.sl.length - 1) % a.sl.length)} aria-label="Prethodna slika"><Lijevo /></button>
                <button type="button" className="galerija__strelica galerija__strelica--d" onClick={() => setSl((sl + 1) % a.sl.length)} aria-label="Sljedeća slika"><Desno /></button>
              </>
            )}
            {a.sl.length > 1 && <span className="galerija__brojac">{String(sl + 1).padStart(2, '0')} / {String(a.sl.length).padStart(2, '0')}</span>}
          </div>
          {a.sl.length > 1 && (
            <ul className="galerija__male" aria-label="Slike artikla">
              {a.sl.map((s, n) => <li key={s}><button type="button" className={n === sl ? 'je' : ''} onClick={() => setSl(n)} aria-label={`Slika ${n + 1}`} aria-current={n === sl}><img src={slika(s)} alt="" loading="lazy" /></button></li>)}
            </ul>
          )}
        </div>

        <div className="artikal__info">
          <h1 data-u>{a.n}</h1>
          <p className="artikal__meta" data-u>Brend <Veza to={`/prodavnica?brend=${encodeURIComponent(a.b)}`}>{a.b}</Veza>{a.sku && <span>Šifra <b>{a.sku}</b></span>}</p>
          <p className="artikal__cijena" data-u>{km(a.c)}</p>
          <p className="artikal__napomena" data-u>Novo, u originalnom pakovanju, sa garancijom. Cijena je okvirna, a dostupnost se potvrđuje prije slanja.</p>

          <div className="kupovina" data-u>
            <div className="kolicina kolicina--velika" role="group" aria-label="Količina">
              <button type="button" onClick={() => setKol(Math.max(1, kol - 1))} aria-label="Smanji količinu"><Minus /></button>
              <output>{kol}</output>
              <button type="button" onClick={() => setKol(Math.min(20, kol + 1))} aria-label="Povećaj količinu"><Plus /></button>
            </div>
            <button type="button" ref={dugme} className={`dugme dugme--velika dugme--puno${dodano ? ' dodano' : ''}`} onClick={klik}>
              {dodano ? <><Kvaka /> Dodano u korpu</> : <><Korpa /> Dodaj u korpu · {km(a.c * kol)}</>}
            </button>
            <button type="button" className={`ikona-dugme ikona-dugme--okvir ikona-dugme--velika${jeFav ? ' je' : ''}`} onClick={() => prebaciFav(a.id)} aria-pressed={jeFav} aria-label={jeFav ? 'Ukloni iz omiljenih' : 'Dodaj u omiljene'}><Srce /></button>
          </div>
          <a className="dugme dugme--okvir dugme--puno" href={upit} data-u><Telefon /> Upit o dostupnosti na Viberu</a>

          <ul className="prednosti" data-u>
            <li><Kamion /><span><b>Dostava poštom, {FIRMA.dostava}</b>Na cijelu BiH. Trošak se potvrđuje uz narudžbu.</span></li>
            <li><Stit /><span><b>Garancija</b>Artikal je nov i fabrički zapakovan.</span></li>
            <li><Telefon /><span><b>{FIRMA.telefon}</b>Pozovite ili pišite na Viber.</span></li>
          </ul>

          <section className="spec" data-u>
            <h2 className="mali-naslov">Karakteristike</h2>
            <dl>
              {redovi.map(([n, v]) => <div key={n}><dt>{n}</dt><i aria-hidden="true" /><dd>{v}</dd></div>)}
            </dl>
            {a.k.length <= 1 && <p className="spec__napomena">Cijelu specifikaciju šaljemo na upit.</p>}
          </section>
        </div>
      </div>

      {slicni.length > 0 && (
        <section className="odjeljak">
          <header className="odjeljak__glava" data-u>
            <h2>Možda Vas zanima i ovo</h2>
            <Veza to={`/prodavnica?odjel=${a.o}&vrsta=${a.v}`} className="veza-strelica">Cijela kategorija <Strelica /></Veza>
          </header>
          <div className="mreza-artikala mreza-artikala--4">
            {slicni.slice(0, 8).map((x, n) => <Kartica key={x.id} a={x} k={k} i={n} />)}
          </div>
        </section>
      )}

      <div className={`kupi-traka${traka ? ' kupi-traka--vidljiva' : ''}`} aria-hidden={!traka}>
        <img src={slika(a.sl[0])} alt="" />
        <p><small>{a.b}</small><b>{a.n}</b></p>
        <strong>{km(a.c)}</strong>
        <button type="button" className="dugme" tabIndex={traka ? 0 : -1} onClick={() => { dodaj(a, kol); }}><Korpa /> U korpu</button>
      </div>
    </div>
  )
}
