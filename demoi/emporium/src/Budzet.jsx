import { useEffect, useMemo, useState } from 'react'
import { poc, VRSTE, OSNOVA, cijena, slika, broj, km, rijec, kolicina, GRANICE, korak, zaTajNovac, uUrl } from './podaci'
import { wa } from './firma'
import { idi, linkNekretnine } from './put'
import { Brojke, Korak } from './Brojke'
import { Kartica } from './Kartica'

const NASLOV = { kuca: ['Kuća', 'Kuće su'], stan: ['Stan', 'Stanovi su'], zemljiste: ['Zemljište', 'Zemljišta su'], poslovni: ['Poslovni prostor', 'Poslovni prostori su'] }

// Svaka fotografija stoji iznad svoje cijene, a posljednja desetina osi je sve preko granice.
// Klizač je osa: ručica stoji tačno na granici do koje su fotografije upaljene.
function Grafikon({ k, f, ids, naC }) {
  const [uzak, setUzak] = useState(false)
  const [nad, setNad] = useState(null)
  useEffect(() => { const q = matchMedia('(max-width:699.98px)'), t = () => setUzak(q.matches); t(); q.addEventListener('change', t); return () => q.removeEventListener('change', t) }, [])
  const { max, korak: kr } = GRANICE[f.a], n = uzak ? 10 : 20, os = max * 1.1, KOL = f.a === 'najam' ? 2 : 3
  const [plo, redova, naUpit] = useMemo(() => {
    if (!k) return [[], 0, 0]
    const b = [...Array(n)].map(() => []), preko = [], l = [], nk = n * 1.1 * KOL, kp = (n / 10) * KOL
    let u = 0
    k.forEach((x, i) => { if (x.a !== f.a) return; if (!x.c) u++; else (x.c > max ? preko : b[Math.min(n - 1, Math.floor((x.c - 1) / (max / n)))]).push([x, i]) })
    b.forEach((g, q) => g.forEach(([x, i], j) => l.push({ x, i, l: (q * KOL + (j % KOL)) / nk, r: Math.floor(j / KOL) })))
    preko.sort((a, z) => a[0].c - z[0].c).forEach(([x, i], j) => l.push({ x, i, l: (n * KOL + (j % kp)) / nk, r: Math.floor(j / kp) }))
    return [l, Math.max(...l.map((q) => q.r + 1), 5), u]
  }, [k, f.a, n, max, KOL])
  const R = Math.ceil((k?.length || 1) / 20) - 1, gr = f.c ? f.c / os : 1
  const plocice = useMemo(() => plo.map((p) => <i key={p.x.id} className={ids.has(p.x.id) ? 'da' : ''} data-id={p.x.id}
    style={{ left: `${p.l * 100}%`, '--y': p.r, backgroundPosition: `${((p.i % 20) / 19) * 100}% ${(Math.floor(p.i / 20) / R) * 100}%`, transitionDelay: `${Math.round(Math.abs(p.l - gr) * 160)}ms`, backgroundImage: `url(${OSNOVA}/plocice.webp)`, backgroundSize: `2000% ${(R + 1) * 100}%` }} />), [plo, ids, gr, R])
  const nadji = (e) => plo.find((p) => p.x.id === +e.target.dataset.id)
  const postavi = (v) => naC(v > max ? null : Math.max(GRANICE[f.a].stope[0], v))
  // Na telefonu su fotografije sitne, pa dodir bira iznos tog stupca. Mišem se otvara baš ta nekretnina.
  const klik = (e) => {
    const p = !uzak && nadji(e)
    if (p) return idi(linkNekretnine(p.x))
    const o = e.currentTarget.getBoundingClientRect()
    postavi((Math.floor(((e.clientX - o.left) / o.width) * n * 1.1) + 1) * (max / n))
  }
  return (
    <div className="grafikon" style={k ? { '--r': redova, '--n': n * 1.1 * KOL } : undefined}>
      <div className="plocice" aria-hidden="true" onClick={klik} onPointerOver={(e) => e.pointerType === 'mouse' && setNad(nadji(e) || null)} onPointerLeave={() => setNad(null)}>{plocice}</div>
      {f.c && <span className="granica" aria-hidden="true" style={{ transform: `translateX(${gr * 100}%)` }} />}
      {nad && !uzak && <span className="nad" aria-hidden="true" style={{ left: `${nad.l * 100}%`, '--y': nad.r, '--l': nad.l }}><img src={slika(nad.x)} alt="" width="640" height="427" /><b>{cijena(nad.x)}</b></span>}
      <label className="skriven" htmlFor="cijena-do">Najviša cijena</label>
      <input id="cijena-do" type="range" min="0" max={os} step={kr} value={f.c || os} style={{ '--p': gr }} aria-valuetext={f.c ? `do ${km(f.c)}` : 'bez granice'} onChange={(e) => postavi(+e.target.value)} />
      <p className="osa" aria-hidden="true"><span>0 KM</span>{[1, 2, 3, 4].map((q) => <span key={q} className="sir" style={{ left: `${(q * 20) / 1.1}%` }}>{broj((max / 5) * q)}</span>)}<span className="uz" style={{ left: `${50 / 1.1}%` }}>{broj(max / 2)}</span><span className="preko">preko {broj(max)}</span></p>
      {naUpit > 0 && <p className="na-upit">Još {kolicina(naUpit, 'sve')} sa cijenom na upit.</p>}
    </div>
  )
}


