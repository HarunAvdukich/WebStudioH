import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useKatalog, trazi, SORT, artikala, tisuce } from '../podaci.js'
import Kartica from '../dijelovi/Kartica.jsx'
import { Filter, Zatvori, Kvacica } from '../ikone.jsx'

const KORAK = 24
const TAGOVI = [['wifi', 'Wi-Fi'], ['vani', 'Vanjske'], ['unutra', 'Unutrašnje'], ['ptz', 'Rotirajuće (PTZ)'], ['poe', 'PoE'], ['kupola', 'Kupola'], ['bullet', 'Bullet']]

export default function Katalog() {
  const k = useKatalog()
  const [par, setPar] = useSearchParams()
  const [prikazano, setPrikazano] = useState(KORAK)
  const [filterOtvoren, setFilterOtvoren] = useState(false)
  const dijalog = useRef(null)
  const kraj = useRef(null)

  const q = par.get('q') || '', odjel = par.get('odjel') || '', vrsta = par.get('vrsta') || '', br = par.get('br') || ''
  const cijena = par.get('cijena') === 'da', sort = par.get('sort') || 'novo'
  const tagovi = par.getAll('tg')
  const postavi = (izmjene) => {
    const n = new URLSearchParams(par)
    for (const [kljuc, v] of Object.entries(izmjene)) {
      n.delete(kljuc)
      for (const x of [].concat(v ?? [])) if (x !== '' && x !== false) n.append(kljuc, x === true ? 'da' : x)
    }
    setPar(n, { replace: true })
  }

  const sve = useMemo(() => {
    if (!k) return []
    let l = k.artikli
    if (odjel) l = l.filter((a) => k.vrste[a.vr].o === odjel)
    if (vrsta) l = l.filter((a) => a.vr === vrsta)
    return l
  }, [k, odjel, vrsta])
  const lista = useMemo(() => {
    if (!k) return []
    let l = trazi(sve, q)
    if (br) l = l.filter((a) => a.br && a.br.toLowerCase().replace(/[^a-z0-9]+/g, '-') === br)
    if (cijena) l = l.filter((a) => a.c)
    for (const t of tagovi) l = l.filter((a) => a.tg?.includes(t))
    const f = SORT[sort]?.[1]
    return f ? [...l].sort(f) : l
  }, [k, sve, q, br, cijena, sort, tagovi.join()])

  useEffect(() => { setPrikazano(KORAK) }, [q, odjel, vrsta, br, cijena, sort, tagovi.join()])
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
  const ime = vrsta ? k.vrste[vrsta]?.n : odjel ? k.odjeli.find((o) => o.s === odjel)?.n : q ? `Pretraga: ${q}` : 'Svi artikli'
  const brendovi = (() => {
    const m = {}
    for (const a of sve) if (a.br) m[a.br] = (m[a.br] || 0) + 1
    return Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, 14)
  })()
  const aktivnih = (br ? 1 : 0) + (cijena ? 1 : 0) + tagovi.length
  const slugBr = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  const filteri = (
    <div className="filteri-u">
      <fieldset>
        <legend>Vrsta artikla</legend>
        <ul className="vrste">
          <li><button className={!vrsta ? 'na' : ''} onClick={() => postavi({ vrsta: '' })}>Sve{odjel ? ` u odjelu` : ''}</button></li>
          {vrsteOdjela.map(([s, v]) => <li key={s}><button className={vrsta === s ? 'na' : ''} onClick={() => postavi({ vrsta: s, odjel: odjel || v.o })}>{v.n}<small>{v.broj}</small></button></li>)}
        </ul>
      </fieldset>
      {brendovi.length > 0 && (
        <fieldset>
          <legend>Brend</legend>
          <ul className="vrste">
            {brendovi.map(([n, b]) => <li key={n}><button className={br === slugBr(n) ? 'na' : ''} onClick={() => postavi({ br: br === slugBr(n) ? '' : slugBr(n) })}>{n}<small>{b}</small></button></li>)}
          </ul>
        </fieldset>
      )}
      <fieldset>
        <legend>Cijena</legend>
        <label className="prekidac"><input type="checkbox" checked={cijena} onChange={(e) => postavi({ cijena: e.target.checked })} /><span>Samo sa cijenom</span></label>
      </fieldset>
      {(vrsta === 'kamere' || vrsta === 'snimaci') && (
        <fieldset>
          <legend>Svojstva</legend>
          <ul className="vrste">
            {TAGOVI.map(([t, n]) => <li key={t}><button className={tagovi.includes(t) ? 'na' : ''} aria-pressed={tagovi.includes(t)} onClick={() => postavi({ tg: tagovi.includes(t) ? tagovi.filter((x) => x !== t) : [...tagovi, t] })}>{n}</button></li>)}
          </ul>
        </fieldset>
      )}
    </div>
  )

  return (
    <div className="sirina katalog">
      <nav className="mrvice" aria-label="Putanja"><Link to="/">Početna</Link>{odjel && <> <span>/</span> <Link to={`/katalog?odjel=${odjel}`}>{k.odjeli.find((o) => o.s === odjel)?.n}</Link></>}{vrsta && <> <span>/</span> <span>{k.vrste[vrsta]?.n}</span></>}</nav>
      <header className="kat-glava">
        <h1>{ime}</h1>
        <p><span key={lista.length}>{artikala(lista.length)}</span>{q && !ime.startsWith('Pretraga') ? ` za „${q}“` : ''}</p>
      </header>
      <div className="kat-alati">
        <button className="dugme sekund filter-dugme" onClick={() => setFilterOtvoren(true)}><Filter /> Filteri{aktivnih > 0 && <i>{aktivnih}</i>}</button>
        <label className="sort"><span>Redoslijed</span>
          <select value={sort} onChange={(e) => postavi({ sort: e.target.value === 'novo' ? '' : e.target.value })}>
            {Object.entries(SORT).map(([s, [n]]) => <option key={s} value={s}>{n}</option>)}
          </select>
        </label>
        {(aktivnih > 0 || q) && <button className="ocisti" onClick={() => setPar(new URLSearchParams(odjel ? { odjel, ...(vrsta ? { vrsta } : {}) } : vrsta ? { vrsta } : {}), { replace: true })}>Očisti</button>}
      </div>
      <div className="kat-tijelo">
        <aside className="filteri" aria-label="Filteri">{filteri}</aside>
        <div>
          {lista.length === 0 ? (
            <div className="nema-rez">
              <h2>Nema rezultata</h2>
              <p>Probajte kraći upit, ili nam pošaljite šta tražite, pa javljamo šta imamo.</p>
              <Link className="dugme tamno" to="/katalog">Svi artikli</Link>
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
