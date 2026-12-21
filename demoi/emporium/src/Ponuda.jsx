import { useEffect, useMemo, useRef, useState } from 'react'
import { poc, VRSTE, OSNOVA, cijena, mjere, poKvadratu, slika, broj, km, kolicina, GRANICE } from './podaci'
import { wa } from './firma'

const KORAK = 9
const NAZIV = { sve: 'Sve', stan: 'Stanovi', kuca: 'Kuće', zemljiste: 'Zemljišta', poslovni: 'Poslovni', garaza: 'Garaže' }

export function Kartica({ x, otvori }) {
  const s = useRef(null)
  return (
    <a className="kartica" href={`#n-${x.id}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); otvori(x, s.current) }}>
      <span className="slika" ref={s}><img src={slika(x)} alt="" width="640" height="427" loading="lazy" decoding="async" /></span>
      <b className="cij">{cijena(x)}</b>
      <span className="mj">{[mjere(x), poKvadratu(x)].filter(Boolean).join(', ')}{x.z ? <em>Sniženo</em> : null}</span>
      <span className="ime">{x.n}</span>
    </a>
  )
}

// Klizač sa dugmadima minus i plus, za one kojima je povlačenje teško.
export function Klizac({ id, t, v, na, min, max, korak, vrijednost }) {
  const d = (p) => na(Math.max(min, Math.min(max, v + p)))
  return (
    <div className="klizac">
      <label htmlFor={id}>{t}</label>
      <button type="button" aria-label="Manje" disabled={v <= min} onClick={() => d(-korak * 2)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /></svg></button>
      <input id={id} type="range" min={min} max={max} step={korak} value={v} style={{ '--p': (v - min) / (max - min) }} aria-valuetext={vrijednost} onChange={(e) => na(+e.target.value)} />
      <button type="button" aria-label="Više" disabled={v >= max} onClick={() => d(korak * 2)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M12 4v16" /></svg></button>
    </div>
  )
}

// Svaka fotografija stoji iznad svoje cijene. Upale se one koje odgovaraju izboru.
function Grafikon({ k, f, ids, otvori }) {
  const [uzak, setUzak] = useState(false)
  useEffect(() => { const q = matchMedia('(max-width:699.98px)'), t = () => setUzak(q.matches); t(); q.addEventListener('change', t); return () => q.removeEventListener('change', t) }, [])
  const { max } = GRANICE[f.a], n = uzak ? 10 : 20, kol = 3
  const [plo, redova] = useMemo(() => {
    if (!k) return [[], 0]
    const b = [...Array(n)].map(() => []), l = []
    k.forEach((x, i) => { if (x.a === f.a && x.c && x.c <= max) b[Math.min(n - 1, Math.floor((x.c - 1) / (max / n)))].push([x, i]) })
    b.forEach((g, q) => g.forEach(([x, i], j) => l.push({ x, i, l: (q + (j % kol) / kol) / n, r: Math.floor(j / kol) })))
    return [l, Math.max(...b.map((g) => Math.ceil(g.length / kol)), f.a === 'najam' ? 8 : 1)]
  }, [k, f.a, n, kol, max])
  const R = Math.ceil((k?.length || 1) / 20) - 1, gr = (f.c || max) / max
  return (
    <div className="grafikon" aria-hidden="true" style={k ? { '--r': redova } : undefined}>
      <div className="plocice">
        {plo.map(({ x, i, l, r }) => <i key={x.id} className={ids.has(x.id) ? 'da' : ''} title={`${cijena(x)}, ${x.n}`} onClick={(e) => otvori(x, e.currentTarget)}
          style={{ left: `${l * 100}%`, '--y': r, backgroundPosition: `${((i % 20) / 19) * 100}% ${(Math.floor(i / 20) / R) * 100}%`, transitionDelay: `${Math.round(Math.abs(l - gr) * 260)}ms`, backgroundImage: `url(${OSNOVA}/plocice.webp)`, backgroundSize: `2000% ${(R + 1) * 100}%` }} />)}
        <span className="granica" style={{ transform: `translateX(${gr * 100}%)` }} />
      </div>
      <p>{[0, 1, 2, 3, 4].map((q) => <span key={q} style={{ left: `${q * 20}%` }}>{q ? broj((max / 5) * q) : '0 KM'}</span>)}</p>
    </div>
  )
}

export function Ponuda({ f, na, rez, k, ponisti, otvori }) {
  const [n, setN] = useState(KORAK)
  useEffect(() => setN(KORAK), [rez])
  const lista = rez || poc.najnovije
  const uk = rez ? rez.length : Object.entries(poc.broj).reduce((a, [q, b]) => a + (q.startsWith('prodaja-') ? b : 0), 0)
  const ids = useMemo(() => new Set((rez || k || []).map((x) => x.id)), [rez, k])
  const brV = (v) => (k ? k.filter((x) => x.a === f.a && (v === 'sve' || x.v === v)).length : v === 'sve' ? uk : poc.broj[`prodaja-${v}`] || 0)
  const g = GRANICE[f.a], c = f.c || g.max
  const mijenjano = f.v !== 'sve' || f.c || f.m || f.s || f.q || f.g
  const tr = `Dobar dan, tražim ${VRSTE.find((x) => x[0] === f.v)[2]}${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}${f.m ? `, najmanje ${f.m} m²` : ''}. Javite mi kad se pojavi.`
  return (
    <section className="ponuda" id="ponuda" aria-labelledby="ponuda-n">
      <div className="glava">
        <h2 id="ponuda-n">Koliko možete platiti?</h2>
        <div className="dvoje" role="group" aria-label="Kupovina ili najam">
          {[['prodaja', 'Kupujem'], ['najam', 'Iznajmljujem']].map(([a, t]) => <button key={a} type="button" aria-pressed={f.a === a} onClick={() => na({ a, c: null })}>{t}</button>)}
        </div>
      </div>
      <div className="vrste" role="group" aria-label="Vrsta nekretnine">
        {VRSTE.map(([v]) => (v !== 'garaza' || brV(v) > 0) && <button key={v} type="button" aria-pressed={f.v === v} onClick={() => na({ v })}>{NAZIV[v]} <span>{brV(v)}</span></button>)}
      </div>
      <Grafikon k={k} f={f} ids={ids} otvori={otvori} />
      <Klizac id="cijena-do" t={<>Do <b>{f.c ? km(f.c) : 'bilo koje cijene'}</b></>} v={c} min={g.min} max={g.max} korak={g.korak} vrijednost={f.c ? km(f.c) : 'bez granice'} na={(q) => na({ c: q >= g.max ? null : q, r: q >= g.max ? 'novo' : 'skupo' })} />
      <div className="nadjeno">
        <h3 aria-live="polite">{kolicina(uk, f.v)}{f.a === 'najam' ? ' za najam' : ''}{f.c ? ` do ${km(f.c)}` : ''}{f.g ? `, vodi ${f.g}` : ''}</h3>
        {mijenjano ? <button type="button" className="ponisti" onClick={ponisti}>Pokaži sve</button> : null}
        <details className="jos-filtera"><summary>Kvadratura, sobe i pretraga</summary>
          <div className="filteri">
            <label className="polje">Kvadratura
              <select value={f.m} onChange={(e) => na({ m: +e.target.value })}>{[[0, 'Svejedno'], [30, 'od 30 m²'], [50, 'od 50 m²'], [70, 'od 70 m²'], [100, 'od 100 m²'], [150, 'od 150 m²'], [500, 'od 500 m²'], [1000, 'od 1.000 m²']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
            </label>
            <label className="polje">Spavaće sobe
              <select value={f.s} onChange={(e) => na({ s: +e.target.value })}>{[[0, 'Svejedno'], [1, 'najmanje 1'], [2, 'najmanje 2'], [3, 'najmanje 3'], [4, 'najmanje 4']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
            </label>
            <label className="polje">Poredaj
              <select value={f.r} onChange={(e) => na({ r: e.target.value })}>{[['novo', 'Prvo najnovije'], ['jeftino', 'Prvo najjeftinije'], ['skupo', 'Prvo najskuplje'], ['veliko', 'Prvo najveće']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
            </label>
            <label className="polje">Ulica, naselje ili ID
              <input type="search" value={f.q} placeholder="npr. Kolobara" onChange={(e) => na({ q: e.target.value })} />
            </label>
          </div>
        </details>
      </div>
      {lista.length ? <div className="mreza">{lista.slice(0, n).map((x) => <Kartica key={x.id} x={x} otvori={otvori} />)}</div> : (
        <div className="prazno"><p>Trenutno nema takve nekretnine. Javite nam šta tražite, pa ćemo Vas zvati kad se pojavi.</p><a className="dugme lim" href={wa(tr)} target="_blank" rel="noopener">Pišite na WhatsApp</a></div>
      )}
      {uk > n && lista.length > 0 && <button type="button" className="dugme ljub jos" onClick={() => setN(n + KORAK)}>Prikaži još {Math.min(KORAK, uk - n)}</button>}
    </section>
  )
}
