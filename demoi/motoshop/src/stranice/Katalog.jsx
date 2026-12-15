import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useKatalog, trazi, odgovara, SORT, artikala, tisuce, slugBr } from '../podaci.js'
import { useGaraza } from '../garaza.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
import Tablica from '../dijelovi/Tablica.jsx'
import { Filter, Zatvori, Kvacica } from '../ikone.jsx'

const KORAK = 24

export default function Katalog() {
  const k = useKatalog()
  const g = useGaraza()
  const [par, setPar] = useSearchParams()
  const [prikazano, setPrikazano] = useState(KORAK)
  const [filterOtvoren, setFilterOtvoren] = useState(false)
  const dijalog = useRef(null)
  const kraj = useRef(null)

  const q = par.get('q') || '', odjel = par.get('odjel') || '', vrsta = par.get('vrsta') || '', br = par.get('br') || ''
  const akcija = par.get('akcija') === 'da', univ = par.get('univ') === 'da', svi = par.get('sve') === 'da', sort = par.get('sort') || 'novo'
  const postavi = (izmjene) => {
    const n = new URLSearchParams(par)
    for (const [kljuc, v] of Object.entries(izmjene)) {
      n.delete(kljuc)
      for (const x of [].concat(v ?? [])) if (x !== '' && x !== false) n.append(kljuc, x === true ? 'da' : x)
    }
    setPar(n, { replace: true })
  }

  // Redoslijed filtera: sistem i vrsta, pa pretraga, pa vozilo.
  const sve = useMemo(() => {
    if (!k) return []
    let l = k.artikli
    if (odjel) l = l.filter((a) => k.vrste[a.vr].o === odjel)
    if (vrsta) l = l.filter((a) => a.vr === vrsta)
    return l
  }, [k, odjel, vrsta])
  const poVozilu = useMemo(() => {
    const m = { da: [], marka: [], opste: [], ne: [] }
    for (const a of trazi(sve, q)) m[odgovara(a, g) || 'da'].push(a)
    return m
  }, [sve, q, g.vm, g.mo])
  const lista = useMemo(() => {
    if (!k) return []
    let l = g.vm ? [...poVozilu.da, ...poVozilu.marka, ...(univ || svi ? poVozilu.opste : []), ...(svi ? poVozilu.ne : [])] : [...poVozilu.da]
    if (br) l = l.filter((a) => a.br && slugBr(a.br) === br)
    if (akcija) l = l.filter((a) => a.o > a.c)
    const f = SORT[sort]?.[1]
    return f ? [...l].sort(f) : l
  }, [k, poVozilu, br, akcija, univ, svi, sort, g.vm])

  useEffect(() => { setPrikazano(KORAK) }, [q, odjel, vrsta, br, akcija, univ, svi, sort, g.vm, g.mo])
  useEffect(() => {
    const el = kraj.current
    if (!el || !('IntersectionObserver' in window)) return
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setPrikazano((x) => x + KORAK) }, { rootMargin: '600px' })
    o.observe(el)
    return () => o.disconnect()
  }, [lista.length, !!k])
  useEffect(() => {
    const d = dijalog.current
    if (!d) return
    if (filterOtvoren && !d.open) d.showModal()
    if (!filterOtvoren && d.open) d.close()
  }, [filterOtvoren])

  if (!k) return <div className="ucitava" role="status">Učitavam katalog…</div>

  const vrsteOdjela = Object.entries(k.vrste).filter(([, v]) => !odjel || v.o === odjel)
  const ime = vrsta ? k.vrste[vrsta]?.n : odjel ? k.odjeli.find((o) => o.s === odjel)?.n : q ? `Pretraga: ${q}` : 'Svi dijelovi'
  const brendovi = (() => {
    const m = {}
    for (const a of [...poVozilu.da, ...poVozilu.marka]) if (a.br) m[a.br] = (m[a.br] || 0) + 1
    return Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, 14)
  })()
  const aktivnih = (br ? 1 : 0) + (akcija ? 1 : 0)
  const sakriveno = g.vm ? poVozilu.ne.length : 0

  const filteri = (
    <div className="filteri-u">
      <fieldset>
        <legend>Vrsta dijela</legend>
        <ul className="vrste">
          <li><button className={!vrsta ? 'na' : ''} onClick={() => postavi({ vrsta: '' })}>Sve{odjel ? ' u sistemu' : ''}</button></li>
          {vrsteOdjela.map(([s, v]) => <li key={s}><button className={vrsta === s ? 'na' : ''} onClick={() => postavi({ vrsta: s, odjel: odjel || v.o })}>{v.n}<small>{v.broj}</small></button></li>)}
        </ul>
      </fieldset>
      {brendovi.length > 0 && (
        <fieldset>
          <legend>Proizvođač</legend>
          <ul className="vrste">
            {brendovi.map(([n, b]) => <li key={n}><button className={br === slugBr(n) ? 'na' : ''} onClick={() => postavi({ br: br === slugBr(n) ? '' : slugBr(n) })}>{n}<small>{b}</small></button></li>)}
          </ul>
        </fieldset>
      )}
      <fieldset>
        <legend>Cijena</legend>
        <label className="prekidac"><input type="checkbox" checked={akcija} onChange={(e) => postavi({ akcija: e.target.checked })} /><span>Samo na akciji</span></label>
      </fieldset>
    </div>
  )

  return (
    <div className="sirina katalog">
      <nav className="mrvice" aria-label="Putanja"><Link to="/">Početna</Link>{odjel && <> <span>/</span> <Link to={`/katalog?odjel=${odjel}`}>{k.odjeli.find((o) => o.s === odjel)?.n}</Link></>}{vrsta && <> <span>/</span> <span>{k.vrste[vrsta]?.n}</span></>}</nav>
      <header className="kat-glava">
        <h1>{ime}</h1>
        <p><span key={lista.length}>{artikala(lista.length)}</span>{q && !ime.startsWith('Pretraga') ? ` za „${q}“` : ''}</p>
      </header>

      <div className="moje-vozilo" role="group" aria-label="Izabrano vozilo">
        {g.vm ? (
          <>
            <span className="mv-tekst">Dijelovi za</span>
            <Tablica tekst={g.ime.toUpperCase()} />
            <button className="mv-link" onClick={() => g.setOtvoren(true)}>Promijeni</button>
            <button className="mv-link" onClick={g.ocisti}>Ukloni <Zatvori width="14" height="14" /></button>
            {!g.mo && g.marka?.m.length > 0 && <span className="mv-savjet">Izaberite i model da suzite izbor.</span>}
          </>
        ) : (
          <>
            <span className="mv-tekst">Ne znate da li dio odgovara?</span>
            <button className="dugme zuto mali-d" onClick={() => g.setOtvoren(true)}>Izaberite svoj skuter</button>
          </>
        )}
      </div>

      <div className="kat-alati">
        <button className="dugme sekund filter-dugme" onClick={() => setFilterOtvoren(true)}><Filter /> Filteri{aktivnih > 0 && <i>{aktivnih}</i>}</button>
        <label className="sort"><span>Redoslijed</span>
          <select value={sort} onChange={(e) => postavi({ sort: e.target.value === 'novo' ? '' : e.target.value })}>
            {Object.entries(SORT).map(([s, [n]]) => <option key={s} value={s}>{n}</option>)}
          </select>
        </label>
        {(aktivnih > 0 || q || svi || univ) && <button className="ocisti" onClick={() => setPar(new URLSearchParams({ ...(odjel ? { odjel } : {}), ...(vrsta ? { vrsta } : {}) }), { replace: true })}>Očisti</button>}
      </div>
      <div className="kat-tijelo">
        <aside className="filteri" aria-label="Filteri">{filteri}</aside>
        <div>
          {g.vm && (poVozilu.opste.length > 0 || sakriveno > 0) && (
            <p className="skriveno">
              {sakriveno > 0 && (svi
                ? <button onClick={() => postavi({ sve: '' })}>Sakrij dijelove za druga vozila ({sakriveno})</button>
                : <><span>Skriveno {artikala(sakriveno)} za druga vozila. </span><button onClick={() => postavi({ sve: true })}>Prikaži ih</button>{' '}</>)}
              {!svi && poVozilu.opste.length > 0 && (univ
                ? <button onClick={() => postavi({ univ: '' })}>Sakrij dijelove bez navedenog vozila ({poVozilu.opste.length})</button>
                : <button onClick={() => postavi({ univ: true })}>Prikaži i dijelove bez navedenog vozila ({poVozilu.opste.length})</button>)}
            </p>
          )}
          {lista.length === 0 ? (
            <div className="nema-rez">
              <h2>Nema rezultata</h2>
              <p>{g.vm ? `Za ${g.ime} nemamo ono što tražite na ovoj skici. Pošaljite nam upit, naručujemo po dogovoru.` : 'Probajte kraći upit ili pošaljite šta tražite.'}</p>
              {sakriveno > 0 && !svi && <button className="dugme sekund" onClick={() => postavi({ sve: true })}>Prikaži dijelove za druga vozila</button>}
              <Link className="dugme tamno" to="/katalog" onClick={g.ocisti}>Svi dijelovi</Link>
            </div>
          ) : (
            <>
              <div className="mreza">{lista.slice(0, prikazano).map((a, i) => <Kartica key={a.id} k={k} a={a} prioritet={i < 4} red={i} />)}</div>
              {prikazano < lista.length && (
                <div ref={kraj} className="jos"><button className="dugme sekund" onClick={() => setPrikazano((x) => x + KORAK)}>Prikaži još ({tisuce(lista.length - prikazano)})</button></div>
              )}
            </>
          )}
        </div>
      </div>

      <dialog ref={dijalog} className="list-filtera" onClose={() => setFilterOtvoren(false)} onClick={(e) => { if (e.target === dijalog.current) setFilterOtvoren(false) }} aria-label="Filteri">
        <div className="list-u">
          <header><h2>Filteri</h2><button onClick={() => setFilterOtvoren(false)} aria-label="Zatvori"><Zatvori /></button></header>
          <div className="list-tijelo">{filteri}</div>
          <footer><button className="dugme tamno" onClick={() => setFilterOtvoren(false)}><Kvacica /> Prikaži {artikala(lista.length)}</button></footer>
        </div>
      </dialog>
    </div>
  )
}
