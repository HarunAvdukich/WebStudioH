import { useEffect, useRef, useState } from 'react'
import { poc, VRSTE, cijena, mjere, poKvadratu, slika, srcset, broj, km, kolicina, mn, GRANICE } from './podaci'
import { Klizac } from './Zgrada'
import { Roletna } from './Prozor'
import { wa } from './firma'

const KORAK = 11
const NAZIV = { sve: 'Sve', stan: 'Stanovi', kuca: 'Kuće', zemljiste: 'Zemljišta', poslovni: 'Poslovni', garaza: 'Garaže' }

function Slika({ x, siroka }) {
  const r = useRef(null)
  const [ceka, setCeka] = useState(false)
  useEffect(() => {
    const e = r.current
    if (!e || (e.complete && e.naturalWidth)) return
    const gotovo = () => setCeka(false)
    setCeka(true)
    e.addEventListener('load', gotovo); e.addEventListener('error', gotovo)
    return () => { e.removeEventListener('load', gotovo); e.removeEventListener('error', gotovo) }
  }, [])
  return (
    <span className={`slika${ceka ? ' ceka' : ''}`}>
      <img src={slika(x)} srcSet={siroka ? srcset(x) : undefined} sizes={siroka ? '(min-width: 1100px) 60vw, 100vw' : undefined} alt={x.n}
        width="640" height="427" loading="lazy" decoding="async"
        ref={r} />
    </span>
  )
}

export function Kartica({ x, siroka, otvori }) {
  return (
    <a className={`kartica${siroka ? ' siroka' : ''}`} href={`#n-${x.id}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); otvori(x) }}>
      <Slika x={x} siroka={siroka} />
      <span className="red"><b>{cijena(x)}</b>{x.z ? <em>sniženo</em> : null}<span>{mjere(x)}</span></span>
      <span className="ime">{x.n}</span>
      {poKvadratu(x) && <span className="sitno">{poKvadratu(x)}</span>}
    </a>
  )
}

export function Ponuda({ f, na, rez, k, ponisti, otvori }) {
  const [n, setN] = useState(KORAK)
  useEffect(() => setN(KORAK), [rez])
  const lista = rez || poc.najnovije
  const uk = rez ? rez.length : Object.entries(poc.broj).reduce((a, [q, b]) => a + (q.startsWith('prodaja-') ? b : 0), 0)
  const brV = (v) => (k ? k.filter((x) => x.a === f.a && (v === 'sve' || x.v === v)).length : v === 'sve' ? uk : poc.broj[`prodaja-${v}`] || 0)
  const mijenjano = f.v !== 'sve' || f.c || f.m || f.s || f.q || f.g
  const tr = `Dobar dan, tražim ${f.v === 'sve' ? 'nekretninu' : VRSTE.find((x) => x[0] === f.v)[2]}${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}${f.m ? `, najmanje ${f.m} m²` : ''}. Javite mi kad se pojavi.`
  return (
    <section className="ponuda" id="ponuda" aria-labelledby="ponuda-n">
      <div className="glava">
        <h2 id="ponuda-n">Cijela ponuda</h2>
        <p aria-live="polite">{kolicina(uk, f.v)} {f.a === 'najam' ? 'za najam' : 'na prodaju'}{f.g ? `, vodi ${f.g}` : ''}</p>
      </div>
      <div className="filteri">
        <div className="vrste" role="group" aria-label="Vrsta nekretnine">
          {VRSTE.map(([v]) => (v !== 'garaza' || brV(v) > 0) && <button key={v} type="button" aria-pressed={f.v === v} onClick={() => na({ v })}>{NAZIV[v]} <span>{brV(v)}</span></button>)}
        </div>
        <div className="izbor sv" role="group" aria-label="Kupovina ili najam">
          {[['prodaja', 'Kupovina'], ['najam', 'Najam']].map(([a, t]) => <button key={a} type="button" aria-pressed={f.a === a} onClick={() => na({ a, c: null })}>{t}</button>)}
        </div>
        <Klizac f={f} na={na} id="do-dole" />
        <label className="polje">Kvadratura
          <select value={f.m} onChange={(e) => na({ m: +e.target.value })}>{[[0, 'Svejedno'], [30, 'od 30 m²'], [50, 'od 50 m²'], [70, 'od 70 m²'], [100, 'od 100 m²'], [150, 'od 150 m²'], [500, 'od 500 m²'], [1000, 'od 1.000 m²']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
        </label>
        <label className="polje">Spavaće sobe
          <select value={f.s} onChange={(e) => na({ s: +e.target.value })}>{[[0, 'Svejedno'], [1, 'od 1'], [2, 'od 2'], [3, 'od 3'], [4, 'od 4']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
        </label>
        <label className="polje">Poredaj
          <select value={f.r} onChange={(e) => na({ r: e.target.value })}>{[['novo', 'Najnovije'], ['jeftino', 'Najjeftinije'], ['skupo', 'Najskuplje'], ['veliko', 'Najveće']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
        </label>
        <label className="polje trazi">Ulica, naselje ili ID
          <input type="search" value={f.q} placeholder="npr. Kolobara" onChange={(e) => na({ q: e.target.value })} />
        </label>
        {mijenjano ? <button type="button" className="ponisti" onClick={ponisti}>Poništi filtere</button> : null}
      </div>
      {lista.length ? (
        <div className={`mreza${n === KORAK ? " prva" : ""}`}>
          {lista.slice(0, n).map((x, i) => <Kartica key={x.id} x={x} siroka={i % KORAK === 0} otvori={otvori} />)}
        </div>
      ) : (
        <div className="prazno">
          <span className="prozor veliki"><span className="okvir"><span className="otvor"><Roletna /></span></span><span className="klupica" /></span>
          <div><h3>Trenutno nema takve nekretnine.</h3><p>Javite šta tražite, pa ćemo Vas zvati kad se pojavi.</p><a className="dugme ljub" href={wa(tr)} target="_blank" rel="noopener">Pišite na WhatsApp</a></div>
        </div>
      )}
      {uk > n && lista.length > 0 && <button type="button" className="dugme ljub jos" onClick={() => setN(n + KORAK)}>Prikaži još</button>}
    </section>
  )
}
