import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Nema from './Nema.jsx'
import { Mreza } from '../dijelovi/Kartica.jsx'
import Logo, { imaLogo } from '../dijelovi/Logo.jsx'
import { useMjera } from '../mjera.jsx'
import { useKatalog, trazi, sortiraj, uBroju, poredaj, komada, POL } from '../podaci.js'

const POKLON = ['torbice', 'novcanici', 'dodaci']
const KORAK = 30

export function Mrvice({ dijelovi }) {
  return (
    <nav className="mrvice" aria-label="Putanja"><ol>
      <li><Link to="/">Početna</Link></li>
      {dijelovi.map(([n, to], i) => <li key={i}>{to ? <Link to={to}>{n}</Link> : <span aria-current="page">{n}</span>}</li>)}
    </ol></nav>
  )
}

function Izbor({ ime, v, onV, children }) {
  return (
    <label className={'izbor' + (v ? ' ima' : '')}><span className="sr">{ime}</span>
      <select value={v} onChange={(e) => onV(e.target.value)}>{children}</select><Ikona ime="dolje" vel={16} />
    </label>
  )
}

export default function Katalog({ vrsta, s }) {
  const k = useKatalog()
  const { mj, ima, setSamo, setOtvoren } = useMjera()
  const [sp, setSp] = useSearchParams()
  const [koliko, setKoliko] = useState(KORAK)
  const q = sp.get('q') || '', pol = sp.get('p') || '', br = sp.get('br') || '', od = sp.get('od') || '', vel = sp.get('v') || '', gr = sp.get('do') || '', sort = sp.get('sort') || ''
  const O = vrsta === 'odjel' ? k?.odjel[s] : null
  const B = vrsta === 'brend' ? k?.brend[s] : null
  const naslov = O?.n || B?.n || { sve: ima && mj.samo ? 'Sve u Vašem broju' : 'Cijela ponuda', pokloni: 'Poklon bez broja', pretraga: `Pretraga: ${q}` }[vrsta] || ''
  useEffect(() => { document.title = `${naslov} · NP Originali Nino` }, [naslov])
  useEffect(() => { setKoliko(KORAK) }, [sp.toString(), mj])

  const osnova = useMemo(() => {
    if (!k) return []
    if (vrsta === 'odjel') return k.artikli.filter((a) => a.o === s)
    if (vrsta === 'brend') return k.artikli.filter((a) => a.b === B?.n)
    if (vrsta === 'pokloni') return k.artikli.filter((a) => POKLON.includes(a.o) && !a.v.length)
    if (vrsta === 'pretraga') return trazi(k.artikli, q)
    return k.artikli
  }, [k, vrsta, s, q, B])

  // Ručno izabran broj u filteru ima prednost nad kupčevim.
  const poMjeri = ima && mj.samo && !vel
  const bezBroja = useMemo(() => osnova.filter((a) =>
    (!pol || a.p === pol || a.p === 'svi') && (!br || k.sBrenda.get(a.b) === br) && (!od || a.o === od) && (!gr || a.c <= +gr)), [osnova, pol, br, od, gr, k])
  const lista = useMemo(() => {
    let l = bezBroja
    if (vel) l = l.filter((a) => a.v.includes(vel))
    else if (poMjeri) l = l.filter((a) => (vrsta === 'sve' && !od ? uBroju(a, mj) === true : uBroju(a, mj) !== false))
    return sortiraj(l, sort)
  }, [bezBroja, vel, poMjeri, mj, vrsta, od, sort])

  const brendovi = useMemo(() => { const m = new Map(); for (const a of osnova) if (a.b) m.set(a.b, (m.get(a.b) || 0) + 1); return [...m].sort((a, b) => a[0].localeCompare(b[0])) }, [osnova])
  const odjeli = useMemo(() => { const m = new Set(osnova.map((a) => a.o)); return (k?.odjeli || []).filter((o) => m.has(o.s)) }, [osnova, k])
  const brojevi = useMemo(() => (O?.m ? poredaj(new Set(osnova.flatMap((a) => a.v))) : []), [osnova, O])
  const polovi = useMemo(() => new Set(osnova.map((a) => a.p)), [osnova])

  if (!k) return <div className="omot stranica ucitava" aria-busy="true" />
  if ((vrsta === 'odjel' && !O) || (vrsta === 'brend' && !B)) return <Nema />

  const postavi = (kljuc, v) => { const n = new URLSearchParams(sp); v ? n.set(kljuc, v) : n.delete(kljuc); setSp(n, { replace: true }) }
  const ocisti = () => setSp(q ? { q } : {}, { replace: true })
  const filtera = pol || br || od || vel || gr
  const sakriveno = poMjeri ? bezBroja.length - lista.length : 0
  const nas = (O?.m === 'obuca' ? [mj.b] : O?.m ? [mj.o] : [mj.o, mj.b]).filter(Boolean).join(' i ')

  return (
    <div className={'omot stranica' + (B ? ' brend-str' : '')}>
      <Mrvice dijelovi={[...(B ? [['Brendovi', '/brendovi']] : []), [naslov]]} />
      {B && imaLogo(B.s) ? (
        <header className="brend-ploca">
          <span className="brend-ploca-logo"><Logo s={B.s} n={B.n} ton="boje" alt={false} /></span>
          <div><h1>{naslov}</h1><p role="status">{komada(lista.length)}, sve originalno</p></div>
        </header>
      ) : (
        <header className="kat-glava">
          <h1>{naslov}</h1>
          <p role="status">{komada(lista.length)}</p>
        </header>
      )}

      <div className="filteri" role="group" aria-label="Filteri">
        {vrsta !== 'odjel' && odjeli.length > 1 && (
          <Izbor ime="Odjel" v={od} onV={(v) => postavi('od', v)}><option value="">Svi odjeli</option>{odjeli.map((o) => <option key={o.s} value={o.s}>{o.n}</option>)}</Izbor>
        )}
        {vrsta !== 'brend' && brendovi.length > 1 && (
          <Izbor ime="Brend" v={br} onV={(v) => postavi('br', v)}><option value="">Svi brendovi</option>{brendovi.map(([n, b]) => <option key={n} value={k.sBrenda.get(n)}>{n} ({b})</option>)}</Izbor>
        )}
        {polovi.has('zene') && polovi.has('muskarci') && (
          <Izbor ime="Za koga" v={pol} onV={(v) => postavi('p', v)}><option value="">Za sve</option>{Object.entries(POL).map(([v, n]) => <option key={v} value={v}>{n}</option>)}</Izbor>
        )}
        <Izbor ime="Cijena do" v={gr} onV={(v) => postavi('do', v)}><option value="">Svaka cijena</option>{[50, 100, 150, 200, 300].map((c) => <option key={c} value={c}>do {c} KM</option>)}</Izbor>
        <Izbor ime="Redoslijed" v={sort} onV={(v) => postavi('sort', v)}><option value="">Najnovije prvo</option><option value="jeftinije">Cijena, od niže</option><option value="skuplje">Cijena, od više</option></Izbor>
        {filtera && <button type="button" className="dugme-tekst" onClick={ocisti}>Poništi filtere</button>}
      </div>

      {brojevi.length > 0 && (
        <div className="kat-brojevi" role="group" aria-label="Broj">
          {brojevi.map((v) => {
            const aktivan = vel ? vel === v : poMjeri && (O.m === 'obuca' ? mj.b : mj.o) === v
            return <button key={v} type="button" className="broj" aria-pressed={aktivan} onClick={() => { if (aktivan && !vel) setSamo(false); else postavi('v', vel === v ? '' : v) }}>{v}</button>
          })}
        </div>
      )}

      {vrsta !== 'pokloni' && !vel && (
        ima ? (
          (sakriveno > 0 || !mj.samo) && (
            <p className="traka-broj">
              {mj.samo ? <>Sakriveno je {komada(sakriveno)} {vrsta === 'sve' ? `jer nisu u broju ${nas} ili nemaju broj` : `jer nisu u broju ${nas}`}.</> : <>Prikazani su svi brojevi.</>}
              <button type="button" className="dugme-tekst" onClick={() => setSamo(!mj.samo)}>{mj.samo ? 'Prikaži sve' : `Samo broj ${nas}`}</button>
            </p>
          )
        ) : (O?.m || vrsta === 'sve') && (
          <p className="traka-broj">Izaberite svoj broj i ostane samo ono što Vam odgovara.<button type="button" className="dugme-tekst" onClick={() => setOtvoren(true)}>Izaberi broj</button></p>
        )
      )}

      {lista.length ? (
        <>
          <Mreza lista={lista.slice(0, koliko)} />
          {lista.length > koliko && (
            <p className="jos"><button className="dugme obrub" onClick={() => setKoliko(koliko + KORAK)}>Prikaži još {Math.min(KORAK, lista.length - koliko)}</button><span>Prikazano {koliko} od {lista.length}</span></p>
          )}
        </>
      ) : (
        <div className="prazno">
          <h2>{vrsta === 'pretraga' && !osnova.length ? 'Ništa ne odgovara pretrazi' : 'U ovom izboru trenutno nema ništa'}</h2>
          <p>{vrsta === 'pretraga' && !osnova.length ? 'Probajte samo brend ili samo vrstu, na primjer Guess ili jakna.' : 'Nova roba stiže skoro svaki dan. Proširite izbor ili se vratite za koji dan.'}</p>
          {sakriveno > 0 ? <button className="dugme" onClick={() => setSamo(false)}>Prikaži sve brojeve</button> : filtera ? <button className="dugme" onClick={ocisti}>Poništi filtere</button> : <Link to="/sve" className="dugme">Cijela ponuda</Link>}
        </div>
      )}
    </div>
  )
}
