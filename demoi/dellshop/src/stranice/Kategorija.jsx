import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { KarticaPrazna } from '../dijelovi/Kartica.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, jedanPoVarijanti, trazi, km, slika } from '../podaci.js'
import Nema from './Nema.jsx'

const PO_STRANICI = 24
const SORT = [['preporuceno', 'Preporučeno'], ['jeftinije', 'Cijena: od najniže'], ['skuplje', 'Cijena: od najviše'], ['naziv', 'Naziv A do Ž']]
const RASPON = [[0, 100], [100, 300], [300, 700], [700, 1500], [1500, null]]

const lista = (v) => (v ? v.split(',').filter(Boolean) : [])

export function Mrvice({ dijelovi }) {
  return (
    <nav className="mrvice" aria-label="Putanja">
      <ol>
        <li><Link to="/">Početna</Link></li>
        {dijelovi.map(([n, to], i) => <li key={i}>{to ? <Link to={to}>{n}</Link> : <span aria-current="page">{n}</span>}</li>)}
      </ol>
    </nav>
  )
}

function TonerRed({ a }) {
  const { dodaj } = useKorpa()
  return (
    <li className="toner-red">
      <Link to={'/artikal/' + a.s} className="mini-sl"><img src={slika(a.img)} alt="" loading="lazy" /></Link>
      <Link to={'/artikal/' + a.s} className="toner-ime"><span className="marka">{a.tb}</span><b className="mono">{a.n.replace(/^(Toner|Tinta)\s+/, '')}</b><small>{a.n.split(' ')[0]}</small></Link>
      <b className="cijena">{km(a.c)}</b>
      <button className="u-korpu" onClick={() => dodaj(a)} aria-label={'Dodaj u korpu: ' + a.n}><Ikona ime="korpa" vel={19} /><span>U korpu</span></button>
    </li>
  )
}

