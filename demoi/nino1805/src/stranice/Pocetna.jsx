import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Brojevi, { useMoji } from '../dijelovi/Brojevi.jsx'
import { Mreza, Cijena } from '../dijelovi/Kartica.jsx'
import Logo, { imaLogo, svojLogo } from '../dijelovi/Logo.jsx'
import { LOGO, RAVNO } from '../logotipi.js'
import { useMjera } from '../mjera.jsx'
import { FIRMA } from '../firma.js'
import { useKatalog, slika, komada, brojka, km } from '../podaci.js'

const POKLON = new Set(['torbice', 'novcanici', 'dodaci'])
const DO = [['50', 'do 50 KM'], ['100', 'do 100 KM'], ['150', 'do 150 KM'], ['', 'svi']]
// Poglavlja brendova: boja podloge, boja teksta i ton logotipa (na tamnoj podlozi logotip je bijel).
const POGLAVLJA = [
  { s: 'hugo-boss', bg: '#0b0b0c', tekst: '#fff', ton: 'bijeli' },
  { s: 'tommy-hilfiger', bg: '#0b1f4a', tekst: '#fff', ton: 'bijeli' },
  { s: 'calvin-klein', bg: '#dedad2', tekst: '#111', ton: 'tamni' },
  { s: 'guess', bg: '#e8d3a2', tekst: '#1b1407', ton: 'tamni' },
  { s: 'emporio-armani', bg: '#26332f', tekst: '#fff', ton: 'bijeli' },
]

// Sekcija se pojavi tek kad dođe na ekran; bez JavaScripta i uz smanjene pokrete stoji odmah.
function useDolazak() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const r = el.getBoundingClientRect()
    if (r.top < innerHeight * 0.9) return
    el.classList.add('dolazi')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('stigao'); io.disconnect() } }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

