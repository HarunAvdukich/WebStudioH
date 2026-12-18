import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Nema from './Nema.jsx'
import { Mrvice } from './Katalog.jsx'
import { Mreza, Cijena } from '../dijelovi/Kartica.jsx'
import Logo, { imaLogo } from '../dijelovi/Logo.jsx'
import { useKorpa } from '../korpa.jsx'
import { useMjera } from '../mjera.jsx'
import { FIRMA } from '../firma.js'
import { useKatalog, useDetalj, slika, uBroju, POL } from '../podaci.js'

function Galerija({ a, sl }) {
  const [i, setI] = useState(0)
  const n = sl.length
  return (
    <div className="galerija" onKeyDown={(e) => { if (n > 1 && e.key === 'ArrowRight') setI((i + 1) % n); if (n > 1 && e.key === 'ArrowLeft') setI((i - 1 + n) % n) }}>
      <div className="gal-glavna">
        <img src={slika(sl[Math.min(i, n - 1)])} alt={`${a.pun}, slika ${i + 1} od ${n}`} />
        {n > 1 && <>
          <button className="gal-str l" onClick={() => setI((i - 1 + n) % n)} aria-label="Prethodna slika"><Ikona ime="lijevo" /></button>
          <button className="gal-str d" onClick={() => setI((i + 1) % n)} aria-label="Sljedeća slika"><Ikona ime="desno" /></button>
        </>}
      </div>
      {n > 1 && <div className="gal-palac">{sl.map((s, j) => <button key={s} aria-pressed={i === j} onClick={() => setI(j)} aria-label={`Slika ${j + 1}`}><img src={slika(s, 'sm')} alt="" loading="lazy" /></button>)}</div>}
    </div>
  )
}

function Sadrzaj({ a, k }) {
  const d = useDetalj(a.id)
  const { dodaj, stavke, setOtvorena } = useKorpa()
  const { mj } = useMjera()
  const moj = a.m === 'obuca' ? mj.b : a.m ? mj.o : ''
  const [vel, setVel] = useState(a.v.length === 1 ? a.v[0] : a.v.includes(moj) ? moj : '')
  const [greska, setGreska] = useState(false)
  useEffect(() => { document.title = `${a.pun} · NP Originali Nino` }, [a])
  const O = k.odjel[a.o]
  const slicni = useMemo(() => {
    const l = k.artikli.filter((x) => x.id !== a.id && x.o === a.o && (!a.p || !x.p || x.p === a.p || x.p === 'svi'))
    const isti = vel || moj
    const uIstom = isti ? l.filter((x) => x.v.includes(isti)) : l
    return (uIstom.length >= 3 ? uIstom : l).slice(0, 5)
  }, [a, k, vel, moj])
  const uKorpi = stavke.some((x) => x.k === a.id + '-' + vel)
  const ne = uBroju(a, mj) === false
  function uKorpu() {
    if (a.v.length && !vel) { setGreska(true); document.querySelector('.velicine input')?.focus(); return }
    if (uKorpi) { setOtvorena(true); return }
    dodaj(a, vel)
  }
  const cinj = [
    d?.novo && ['Stanje', 'Komplet novo'], a.p && a.p !== 'svi' && ['Namjena', POL[a.p]], a.bo && ['Boja', a.bo], d?.sezona && ['Sezona', d.sezona],
    a.pak && ['Pakovanje', a.pak], d?.uvoz && ['Uvoz', 'iz ' + d.uvoz], d?.sifra && ['Šifra', d.sifra],
  ].filter(Boolean)
  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[[O.n, '/odjel/' + a.o], [a.pun]]} />
      <div className="artikal">
        <Galerija a={a} sl={d?.sl?.length ? d.sl : a.sl} />
        <div className="art-info">
          <h1>{a.b && <Link to={'/brend/' + a.bs} className={imaLogo(a.bs) ? 'art-logo' : ''}>{imaLogo(a.bs) ? <><Logo s={a.bs} n={a.b} alt={false} /><span className="sr">{a.b}</span></> : a.b}</Link>}<span>{a.n}{a.d ? `, ${a.d}` : ''}</span></h1>
          <p className="art-cijena"><Cijena a={a} veliko /><span>Fiksna cijena</span></p>
          {a.v.length > 0 && (
            <fieldset className="velicine" aria-describedby={greska ? 'vel-g' : undefined}>
              <legend>{a.v.length === 1 ? 'Imamo samo ovaj broj' : 'Brojevi koje imamo'}</legend>
              <div className="vel-niz">
                {a.v.map((v) => (
                  <label key={v}><input type="radio" name="vel" value={v} checked={vel === v} onChange={() => { setVel(v); setGreska(false) }} /><span className="broj">{v}</span></label>
                ))}
              </div>
              {ne && <p className="nema-broj">Vaš broj {moj} u ovom modelu nemamo. <Link to={'/odjel/' + a.o}>{O.n} u broju {moj}</Link></p>}
              {greska && <p className="greska" id="vel-g" role="alert">Izaberite broj, pa dodajte u korpu.</p>}
            </fieldset>
          )}
          <button type="button" className="dugme veliko puno" onClick={uKorpu}>{uKorpi ? 'Već je u korpi, otvori korpu' : vel && a.v.length > 1 ? `Dodaj u korpu, broj ${vel}` : 'Dodaj u korpu'}</button>
          <dl className="art-cinjenice">{cinj.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}<div><dt>Dostava</dt><dd>{FIRMA.dostava}</dd></div></dl>
        </div>
      </div>
      {slicni.length > 0 && (
        <section className="odjeljak" aria-labelledby="sl-n">
          <div className="odj-glava"><h2 id="sl-n">{(vel || moj) && slicni.every((x) => x.v.includes(vel || moj)) ? `${O.n} u broju ${vel || moj}` : `Još iz odjela ${O.n}`}</h2><Link to={'/odjel/' + a.o}>Cijeli odjel</Link></div>
          <Mreza lista={slicni} />
        </section>
      )}
    </div>
  )
}

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  if (!k) return <div className="omot stranica ucitava" aria-busy="true" />
  const a = k.poSlugu.get(slug)
  return a ? <Sadrzaj key={a.id} a={a} k={k} /> : <Nema />
}
