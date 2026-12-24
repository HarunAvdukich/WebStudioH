import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import './ponuda.css'
import { VRSTE, OSNOVA, km, broj, rijec, kolicina, sobe, GRANICE, POCETNI_FILTER, BEZ_SOBA, KVADRATI, filtriraj, moguce, zaPonudu, cistId, izUrla, uUrl, ucitajKatalog, katalogOdmah, korak, poc } from './podaci'
import { AGENTICE, wa } from './firma'
import { idi } from './put'
import { Str } from './Brojke'
import { Kartica } from './Kartica'
import { presloz, snimi } from './pokret'

const STRANA = 24
const PORETKA = [['novo', 'Najnovije'], ['jeftino', 'Najjeftinije prvo'], ['skupo', 'Najskuplje prvo'], ['veliko', 'Najveće prvo']]
const VRSTE_SVE = Object.keys(VRSTE).filter((v) => v !== 'sve')
const kmA = (a, c) => `${km(c)}${a === 'najam' ? ' mjesečno' : ''}`

// Opis izbora riječima, za naslov i za oznake koje se mogu skinuti jednim klikom.
function oznake(f) {
  const l = []
  if (f.v !== 'sve') l.push(['v', VRSTE[f.v][0]])
  if (f.od && f.c) l.push(['c', `${broj(f.od)} do ${km(f.c)}`, { od: 0, c: null }])
  else if (f.od) l.push(['od', `od ${km(f.od)}`])
  else if (f.c) l.push(['c', `do ${km(f.c)}`])
  if (f.m && f.md) l.push(['m', `${broj(f.m)} do ${broj(f.md)}\u00a0m²`, { m: 0, md: 0 }])
  else if (f.m) l.push(['m', `od ${broj(f.m)}\u00a0m²`])
  else if (f.md) l.push(['md', `do ${broj(f.md)}\u00a0m²`])
  if (f.s) l.push(['s', `${sobe(f.s)} i više`])
  if (f.q) l.push(['q', `„${f.q}“`])
  if (f.e) l.push(['e', `ID ${f.e}`])
  if (f.g) l.push(['g', `vodi ${f.g}`])
  if (f.ek) l.push(['ek', 'ekskluzivno'])
  return l
}

function Izbor({ id, t, v, na, opcije }) {
  return (
    <label className="polje" htmlFor={id}><span className="polje-t">{t}</span>
      <select id={id} value={v} onChange={(e) => na(e.target.value)}>{opcije.map(([q, n]) => <option key={q} value={q}>{n}</option>)}</select>
    </label>
  )
}