// Tri stupca komada koji klize, svaki na svoju stranu; izabrani broj prvo dovede komade u tom broju.
function Zid({ k, moji, ima }) {
  const stupci = useMemo(() => {
    const dobri = (a) => a.sl[0] && imaLogo(a.bs) && a.m
    const prvi = ima ? moji.filter(dobri) : []
    const ostali = k.artikli.filter((a) => dobri(a) && !prvi.includes(a)).sort((x, y) => y.c - x.c)
    // po jedan komad iz svakog odjela redom, da stupac ne bude sve patike
    const poOdjelu = new Map()
    for (const a of [...prvi, ...ostali]) poOdjelu.set(a.o, [...(poOdjelu.get(a.o) || []), a])
    const mijesano = [], poBrendu = new Map()
    for (let i = 0; mijesano.length < 24 && i < 12; i++) for (const l of poOdjelu.values()) {
      const a = l[i]
      if (a && (poBrendu.get(a.bs) || 0) < 2) { mijesano.push(a); poBrendu.set(a.bs, (poBrendu.get(a.bs) || 0) + 1) }
    }
    const s = [[], [], []]
    mijesano.slice(0, 18).forEach((a, i) => s[i % 3].push(a))
    return s
  }, [k, moji, ima])
  return (
    <div className="zid" aria-label="Izbor iz ponude">
      {stupci.map((l, i) => (
        <div key={i} className={'zid-stupac s' + i}>
          <div className="zid-tok">
            {[false, true].map((kopija) => (
              <ul key={kopija} aria-hidden={kopija || undefined}>
                {l.map((a) => (
                  <li key={a.id}>
                    <Link to={'/artikal/' + a.s} tabIndex={kopija ? -1 : undefined}>
                      <img src={slika(a.sl[0], 'sm')} alt={kopija ? '' : a.pun} loading="lazy" decoding="async" />
                      <span className="zid-logo-c"><Logo s={a.bs} n={a.b} alt={false} /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// Beskrajna traka sa originalnim logotipima, bijelim na tamnoj podlozi.
function Traka({ k }) {
  const lista = useMemo(() => {
    const vidjeni = new Set()
    return k.brendovi.filter((b) => LOGO[b.s] && !RAVNO.includes(LOGO[b.s]) && !vidjeni.has(LOGO[b.s]) && vidjeni.add(LOGO[b.s])).slice(0, 24)
  }, [k])
  const red = (skriven) => (
    <ul aria-hidden={skriven || undefined}>
      {lista.map((b) => <li key={b.s}><Link to={'/brend/' + b.s} tabIndex={skriven ? -1 : undefined}><Logo s={b.s} n={b.n} ton="bijeli" alt={!skriven} /></Link></li>)}
    </ul>
  )
  return (
    <section className="traka-brendova" aria-label="Brendovi u ponudi">
      <div className="traka-kliz"><div className="traka-tok">{red(false)}{red(true)}</div></div>
    </section>
  )
}

// Jedan brend preko cijelog ekrana, u boji svoga logotipa. Poglavlja se slažu jedno preko drugog kako se skroluje.
function Poglavlje({ k, t, n, moji, ima }) {
  const b = k.brend[t.s]
  const sve = useMemo(() => k.artikli.filter((a) => a.bs === t.s && a.sl[0]), [k, t.s])
  const lista = useMemo(() => {
    const m = ima ? sve.filter((a) => moji.includes(a)) : []
    return [...m, ...sve.filter((a) => !m.includes(a)).sort((x, y) => y.c - x.c)].slice(0, 3)
  }, [sve, moji, ima])
  if (!b || !lista.length) return null
  const od = Math.min(...sve.map((a) => a.c))
  return (
    <section className="poglavlje" style={{ '--pg': t.bg, '--pt': t.tekst, '--n': n }} aria-labelledby={'pg-' + t.s}>
      <div className="omot poglavlje-mreza">
        <div className="poglavlje-glava">
          <span className="poglavlje-broj" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
          <h2 id={'pg-' + t.s}><Logo s={t.s} n={b.n} ton={t.ton} /></h2>
          <p><b>{komada(sve.length)}</b><span>cijene od {km(od)}</span></p>
          <Link to={'/brend/' + t.s} className="poglavlje-veza">Sve od {b.n}</Link>
        </div>
        <Mreza lista={lista} />
      </div>
    </section>
  )
}

function ZidBrendova({ k }) {
  const ref = useDolazak()
  const lista = useMemo(() => k.brendovi.filter((b) => svojLogo(b.s)).slice(0, 12), [k])
  return (
    <section className="omot odjeljak dolazak" ref={ref} aria-labelledby="zid-n">
      <div className="odj-glava"><h2 id="zid-n">Svi brendovi</h2><Link to="/brendovi">Svih {k.brendovi.length}</Link></div>
      <ul className="zid-brendova">
        {lista.map((b) => (
          <li key={b.s}>
            <Link to={'/brend/' + b.s}>
              <span className="zid-logo"><Logo s={b.s} n={b.n} ton="boje" /></span>
              <span className="zid-red"><b>{b.n}</b><small>{komada(b.k)}</small></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Odjeli({ k }) {
  const ref = useDolazak()
  // Po jedan komad iz svakog odjela, sa slikom koja stoji u kadru; nikad komad bez slike.
  const plocice = useMemo(() => {
    const sa = (o) => k.artikli.filter((a) => a.o === o && a.sl[0] && imaLogo(a.bs)).sort((x, y) => y.c - x.c)
    return k.odjeli.filter((o) => ['majice', 'patike', 'torbice', 'jakne', 'duksevi', 'trenerke', 'hlace', 'cipele'].includes(o.s)).map((o) => ({ o, a: sa(o.s)[1] || sa(o.s)[0] })).filter((p) => p.a)
  }, [k])
  return (
    <section className="omot odjeljak dolazak" ref={ref} aria-labelledby="odj-n">
      <div className="odj-glava"><h2 id="odj-n">Šta tražite</h2><Link to="/sve">Cijela ponuda</Link></div>
      <ul className="plocice">
        {plocice.map(({ o, a }) => (
          <li key={o.s}>
            <Link to={'/odjel/' + o.s}>
              <img src={slika(a.sl[0])} alt="" loading="lazy" decoding="async" />
              <span className="plocica-tekst"><b>{o.n}</b><small>{komada(o.k)}</small></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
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
            <li key={a.id}>
              <Link to={'/artikal/' + a.s}>
                <img src={slika(a.sl[0])} alt="" loading="lazy" />
                <span><b>{imaLogo(a.bs) ? <Logo s={a.bs} n={a.b} ton="bijeli" /> : a.b}</b>{a.n}</span>
                <Cijena a={a} />
              </Link>
            </li>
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
  useEffect(() => { document.title = 'NP Originali Nino · Originalni brendovi u Vašem broju · Kozarska Dubica' }, [])
  const red = useMemo(() => {
    if (!k) return []
    if (!ima) return k.artikli.filter((a) => a.m && a.o !== 'ves').slice(0, 10)
    const o = moji.filter((a) => a.m === 'odjeca' && a.o !== 'ves'), b = moji.filter((a) => a.m === 'obuca')
    const r = []
    for (let i = 0; r.length < 10 && (o[i] || b[i]); i++) { if (o[i]) r.push(o[i]); if (b[i]) r.push(b[i]) }
    return r.slice(0, 10)
  }, [k, moji, ima])
  const novoRef = useDolazak()
  const P = FIRMA.pik
  return (
    <>
      <section className="izlog">
        <div className="omot izlog-mreza">
          <div className="izlog-tekst">
            <p className="uvod-nadnaslov">Kozarska Dubica · uvoz iz Austrije</p>
            <h1><span>Originali</span><span>u Vašem</span><span className="zlatno">broju.</span></h1>
            <p className="uvod-opis">{komada(k?.artikli.length || 621)} novih, brendiranih komada. Izaberite broj jednom, a prodavnica pokaže samo ono što možete obući.</p>
            <Brojevi />
            <Link to="/sve" className="dugme veliko">{ima ? `Pokaži ${komada(moji.length)}` : 'Cijela ponuda'}</Link>
          </div>
          {k ? <Zid k={k} moji={moji} ima={ima} /> : <div className="zid" aria-hidden="true" />}
        </div>
      </section>

      {k && <Traka k={k} />}

      {k && <div className="poglavlja">{POGLAVLJA.map((t, i) => <Poglavlje key={t.s} k={k} t={t} n={i} moji={moji} ima={ima} />)}</div>}

      <section className="omot odjeljak dolazak" ref={novoRef} aria-labelledby="novo-n">
        <div className="odj-glava">
          <h2 id="novo-n">{ima ? `Novo u broju ${[mj.o, mj.b].filter(Boolean).join(' i ')}` : 'Posljednje stiglo'}</h2>
          <Link to="/sve">{ima ? 'Sve u Vašem broju' : 'Cijela ponuda'}</Link>
        </div>
        <Mreza lista={red} />
      </section>

      {k && <Odjeli k={k} />}
      {k && <ZidBrendova k={k} />}
      {k && <Pokloni k={k} />}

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
