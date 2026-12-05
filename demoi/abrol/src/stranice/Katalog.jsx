import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { KarticaPrazna } from '../dijelovi/Kartica.jsx'
import BiracVozila from '../dijelovi/BiracVozila.jsx'
import { useKatalog, trazi, odgovara, imeVozila, broj } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'
import Nema from './Nema.jsx'

const PO_STRANICI = 24
const SORT = [['preporuceno', 'Preporučeno'], ['jeftinije', 'Cijena: od najniže'], ['skuplje', 'Cijena: od najviše'], ['naziv', 'Naziv A do Ž']]
const RASPON = [[0, 30], [30, 80], [80, 200], [200, null]]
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

export default function Katalog() {
  const { grupa } = useParams()
  const k = useKatalog()
  const { voz, setVoz, otvoriUpit } = useVozilo()
  const [sp, setSp] = useSearchParams()
  const [filteri, setFilteri] = useState(false)
  const pod = lista(sp.get('pod')).map(Number)
  const prz = lista(sp.get('proizvodjac'))
  const od = sp.get('od') ? Number(sp.get('od')) : null
  const doC = sp.get('do') ? Number(sp.get('do')) : null
  const sort = sp.get('sort') || 'preporuceno'
  const q = sp.get('q') || ''
  const sva = sp.get('vozilo') === 'sva'
  const str = Number(sp.get('str') || 1)

  function postavi(kljuc, vrijednost) {
    const n = new URLSearchParams(sp)
    if (vrijednost === '' || vrijednost == null || (Array.isArray(vrijednost) && !vrijednost.length)) n.delete(kljuc)
    else n.set(kljuc, Array.isArray(vrijednost) ? vrijednost.join(',') : vrijednost)
    if (kljuc !== 'str') n.delete('str')
    setSp(n, { replace: true, preventScrollReset: true })
  }
  const prebaci = (kljuc, niz, v) => postavi(kljuc, niz.includes(v) ? niz.filter((x) => x !== v) : [...niz, v])

  const g = grupa ? k?.grupa[grupa] : null
  const filtrirajVozilo = voz && !sva

  const osnova = useMemo(() => {
    if (!k || (grupa && !g)) return []
    let u = q ? trazi(k, q, 2000) : k.artikli
    if (grupa) u = u.filter((a) => a.g === grupa)
    return u
  }, [k, grupa, q])

  const zaVozilo = useMemo(() => (filtrirajVozilo ? osnova.filter((a) => { const o = odgovara(a, voz); return o === 'da' || o === 'sva' || o === 'marka' }) : osnova), [osnova, voz?.m, voz?.mo, filtrirajVozilo])

  const { rez, proizvodjaci, podBroj } = useMemo(() => {
    const prolazi = (a, bez) =>
      (bez === 'pod' || !pod.length || pod.includes(a.k)) &&
      (bez === 'prz' || !prz.length || prz.includes(a.b)) &&
      (od == null || (!a.up && a.c >= od)) && (doC == null || (!a.up && a.c <= doC))
    let r = zaVozilo.filter((a) => prolazi(a))
    const pp = {}, pb = {}
    for (const a of zaVozilo) {
      if (a.b && prolazi(a, 'prz')) pp[a.b] = (pp[a.b] || 0) + 1
      if (prolazi(a, 'pod')) pb[a.k] = (pb[a.k] || 0) + 1
    }
    const tez = (a) => (odgovara(a, voz) === 'da' ? 3 : 0) + (a.img?.startsWith('slike/') ? 1 : 0) + (a.up ? -2 : 0)
    if (sort === 'jeftinije') r = [...r].sort((x, y) => (x.up - y.up) || x.c - y.c)
    if (sort === 'skuplje') r = [...r].sort((x, y) => y.c - x.c)
    if (sort === 'naziv') r = [...r].sort((x, y) => x.n.localeCompare(y.n, 'bs'))
    if (sort === 'preporuceno' && !q) r = [...r].sort((x, y) => tez(y) - tez(x))
    return { rez: r, proizvodjaci: Object.entries(pp).sort((x, y) => y[1] - x[1]), podBroj: pb }
  }, [zaVozilo, sp.toString()])

  const podkategorije = g ? g.pod : k ? k.kategorije.flatMap((x) => x.pod).filter((p) => podBroj[p.id]).sort((x, y) => podBroj[y.id] - podBroj[x.id]).slice(0, 14) : []
  const naslov = q ? `Rezultati za „${q}”` : pod.length === 1 && k ? k.imePod[pod[0]] : g?.n || 'Svi dijelovi'

  useEffect(() => { document.title = `${naslov} · ABROL Mostar` }, [naslov])
  if (k && grupa && !g) return <Nema />

  const prikaz = rez.slice(0, str * PO_STRANICI)
  const aktivno = pod.length + prz.length + (od != null || doC != null ? 1 : 0)
  const ime = imeVozila(k, voz)

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={g ? (pod.length === 1 ? [[g.n, '/kategorija/' + grupa], [naslov]] : [[g.n]]) : [[q ? 'Pretraga' : 'Svi dijelovi']]} />
      <div className="kat-glava">
        <div>
          <h1>{naslov}</h1>
          <p>{k ? broj(rez.length, 'dio', 'dijela', 'dijelova') : 'Učitavam dijelove…'}{filtrirajVozilo && <> za <b>{ime}</b></>}</p>
        </div>
        {voz && (
          <div className="vozilo-traka" role="group" aria-label="Filter po vozilu">
            <Ikona ime="auto" vel={20} />
            <span>{filtrirajVozilo ? <>Prikazujemo dijelove za <b>{ime}</b></> : <>Prikazujemo dijelove za sva vozila</>}</span>
            <button className="link-dugme" onClick={() => postavi('vozilo', filtrirajVozilo ? 'sva' : '')}>{filtrirajVozilo ? 'Prikaži sve' : `Samo za ${ime}`}</button>
          </div>
        )}
      </div>

      <div className="kat-raspored">
        <aside className={'filteri' + (filteri ? ' otvoreni' : '')} aria-label="Filteri">
          <div className="filteri-glava">
            <h2>Filteri</h2>
            <button className="ikona-dugme" onClick={() => setFilteri(false)} aria-label="Zatvori filtere"><Ikona ime="x" /></button>
          </div>
          <fieldset className="filter-vozilo">
            <legend>Vozilo</legend>
            <BiracVozila id="kf" kompaktno ostani />
            {voz && <button className="link-dugme" onClick={() => setVoz(null)}>Ukloni vozilo</button>}
          </fieldset>
          {!g && k && (
            <fieldset>
              <legend>Odjel</legend>
              {k.kategorije.map((x) => <Link key={x.s} className="izbor-link" to={'/kategorija/' + x.s + (q ? '?q=' + encodeURIComponent(q) : '')}>{x.n}<Ikona ime="desno" vel={16} /></Link>)}
            </fieldset>
          )}
          {podkategorije.length > 1 && (
            <fieldset>
              <legend>Vrsta dijela</legend>
              {podkategorije.filter((p) => podBroj[p.id]).map((p) => (
                <label key={p.id} className="izbor"><input type="checkbox" checked={pod.includes(p.id)} onChange={() => prebaci('pod', pod, p.id)} /><span>{p.n}</span><small>{podBroj[p.id]}</small></label>
              ))}
            </fieldset>
          )}
          {proizvodjaci.length > 1 && (
            <fieldset>
              <legend>Proizvođač dijela</legend>
              {proizvodjaci.slice(0, 12).map(([b, n]) => (
                <label key={b} className="izbor"><input type="checkbox" checked={prz.includes(b)} onChange={() => prebaci('proizvodjac', prz, b)} /><span>{b}</span><small>{n}</small></label>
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
          {aktivno > 0 && <button className="dugme dugme-obrub puno" onClick={() => setSp(q ? { q } : {}, { replace: true })}>Poništi filtere</button>}
          <button className="dugme puno filteri-prikazi" onClick={() => setFilteri(false)}>Prikaži {broj(rez.length, 'dio', 'dijela', 'dijelova')}</button>
        </aside>

        <div className="kat-sadrzaj">
          <div className="alatna">
            <button className="dugme dugme-obrub filteri-dugme" onClick={() => setFilteri(true)}><Ikona ime="filter" vel={18} /> Filteri{aktivno ? ` (${aktivno})` : ''}</button>
            <label className="sortiraj"><span>Poredaj</span>
              <select value={sort} onChange={(e) => postavi('sort', e.target.value === 'preporuceno' ? '' : e.target.value)}>
                {SORT.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
          </div>

          {!k ? (
            <div className="mreza-artikala">{Array.from({ length: 8 }, (_, i) => <KarticaPrazna key={i} />)}</div>
          ) : rez.length === 0 ? (
            <div className="prazno">
              <h2>{filtrirajVozilo ? `Za ${ime} ovdje trenutno nemamo dio` : 'Nema dijelova za ove filtere'}</h2>
              <p>Većinu dijelova naručimo od dobavljača za dan ili dva. Pošaljite upit sa brojem šasije pa provjerimo.</p>
              <button className="dugme dugme-crveno" onClick={() => otvoriUpit({ dio: q || g?.n || '' })}><Ikona ime="poruka" vel={18} /> Pošaljite upit</button>
            </div>
          ) : (
            <div className="mreza-artikala">{prikaz.map((a) => <Kartica key={a.id} a={a} />)}</div>
          )}

          {rez.length > prikaz.length && (
            <div className="jos">
              <p>Prikazano {prikaz.length} od {rez.length}</p>
              <div className="jos-traka"><span style={{ width: (prikaz.length / rez.length) * 100 + '%' }} /></div>
              <button className="dugme dugme-obrub" onClick={() => postavi('str', String(str + 1))}>Prikaži još {Math.min(PO_STRANICI, rez.length - prikaz.length)}</button>
            </div>
          )}
          {k && rez.length > 0 && (
            <aside className="nema-dijela">
              <Ikona ime="sasija" vel={26} />
              <div><b>Ne vidite svoj dio?</b><span>Na PIK-u je samo dio ponude. Javite nam vozilo ili broj šasije, pa provjerimo.</span></div>
              <button className="dugme dugme-obrub" onClick={() => otvoriUpit({ dio: q || '' })}>Pošaljite upit</button>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}