// Svi filteri na jednom mjestu. Na računaru stoje lijevo od liste, a na telefonu se otvore preko nje.
function Filteri({ f, na, k, naC, iznosi }) {
  const { stope } = GRANICE[f.a]
  // Dok katalog ne stigne, brojevi su iz pripremi.py (bez ostalih filtera), pa dugmad ne skaču.
  const brojV = useMemo(() => (k ? Object.fromEntries(VRSTE_SVE.map((v) => [v, filtriraj(k, { ...f, v }).length])) : Object.fromEntries(VRSTE_SVE.map((v) => [v, poc.broj[`${f.a}-${v}`] || 0]))), [k, f])
  // Prekidač stoji samo kad agencija u toj ponudi ima bar jednu označenu.
  const ek = useMemo(() => (k ? filtriraj(k, { ...POCETNI_FILTER, a: f.a, ek: 1 }).length : 0), [k, f.a])
  const cijene = [[0, 'Svejedno'], ...stope.map((c) => [c, km(c)])]
  const kv = (gore) => [[0, gore ? 'Bez granice' : 'Svejedno'], ...KVADRATI.map((m) => [m, `${broj(m)} m²`])]
  return (
    <div className="filteri-p">
      {(ek > 0 || f.ek > 0) && <label className="samo-ek"><input type="checkbox" checked={!!f.ek} onChange={(e) => na({ ek: e.target.checked ? 1 : 0 })} />Samo ekskluzivne<span>{ek}</span></label>}
      <fieldset>
        <legend>Vrsta</legend>
        <div className="cipovi">
          {['sve', ...VRSTE_SVE].map((v) => (v === 'sve' || !brojV || brojV[v] > 0 || f.v === v) && (
            <button key={v} type="button" aria-pressed={f.v === v} onClick={() => na({ v, s: BEZ_SOBA.has(v) ? 0 : f.s })}>{VRSTE[v][0]}{v !== 'sve' ? <span>{brojV[v]}</span> : null}</button>
          ))}
        </div>
      </fieldset>
      {/* Najviša cijena je iznad liste. Na telefonu filteri prekriju listu, pa je tamo i ovdje. */}
      <div className="cijene-f">
        <Izbor id="f-od" t={`Cijena od${f.a === 'najam' ? ', mjesečno' : ''}`} v={f.od} na={(v) => na({ od: +v, c: f.c && +v >= f.c ? null : f.c })} opcije={cijene} />
        <Izbor id="f-do-t" t="Cijena do" v={f.c || 0} na={(v) => naC(+v || null)} opcije={[[0, 'Bez granice'], ...iznosi.map((c) => [c, km(c)])]} />
      </div>
      <fieldset className="dvoje-p">
        <legend>Kvadratura</legend>
        <Izbor id="f-m" t="od" v={f.m} na={(v) => na({ m: +v, md: f.md && +v >= f.md ? 0 : f.md })} opcije={kv(false)} />
        <Izbor id="f-md" t="do" v={f.md} na={(v) => na({ md: +v, m: +v && f.m >= +v ? 0 : f.m })} opcije={kv(true)} />
      </fieldset>
      {!BEZ_SOBA.has(f.v) && <fieldset>
        <legend>Spavaće sobe</legend>
        <div className="cipovi">
          {[0, 1, 2, 3, 4].map((s) => <button key={s} type="button" aria-pressed={f.s === s} onClick={() => na({ s })}>{s ? `${s}+` : 'Svejedno'}</button>)}
        </div>
      </fieldset>}
      <label className="polje" htmlFor="f-q">Naselje, ulica ili riječ
        <input id="f-q" type="search" value={f.q} placeholder="npr. Kolobara, bazen" onChange={(e) => na({ q: e.target.value })} />
      </label>
      <label className="polje" htmlFor="f-e">Emporium ID
        <input id="f-e" type="search" inputMode="numeric" value={f.e} placeholder="npr. 2867" onChange={(e) => na({ e: e.target.value })} />
        {cistId(f.e) && <small>Uz ID ostali filteri ne važe.</small>}
      </label>
      <Izbor id="f-g" t="Agentica" v={f.g} na={(g) => na({ g })} opcije={[['', 'Sve tri'], ...AGENTICE.map((a) => [a.k, a.ime])]} />
    </div>
  )
}

