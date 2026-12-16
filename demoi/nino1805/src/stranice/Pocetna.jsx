import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Brojevi, { useMoji } from '../dijelovi/Brojevi.jsx'
import { Mreza, Cijena } from '../dijelovi/Kartica.jsx'
import { useMjera } from '../mjera.jsx'
import { FIRMA } from '../firma.js'
import { BAZA, useKatalog, slika, komada, brojka } from '../podaci.js'

// Dva komada koja vise pored etikete dok broj nije izabran.
const IZLOG = [75909600, 79085200]
const POKLON = new Set(['torbice', 'novcanici', 'dodaci'])
const DO = [['50', 'do 50 KM'], ['100', 'do 100 KM'], ['150', 'do 150 KM'], ['', 'svi']]

function Viseci({ a, klasa }) {
  return (
    <Link to={'/artikal/' + a.s} className={'viseci ' + klasa} key={a.id}>
      <span className="viseci-slika"><img src={slika(a.sl[0])} alt={a.pun} /></span>
      <span className="viseci-tekst"><b>{a.b}</b><span>{a.v.join(', ')}</span></span>
    </Link>
  )
}

function Sipka({ k, moji }) {
  const { mj, ima } = useMjera()
  const par = useMemo(() => {
    const odj = moji.find((a) => a.m === 'odjeca' && a.o !== 'ves'), ob = moji.find((a) => a.m === 'obuca')
    const rez = [k.poId.get(IZLOG[1]) || k.artikli.find((a) => a.o === 'jakne'), k.poId.get(IZLOG[0]) || k.artikli.find((a) => a.o === 'patike')]
    return [odj || (ima ? ob && moji.filter((a) => a.m === 'obuca')[1] : null) || rez[0], ob || (ima ? moji.filter((a) => a.m === 'odjeca' && a.o !== 'ves')[1] : null) || rez[1]]
  }, [k, moji, ima])
  return (
    <div className="sipka">
      <Viseci key={'l' + par[0].id} a={par[0]} klasa="lijevi" />
      <div className="privjesak" key={mj.o + '/' + mj.b} data-zanjihan={ima ? '' : undefined}>
        <span className="konac" aria-hidden="true" />
        <div className="papir">
          <span className="rupa" aria-hidden="true" />
          <img src={BAZA + 'slike/logo.webp'} alt="NP Originali Nino" width="256" height="276" />
          <dl>
            <div><dt>Odjeća</dt><dd className={mj.o ? 'upisan' : ''}>{mj.o || <span className="sr">nije izabrana</span>}</dd></div>
            <div><dt>Obuća</dt><dd className={mj.b ? 'upisan' : ''}>{mj.b || <span className="sr">nije izabrana</span>}</dd></div>
          </dl>
          <p aria-live="polite">{ima ? <><b>{komada(moji.length)}</b> u Vašem broju</> : <><b>{komada(k.artikli.length)}</b> u ponudi</>}</p>
        </div>
      </div>
      <Viseci key={'d' + par[1].id} a={par[1]} klasa="desni" />
    </div>
  )
}

