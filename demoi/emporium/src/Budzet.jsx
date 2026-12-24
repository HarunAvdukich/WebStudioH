import { useEffect, useMemo, useState } from 'react'
import { poc, VRSTE, uPonudi, moguce, OSNOVA, cijena, slika, broj, km, rijec, kolicina, GRANICE, korak, zaTajNovac, uUrl } from './podaci'
import { wa } from './firma'
import { idi, linkNekretnine } from './put'
import { Brojke } from './Brojke'
import { Kartica } from './Kartica'
import { ulaz } from './ulaz'

const NASLOV = { kuca: ['Kuća', 'Kuće su'], stan: ['Stan', 'Stanovi su'], zemljiste: ['Zemljište', 'Zemljišta su'], poslovni: ['Poslovni prostor', 'Poslovni prostori su'] }

// Svaka fotografija stoji iznad svoje cijene, a posljednja desetina osi je sve preko granice.
// Klizač je osa: ručica stoji tačno na granici do koje su fotografije upaljene.
function Grafikon({ k, f, ids, naC }) {
  const [uzak, setUzak] = useState(false)
  const [nad, setNad] = useState(null)
  useEffect(() => { const q = matchMedia('(max-width:760.98px)'), t = () => setUzak(q.matches); t(); q.addEventListener('change', t); return () => q.removeEventListener('change', t) }, [])
  const { max, korak: kr } = GRANICE[f.a], n = uzak ? 10 : f.a === 'najam' ? 20 : 25, os = max * 1.1, KOL = uzak ? (f.a === 'najam' ? 2 : 3) : 2
  const [plo, redova, naUpit, naDan] = useMemo(() => {
    if (!k) return [[], 0, 0, 0]
    const b = [...Array(n)].map(() => []), preko = [], l = [], nk = n * 1.1 * KOL, kp = (n / 10) * KOL
    let u = 0, dan = 0
    k.forEach((x, i) => { if (x.a !== f.a) return; if (x.dan) dan++; else if (!x.c) u++; else (x.c > max ? preko : b[Math.min(n - 1, Math.floor((x.c - 1) / (max / n)))]).push([x, i]) })
    b.forEach((g, q) => g.forEach(([x, i], j) => l.push({ x, i, l: (q * KOL + (j % KOL)) / nk, r: Math.floor(j / KOL) })))
    preko.sort((a, z) => a[0].c - z[0].c).forEach(([x, i], j) => l.push({ x, i, l: (n * KOL + (j % kp)) / nk, r: Math.floor(j / kp) }))
    return [l, Math.max(...l.map((q) => q.r + 1), 5), u, dan]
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
    <div className="grafikon" style={k ? { '--r': redova, '--nk': n * 1.1 * KOL } : undefined}>
      <div className="plocice" aria-hidden="true" ref={ulaz} data-ulaz="graf" onClick={klik} onPointerOver={(e) => e.pointerType === 'mouse' && setNad(nadji(e) || null)} onPointerLeave={() => setNad(null)}>{plocice}</div>
      {nad && !uzak && <span className="nad" aria-hidden="true" style={{ left: `${nad.l * 100}%`, '--y': nad.r, transform: `translateX(${-nad.l * 100}%)` }}><img src={slika(nad.x)} alt="" width="640" height="427" /><b>{cijena(nad.x)}</b></span>}
      <label className="skriven" htmlFor="cijena-do">Najviša cijena</label>
      <input id="cijena-do" className="kliz" type="range" min="0" max={os} step={kr} value={f.c || os} style={{ '--p': gr }} aria-valuetext={f.c ? `do ${km(f.c)}` : 'bez granice'} onChange={(e) => postavi(+e.target.value)} />
      <p className="osa" aria-hidden="true"><span>0 KM</span>{[1, 2, 3, 4].map((q) => <span key={q} className="sir" style={{ left: `${(q * 20) / 1.1}%` }}>{broj((max / 5) * q)}</span>)}<span className="uz" style={{ left: `${50 / 1.1}%` }}>{broj(max / 2)}</span><span className="preko">preko {broj(max)}</span></p>
      {naUpit + naDan > 0 && <p className="na-upit">Još {[naUpit && `${kolicina(naUpit, 'sve')} sa cijenom na upit`, naDan && `${kolicina(naDan, 'stan')} na dan`].filter(Boolean).join(' i ')}.</p>}
    </div>
  )
}


// Budžet na početnoj: brojčanik, grafikon od fotografija i "šta mogu za taj novac". Cijela ponuda,
// sa svim filterima, je na posebnoj stranici; link nosi isti izbor.
export function Budzet({ f, na, rez, k }) {
  // Prije kataloga stranica već zna brojke za početni iznos (pripremi.py), pa ništa ne skoči.
  const pocetak = !rez && f.a === 'prodaja' && f.v === 'sve' && f.c === poc.pocetak.c
  const uk = rez ? rez.length : pocetak ? poc.pocetak.uk : uPonudi(f.a, f.v)
  const ids = useMemo(() => new Set((rez || k || []).map((x) => x.id)), [rez, k])
  const troje = useMemo(() => (rez ? zaTajNovac(k, rez, f) : pocetak ? poc.pocetak.troje.map((x) => ({ x })) : []), [k, rez, f, pocetak])
  const prve = !troje.length && rez ? rez.slice(0, 3) : []
  const { max } = GRANICE[f.a]
  const naC = (c) => na({ c })
  // Iznosi staju na prvom koji pokrije cijelu vrstu: garaže ne idu do 500.000.
  const st = k ? moguce(k, f.a, f.v).do : undefined
  const dolje = korak(f.a, f.c, -1, st), gore = korak(f.a, f.c, 1, st)
  const zaN = `${km(f.c || 0)}${f.a === 'najam' ? ' mjesečno' : ''}`
  const uslov = `${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}${f.g ? `, vodi ${f.g}` : ''}`
  const link = `${OSNOVA}/nekretnine${uUrl({ ...f, r: f.c ? 'skupo' : 'novo' })}`
  const sve = uk === 1 ? `Pogledajte ${VRSTE[f.v][4]}${uslov}` : `Pogledajte ${kolicina(uk, f.v)}${uslov}`
  const tr = `Dobar dan, tražim ${VRSTE[f.v][4]}${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}. Javite mi kad se pojavi.`
  return (
    <section className="lila" id="budzet" aria-labelledby="budzet-n">
      <h2 className="nas" id="budzet-n">Koliko možete platiti?</h2><div className="crta" />
      <div className="izb">
        <div className={`jez${f.a === 'najam' ? ' drugi' : ''}`} role="group" aria-label="Kupovina ili najam"><i aria-hidden="true" />
          {[['prodaja', 'Kupovina'], ['najam', 'Najam']].map(([a, t]) => <button key={a} type="button" aria-pressed={f.a === a} onClick={() => a !== f.a && na({ a })}>{t}</button>)}
        </div>
        {Object.keys(VRSTE).map((v) => uPonudi(f.a, v) > 0 && <button key={v} className="cip" type="button" aria-pressed={f.v === v} onClick={() => na({ v })}>{VRSTE[v][0]} <span>{uPonudi(f.a, v)}</span></button>)}
      </div>
      <div className="izn">
        <p><small>{f.c ? 'Do' : 'I preko'}</small><Brojke n={f.c || max} /><span className="skriven">{km(f.c || max)}</span><small aria-hidden="true">KM</small></p>
        <div className="koraci">
          <button type="button" disabled={!dolje} onClick={() => naC(dolje)}>Jeftinije<span>{dolje ? km(dolje) : 'manje nema'}</span></button>
          <button type="button" disabled={gore === undefined} onClick={() => naC(gore)}>Skuplje<span>{gore ? km(gore) : gore === null ? `i preko ${broj(max)}` : 'bez granice'}</span></button>
        </div>
        <p className="uk" aria-hidden="true"><Brojke n={uk} mjesta={3} /><small>{rijec(uk, f.v)}</small></p>
      </div>
      <Grafikon k={k} f={f} ids={ids} naC={naC} />
      <p className="skriven" aria-live="polite">{kolicina(uk, f.v)}{uslov}</p>
      {uk > 0 && <h3 className="nadjeno">{troje.length ? `Šta možete ${f.a === 'najam' ? 'unajmiti' : 'kupiti'} za ${zaN}` : `${kolicina(uk, f.v)}${uslov}`}</h3>}
      {troje.length > 0 && <div className="mreza troje">{troje.map(({ x, od }, i) => <Kartica key={x.v} k={i} x={x} naslov={od ? <>{NASLOV[x.v][1]} od&nbsp;{km(x.c)}</> : <>{NASLOV[x.v][0]} za&nbsp;{km(x.c)}</>} />)}</div>}
      {prve.length > 0 && <div className="mreza troje">{prve.map((x, i) => <Kartica key={x.id} k={i} x={x} />)}</div>}
      {uk === 0 && (
        <div className="prazno"><p>Trenutno nema takve nekretnine. Pišite nam šta tražite.</p><a className="dugme pun" href={wa(tr)} target="_blank" rel="noopener">Pišite na WhatsApp</a></div>
      )}
      {uk > 0 && <div className="sred"><a className="dugme pun" href={link}>{sve}</a></div>}
    </section>
  )
}