export default function StranaPonuda({ search }) {
  const f = useMemo(() => izUrla(search), [search])
  const [k, setK] = useState(katalogOdmah)
  const [greska, setGreska] = useState(false)
  const [jos, setJos] = useState(() => history.state?.jos || 1)
  const [panel, setPanel] = useState(false)
  const [skriven, setSkriven] = useState(false)
  const dugmeF = useRef(null), naslovP = useRef(null), mreza = useRef(null), bilo = useRef(null)
  // Telefon: traka sa filterima se skloni dok kupac skroluje nadolje i vrati čim krene nagore.
  useEffect(() => {
    const q = matchMedia('(max-width:999.98px)')
    let y = scrollY
    const s = () => { const d = scrollY - y; if (Math.abs(d) < 12) return; setSkriven(q.matches && d > 0 && scrollY > 300); y = scrollY }
    addEventListener('scroll', s, { passive: true })
    return () => removeEventListener('scroll', s)
  }, [])
  useEffect(() => { if (!k) ucitajKatalog().then(setK, () => setGreska(true)) }, [k])
  const rez = useMemo(() => (k ? filtriraj(k, f) : null), [k, f])
  const na = (p) => {
    let n = { ...f, ...p }
    // ID je tačno jedna nekretnina: uz njega ostalo ne važi, a promjena drugog filtera ga skine.
    if ('e' in p && k) n = { ...zaPonudu(k, n), e: p.e }
    else if (!('r' in p)) n.e = ''
    if (p.a && p.a !== f.a) Object.assign(n, { c: null, od: 0, v: k && filtriraj(k, { ...POCETNI_FILTER, a: p.a, v: f.v }).length ? f.v : 'sve' })
    setJos(1)
    bilo.current = snimi(mreza.current)
    idi(`${OSNOVA}/nekretnine${uUrl(n)}`, { zamijeni: true, stanje: { jos: 1 } })
    // Ako je kupac duboko u listi, nova lista kreće od vrha, ali stranica ne skače kad filter mijenja na telefonu.
    const r = document.querySelector('.rezultati')
    if (!panel && r && r.getBoundingClientRect().top < 0) r.scrollIntoView({ block: 'start' })
  }
  // Oglasi koji ostaju mirno pređu na novo mjesto, a novi se pojave.
  useLayoutEffect(() => { presloz(mreza.current, bilo.current); bilo.current = null }, [rez])
  const vise = () => { setJos(jos + 1); history.replaceState({ ...history.state, jos: jos + 1 }, '') }
  const ozn = oznake(f), uk = rez?.length ?? 0
  const uslovi = ozn.filter((o) => o[0] !== 'v').map((o) => o[1])
  const recenica = `${f.a === 'najam' ? 'za najam' : 'za kupovinu'}${uslovi.length ? ': ' + uslovi.join(', ') : ''}`
  useEffect(() => { document.title = `${rez ? kolicina(uk, f.v) + ' ' + recenica : 'Ponuda nekretnina'} | Emporium Nekretnine` }, [rez, uk, f.v, recenica])

  // Panel na telefonu: Escape ga zatvori, fokus ide u panel i vraća se na dugme.
  useEffect(() => {
    if (!panel) return
    document.documentElement.classList.add('zakljucano')
    naslovP.current?.focus()
    const esc = (e) => e.key === 'Escape' && setPanel(false)
    addEventListener('keydown', esc)
    return () => { document.documentElement.classList.remove('zakljucano'); removeEventListener('keydown', esc); dugmeF.current?.focus() }
  }, [panel])

  const ponisti = () => na({ ...POCETNI_FILTER, a: f.a })
  const pokazano = rez ? rez.slice(0, jos * STRANA) : []
  const tr = `Dobar dan, tražim ${VRSTE[f.v][4]}${f.a === 'najam' ? ' za najam' : ''}${f.c ? ` do ${km(f.c)}` : ''}${f.m ? `, najmanje ${f.m} m²` : ''}${f.s ? `, ${sobe(f.s)} ili više` : ''}. Javite mi kad se pojavi.`
  // Vrsta stoji u naslovu, a najviša cijena u svojoj kontroli, pa se u oznakama ne ponavljaju.
  const cip = oznake({ ...f, v: 'sve', c: null }), nFiltera = ozn.filter((o) => o[0] !== 'c').length
  // Jedna kontrola za najvišu cijenu: spisak iznosa, a sa strane korak jeftinije i skuplje.
  const st = k ? moguce(k, f.a, f.v).do : GRANICE[f.a].stope
  const dolje = korak(f.a, f.c, -1, st), gore = korak(f.a, f.c, 1, st)
  const iznosi = f.c && !st.includes(f.c) ? [...st, f.c].sort((a, b) => a - b) : st
  const naC = (c) => na({ c, od: c && f.od >= c ? 0 : f.od, r: c ? (f.r === 'novo' ? 'skupo' : f.r) : f.r === 'skupo' ? 'novo' : f.r })
  // Izabrani filteri kao oznake koje se skidaju klikom. Na računaru stoje u redu sa poretkom, na telefonu ispod trake.
  const aktivni = (cls) => ozn.length > 0 && (
    <ul className={`aktivni ${cls}${cip.length ? '' : ' samo'}`} aria-label="Izabrani filteri">
      {cip.map(([q, t, prazno]) => <li key={q}><button type="button" onClick={() => na(prazno || { [q]: POCETNI_FILTER[q] })} aria-label={`Skini filter: ${t}`}>{t}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></li>)}
      <li><button type="button" className="ponisti" onClick={ponisti}>Poništi sve</button></li>
    </ul>
  )
  return (
    <div className="strana-ponuda">
      <div className="ponuda-glava">
        <div className={`jez${f.a === 'najam' ? ' drugi' : ''}`} role="group" aria-label="Kupovina ili najam"><i aria-hidden="true" />
          {[['prodaja', 'Kupovina'], ['najam', 'Najam']].map(([a, t]) => <button key={a} type="button" aria-pressed={f.a === a} onClick={() => a !== f.a && na({ a })}>{t}</button>)}
        </div>
        <div className="broj-rez" aria-live="polite">
          <h1>{rez ? `${kolicina(uk, f.v)} ${f.a === 'najam' ? 'za najam' : 'za kupovinu'}` : 'Ponuda nekretnina'}</h1>
          <p className="skriven">{rez ? uslovi.join(', ') : 'Učitava se ponuda'}</p>
        </div>
        <div className="cijena-p" role="group" aria-label="Najviša cijena">
          <button type="button" className="kor" disabled={!dolje} aria-label={dolje ? `Jeftinije, do ${km(dolje)}` : 'Jeftinije'} onClick={() => naC(dolje)}><Str d="l" /></button>
          <label><span>Cijena do{f.a === 'najam' ? ', mjesečno' : ''}</span>
            <select id="f-do" value={f.c || 0} onChange={(e) => naC(+e.target.value || null)}>{[[0, 'Bez granice'], ...iznosi.map((c) => [c, km(c)])].map(([q, n]) => <option key={q} value={q}>{n}</option>)}</select>
          </label>
          <button type="button" className="kor" disabled={gore === undefined} aria-label={gore ? `Skuplje, do ${km(gore)}` : 'Skuplje, bez granice'} onClick={() => naC(gore)}><Str d="d" /></button>
        </div>
      </div>
      <div className="ponuda-tijelo">
        <aside className={`panel${panel ? ' otvoren' : ''}`} aria-label="Filteri" role={panel ? 'dialog' : undefined} aria-modal={panel || undefined}>
          <div className="panel-vrh"><h2 tabIndex={-1} ref={naslovP}>Filteri</h2><button type="button" className="zatvori" onClick={() => setPanel(false)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>Zatvori</button></div>
          <Filteri f={f} na={na} k={k} naC={naC} iznosi={iznosi} />
          <div className="panel-dno">
            {ozn.length > 0 && <button type="button" className="ponisti" onClick={ponisti}>Poništi sve</button>}
            <button type="button" className="dugme pun pokazi" onClick={() => setPanel(false)}>{rez ? (uk ? `Pokaži ${broj(uk)} ${uk % 10 === 1 && uk % 100 !== 11 ? VRSTE[f.v][4] : rijec(uk, f.v)}` : 'Nema takve nekretnine') : 'Pokaži'}</button>
          </div>
        </aside>
        <div className="rezultati">
          <div className={`alati${skriven && !panel ? ' sklonjena' : ''}`}>
            <button type="button" className="dugme obris otvori-f" ref={dugmeF} aria-expanded={panel} onClick={() => setPanel(true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>Filteri{nFiltera ? <span className="znacka">{nFiltera}</span> : null}
            </button>
            <Izbor id="f-r" t="Poredaj" v={f.r} na={(r) => na({ r })} opcije={PORETKA} />
            {aktivni('na-racunaru')}
          </div>
          {aktivni('na-telefonu')}
          {greska && <p className="prazno">Ponuda se nije učitala. Provjerite internet i osvježite stranicu.</p>}
          {!rez && !greska && <div className="mreza cekam" aria-hidden="true">{[...Array(6)].map((_, i) => <span key={i}><span className="slika" /></span>)}</div>}
          {rez && uk > 0 && <div className="mreza" ref={mreza}>{pokazano.map((x, i) => <Kartica key={x.id} x={x} zurno={i < 3} prst />)}</div>}
          {rez && uk === 0 && (
            <div className="prazno"><p>Trenutno nema takve nekretnine. Pišite nam šta tražite.</p>
              <div><a className="dugme pun" href={wa(tr)} target="_blank" rel="noopener">Pišite na WhatsApp</a>{ozn.length > 0 && <button type="button" className="ponisti" onClick={ponisti}>Poništi filtere</button>}</div></div>
          )}
          {rez && uk > pokazano.length && (
            <div className="jos-p"><p>Prikazano {broj(pokazano.length)} od {broj(uk)}</p><button type="button" className="dugme pun" onClick={vise}>Prikaži još {Math.min(STRANA, uk - pokazano.length)}</button></div>
          )}
        </div>
      </div>
    </div>
  )
}