function Pokloni({ k }) {
  const [gr, setGr] = useState('100')
  const svi = useMemo(() => k.artikli.filter((a) => POKLON.has(a.o) && !a.v.length && (!gr || a.c <= +gr)), [k, gr])
  // po jedan od svakog brenda, da red ne bude isti
  const izbor = useMemo(() => { const v = new Set(); return svi.filter((a) => !v.has(a.b) && v.add(a.b)).sort((a, b) => b.c - a.c).slice(0, 5) }, [svi])
  return (
    <section className="pokloni" aria-labelledby="pok-n">
      <div className="omot">
        <div className="pokloni-glava">
          <h2 id="pok-n">Poklon za koji ne morate znati broj</h2>
          <p>Torbice, novčanici i kape. Recite koliko biste dali.</p>
          <div className="segment" role="group" aria-label="Iznos za poklon">
            {DO.map(([v, n]) => <button key={v} type="button" aria-pressed={gr === v} onClick={() => setGr(v)}>{n}</button>)}
          </div>
        </div>
        <ul className="pokloni-red">
          {izbor.map((a) => (
            <li key={a.id}><Link to={'/artikal/' + a.s}><img src={slika(a.sl[0])} alt="" loading="lazy" /><span><b>{a.b}</b>{a.n}</span><Cijena a={a} /></Link></li>
          ))}
        </ul>
        <Link to={'/pokloni' + (gr ? '?do=' + gr : '')} className="dugme svijetlo">Pogledajte {komada(svi.length)}</Link>
      </div>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  const { mj, ima } = useMjera()
  const moji = useMoji()
  useEffect(() => { document.title = 'NP Originali Nino · Garderoba u Vašem broju · Kozarska Dubica' }, [])
  const red = useMemo(() => {
    if (!k) return []
    if (!ima) return k.artikli.filter((a) => a.m && a.o !== 'ves').slice(0, 10)
    const o = moji.filter((a) => a.m === 'odjeca' && a.o !== 'ves'), b = moji.filter((a) => a.m === 'obuca')
    const r = []
    for (let i = 0; r.length < 10 && (o[i] || b[i]); i++) { if (o[i]) r.push(o[i]); if (b[i]) r.push(b[i]) }
    return r.slice(0, 10)
  }, [k, moji, ima])
  const P = FIRMA.pik
  return (
    <>
      <section className="uvod">
        <div className="omot uvod-mreza">
          <div className="uvod-tekst">
            <h1>Recite broj. Pokazaćemo šta ima.</h1>
            <p>Skoro svaki komad imamo u jednom ili dva broja. Izaberite svoj jednom, a prodavnica pokaže samo ono što možete obući.</p>
            <Brojevi />
            <Link to="/sve" className="dugme veliko">{ima ? `Pokaži ${komada(moji.length)}` : 'Cijela ponuda'}</Link>
          </div>
          {k ? <Sipka k={k} moji={moji} /> : <div className="sipka" aria-hidden="true" />}
        </div>
      </section>

      <section className="omot odjeljak" aria-labelledby="novo-n">
        <div className="odj-glava">
          <h2 id="novo-n">{ima ? `Novo u broju ${[mj.o, mj.b].filter(Boolean).join(' i ')}` : 'Posljednje stiglo'}</h2>
          <Link to="/sve">{ima ? 'Sve u Vašem broju' : 'Cijela ponuda'}</Link>
        </div>
        <Mreza lista={red} />
      </section>

      {k && <Pokloni k={k} />}

      {k && (
        <section className="omot odjeljak" aria-labelledby="br-n">
          <div className="odj-glava"><h2 id="br-n">Brendovi</h2><Link to="/brendovi">Svih {k.brendovi.length}</Link></div>
          <ul className="brendovi-zid">
            {k.brendovi.slice(0, 22).map((b) => <li key={b.s}><Link to={'/brend/' + b.s}>{b.n}<small>{b.k}</small></Link></li>)}
          </ul>
        </section>
      )}

      <section className="povjerenje">
        <div className="omot povjerenje-mreza">
          <p className="povjerenje-veliko">Na PIK-u prodajemo više od {P.godina} godina. Iza nas je {brojka(P.dostava)} dostava i {P.pozitivnih} pozitivna dojma, bez ijednog negativnog.</p>
          <dl>
            <div><dt>Novo</dt><dd>Komadi su novi, a većinu smo slikali uživo, sa etiketom.</dd></div>
            <div><dt>Uvoz iz Austrije</dt><dd>Nova roba stiže skoro svaki dan.</dd></div>
            <div><dt>Fiksna cijena</dt><dd>Vrijedi ona koja piše na etiketi.</dd></div>
          </dl>
        </div>
      </section>
    </>
  )
}