export default function Kategorija() {
  const { grupa } = useParams()
  const k = useKatalog()
  const [sp, setSp] = useSearchParams()
  const [filteri, setFilteri] = useState(false)
  const pod = lista(sp.get('pod')).map(Number)
  const brend = lista(sp.get('brend'))
  const od = sp.get('od') ? Number(sp.get('od')) : null
  const doC = sp.get('do') ? Number(sp.get('do')) : null
  const stanje = sp.get('stanje') || ''
  const sort = sp.get('sort') || 'preporuceno'
  const q = sp.get('q') || ''
  const str = Number(sp.get('str') || 1)
  const toneri = grupa === 'toneri'
  const [qPolje, setQPolje] = useState(q)
  useEffect(() => setQPolje(q), [q])

  function postavi(kljuc, vrijednost) {
    const n = new URLSearchParams(sp)
    if (vrijednost === '' || vrijednost == null || (Array.isArray(vrijednost) && !vrijednost.length)) n.delete(kljuc)
    else n.set(kljuc, Array.isArray(vrijednost) ? vrijednost.join(',') : vrijednost)
    if (kljuc !== 'str') n.delete('str')
    setSp(n, { replace: true, preventScrollReset: true })
  }
  const prebaci = (kljuc, niz, v) => postavi(kljuc, niz.includes(v) ? niz.filter((x) => x !== v) : [...niz, v])

  const g = k?.grupa[grupa]
  const osnova = useMemo(() => {
    if (!k || !g) return []
    const u = q ? trazi(k, q, 2000).filter((a) => a.g === grupa) : k.artikli.filter((a) => a.g === grupa)
    return u
  }, [k, grupa, q])

  const { rez, brendovi } = useMemo(() => {
    const prolazi = (a, bez) =>
      (bez === 'pod' || !pod.length || pod.includes(a.k)) &&
      (bez === 'brend' || !brend.length || brend.includes(toneri ? a.tb : a.b)) &&
      (od == null || a.c >= od) && (doC == null || a.c <= doC) &&
      (!stanje || (stanje === 'polovno' ? a.u : !a.u))
    let r = osnova.filter((a) => prolazi(a))
    const bb = {}
    for (const a of osnova) if (prolazi(a, 'brend')) { const b = toneri ? a.tb : a.b; if (b) bb[b] = (bb[b] || 0) + 1 }
    if (!toneri) r = jedanPoVarijanti(r)
    if (sort === 'jeftinije') r = [...r].sort((x, y) => x.c - y.c)
    if (sort === 'skuplje') r = [...r].sort((x, y) => y.c - x.c)
    if (sort === 'naziv') r = [...r].sort((x, y) => (x.nv || x.n).localeCompare(y.nv || y.n, 'bs'))
    if (sort === 'preporuceno' && !q) { const t = (x) => (x.img.startsWith('slike/') ? (x.u ? 1 : 2) : 0); r = [...r].sort((x, y) => t(y) - t(x)) }
    return { rez: r, brendovi: Object.entries(bb).sort((x, y) => y[1] - x[1]) }
  }, [osnova, sp.toString()])

  const podBroj = useMemo(() => {
    const m = {}
    for (const a of osnova) m[a.k] = (m[a.k] || 0) + 1
    return m
  }, [osnova])

  useEffect(() => {
    document.title = g ? `${g.n} · DELLSHOP Vitez` : 'DELLSHOP'
  }, [g])

  if (k && !g) return <Nema />
  const prikaz = rez.slice(0, str * PO_STRANICI)
  const aktivno = pod.length + brend.length + (od != null || doC != null ? 1 : 0) + (stanje ? 1 : 0)
  const naslov = stanje === 'polovno' ? 'Polovni telefoni' : pod.length === 1 && k ? k.imePod[pod[0]] : g?.n || ''

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={pod.length === 1 || stanje ? [[g?.n, '/kategorija/' + grupa], [naslov]] : [[g?.n || '…']]} />
      <div className="kat-glava">
        <h1>{naslov}</h1>
        <p>{k ? `${rez.length} ${rez.length % 10 === 1 && rez.length % 100 !== 11 ? 'artikal' : 'artikala'}` : 'Učitavam artikle…'}{q && <> za „{q}”</>}</p>
      </div>

      {toneri && (
        <form className="toner-trazi" onSubmit={(e) => { e.preventDefault(); postavi('q', qPolje.trim()) }}>
          <Ikona ime="printer" vel={28} />
          <label htmlFor="tq">Oznaka tonera ili model printera</label>
          <input id="tq" value={qPolje} onChange={(e) => setQPolje(e.target.value)} placeholder="npr. CF259A, TN-2420, MLT-D111" />
          <button className="dugme">Traži</button>
          {q && <button type="button" className="dugme dugme-obrub-tamni" onClick={() => postavi('q', '')}>Očisti</button>}
        </form>
      )}

      <div className="kat-raspored">
        <aside className={'filteri' + (filteri ? ' otvoreni' : '')} aria-label="Filteri">
          <div className="filteri-glava">
            <h2>Filteri</h2>
            <button className="ikona-dugme" onClick={() => setFilteri(false)} aria-label="Zatvori filtere"><Ikona ime="x" /></button>
          </div>
          {g && g.pod.length > 1 && (
            <fieldset>
              <legend>Vrsta</legend>
              {g.pod.filter((p) => podBroj[p.id]).map((p) => (
                <label key={p.id} className="izbor"><input type="checkbox" checked={pod.includes(p.id)} onChange={() => prebaci('pod', pod, p.id)} /><span>{p.n}</span><small>{podBroj[p.id]}</small></label>
              ))}
            </fieldset>
          )}
          {brendovi.length > 1 && (
            <fieldset>
              <legend>{toneri ? 'Printer' : 'Brend'}</legend>
              {brendovi.slice(0, 14).map(([b, n]) => (
                <label key={b} className="izbor"><input type="checkbox" checked={brend.includes(b)} onChange={() => prebaci('brend', brend, b)} /><span>{b}</span><small>{n}</small></label>
              ))}
            </fieldset>
          )}
          <fieldset>
            <legend>Cijena</legend>
            <div className="cip-red">
              {RASPON.map(([a, b]) => {
                const akt = od === a && doC === b
                return <button type="button" key={a} className={'cip' + (akt ? ' akt' : '')} aria-pressed={akt}
                  onClick={() => { const n = new URLSearchParams(sp); if (akt) { n.delete('od'); n.delete('do') } else { n.set('od', a); b ? n.set('do', b) : n.delete('do') } n.delete('str'); setSp(n, { replace: true }) }}>
                  {b ? `${a} do ${b} KM` : `preko ${a} KM`}</button>
              })}
            </div>
          </fieldset>
          {grupa === 'mobiteli' && (
            <fieldset>
              <legend>Stanje</legend>
              {[['', 'Sve'], ['novo', 'Novo'], ['polovno', 'Polovno']].map(([v, n]) => (
                <label key={v} className="izbor"><input type="radio" name="stanje" checked={stanje === v} onChange={() => postavi('stanje', v)} /><span>{n}</span></label>
              ))}
            </fieldset>
          )}
          {aktivno > 0 && <button className="dugme dugme-obrub-tamni puno" onClick={() => setSp(q ? { q } : {}, { replace: true })}>Poništi filtere</button>}
          <button className="dugme puno filteri-prikazi" onClick={() => setFilteri(false)}>Prikaži {rez.length} artikala</button>
        </aside>

        <div className="kat-sadrzaj">
          <div className="alatna">
            <button className="dugme dugme-obrub-tamni filteri-dugme" onClick={() => setFilteri(true)}><Ikona ime="filter" vel={18} /> Filteri{aktivno ? ` (${aktivno})` : ''}</button>
            <label className="sortiraj"><span>Poredaj</span>
              <select value={sort} onChange={(e) => postavi('sort', e.target.value === 'preporuceno' ? '' : e.target.value)}>
                {SORT.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
          </div>

          {!k ? (
            <div className="mreza-artikala">{Array.from({ length: 8 }, (_, i) => <KarticaPrazna key={i} />)}</div>
          ) : rez.length === 0 ? (
            <div className="prazno"><h2>Nema artikala za ove filtere</h2><p>Poništite neki filter ili pitajte nas porukom, možda artikal stiže uskoro.</p></div>
          ) : toneri ? (
            <ul className="toner-lista">{prikaz.map((a) => <TonerRed key={a.id} a={a} />)}</ul>
          ) : (
            <div className="mreza-artikala">{prikaz.map((a) => <Kartica key={a.id} a={a} />)}</div>
          )}

          {rez.length > prikaz.length && (
            <div className="jos">
              <p>Prikazano {prikaz.length} od {rez.length}</p>
              <div className="jos-traka"><span style={{ width: (prikaz.length / rez.length) * 100 + '%' }} /></div>
              <button className="dugme dugme-obrub-tamni" onClick={() => postavi('str', String(str + 1))}>Prikaži još {Math.min(PO_STRANICI, rez.length - prikaz.length)}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