// Budžet na početnoj: brojčanik, grafikon od fotografija i "šta mogu za taj novac". Cijela ponuda,
// sa svim filterima, je na posebnoj stranici; link nosi isti izbor.
export function Budzet({ f, na, rez, k }) {
  const uPonudi = (a, v) => (v === 'sve' ? Object.keys(VRSTE).reduce((z, q) => z + (poc.broj[`${a}-${q}`] || 0), 0) : poc.broj[`${a}-${v}`] || 0)
  // Prije kataloga stranica već zna brojke za početni iznos (pripremi.py), pa ništa ne skoči.
  const pocetak = !rez && f.a === 'prodaja' && f.v === 'sve' && f.c === poc.pocetak.c
  const uk = rez ? rez.length : pocetak ? poc.pocetak.uk : uPonudi(f.a, f.v)
  const ids = useMemo(() => new Set((rez || k || []).map((x) => x.id)), [rez, k])
  const troje = useMemo(() => (rez ? zaTajNovac(k, rez, f) : pocetak ? poc.pocetak.troje.map((x) => ({ x })) : []), [k, rez, f, pocetak])
  const prve = !troje.length && rez ? rez.slice(0, 3) : []
  const { max } = GRANICE[f.a]
  const naC = (c) => na({ c, r: c ? 'skupo' : 'novo' })
  const dolje = korak(f.a, f.c, -1), gore = korak(f.a, f.c, 1)
  const zaN = `${km(f.c || 0)}${f.a === 'najam' ? ' mjesečno' : ''}`
  const uslov = `${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}${f.g ? `, vodi ${f.g}` : ''}`
  const link = `${OSNOVA}/nekretnine${uUrl({ ...f, r: f.c ? 'skupo' : 'novo' })}`
  const sve = uk === 1 ? `Pogledajte ${VRSTE[f.v][4]}${uslov}` : `Pogledajte svih ${kolicina(uk, f.v)}${uslov}`
  const tr = `Dobar dan, tražim ${VRSTE[f.v][4]}${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}. Javite mi kad se pojavi.`
  return (
    <section className="ponuda" id="ponuda" aria-labelledby="ponuda-n">
      <div className="glava">
        <h2 id="ponuda-n">Koliko možete platiti?</h2>
        <div className="dvoje" role="group" aria-label="Kupovina ili najam">
          {[['prodaja', 'Kupovina'], ['najam', 'Najam']].map(([a, t]) => <button key={a} type="button" aria-pressed={f.a === a} onClick={() => a !== f.a && na({ a, c: a === 'najam' ? 500 : poc.pocetak.c, r: 'skupo', v: uPonudi(a, f.v) ? f.v : 'sve' })}>{t}</button>)}
        </div>
      </div>
      <div className="vrste" role="group" aria-label="Vrsta nekretnine">
        {Object.keys(VRSTE).map((v) => uPonudi(f.a, v) > 0 && <button key={v} type="button" aria-pressed={f.v === v} onClick={() => na({ v })}>{VRSTE[v][0]} <span>{uPonudi(f.a, v)}</span></button>)}
      </div>
      <div className="iznos">
        <p className="do"><span className="do-t">{f.c ? 'Do' : 'I preko'}</span><span className="skriven"> {km(f.c || max)}</span><span className="velika"><Brojke n={f.c || max} /><span className="km" aria-hidden="true">KM</span></span></p>
        <div className="koraci">
          <Korak znak="manje" t="Jeftinije" m={dolje ? km(dolje) : 'manje nema'} disabled={!dolje} onClick={() => naC(dolje)} />
          <Korak znak="vise" t="Skuplje" m={gore ? km(gore) : gore === null ? `i preko ${broj(max)}` : 'bez granice'} disabled={gore === undefined} onClick={() => naC(gore)} />
        </div>
        <p className="ima" aria-hidden="true"><span className="velika"><Brojke n={uk} mjesta={3} /></span><span className="rijec">{rijec(uk, f.v)}</span></p>
      </div>
      <Grafikon k={k} f={f} ids={ids} naC={naC} />
      <p className="skriven" aria-live="polite">{kolicina(uk, f.v)}{uslov}</p>
      {uk > 0 && <h3 className="nadjeno">{troje.length ? `Šta možete ${f.a === 'najam' ? 'unajmiti' : 'kupiti'} za ${zaN}` : `${kolicina(uk, f.v)}${uslov}`}</h3>}
      {troje.length > 0 && <div className="troje">{troje.map(({ x, od }) => <Kartica key={x.v} x={x} naslov={od ? <>{NASLOV[x.v][1]} od&nbsp;{km(x.c)}</> : <>{NASLOV[x.v][0]} za&nbsp;{km(x.c)}</>} />)}</div>}
      {prve.length > 0 && <div className="troje">{prve.map((x) => <Kartica key={x.id} x={x} />)}</div>}
      {uk === 0 && (
        <div className="prazno"><p>Trenutno nema takve nekretnine. Javite nam šta tražite, pa ćemo Vas zvati kad se pojavi.</p><a className="dugme lim" href={wa(tr)} target="_blank" rel="noopener">Pišite na WhatsApp</a></div>
      )}
      {uk > 0 && <a className="dugme ljub u-ponudu" href={link}>{sve}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg></a>}
    </section>
  )
}

export const Najnovije = () => (
  <section className="najnovije" aria-labelledby="najnovije-n">
    <div className="glava"><h2 id="najnovije-n">Najnovije u ponudi</h2><a className="vise-link" href={`${OSNOVA}/nekretnine`}>Sve nekretnine, prvo najnovije</a></div>
    <div className="mreza">{poc.najnovije.slice(0, 4).map((x) => <Kartica key={x.id} x={x} />)}</div>
  </section>
)
