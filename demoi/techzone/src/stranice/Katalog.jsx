import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Veza from '../dijelovi/Veza.jsx'
import Kartica, { KarticaOkvir } from '../dijelovi/Kartica.jsx'
import { useStanje } from '../stanje.jsx'
import { useKatalog, trazi, artikala, km, normal } from '../podaci.js'
import { Filter, Zatvori, Dolje, Trazi, Srce, Strelica } from '../ikone.jsx'

const KORAK = 24
const SORT = [
  ['', 'Preporučeno'],
  ['pregledi', 'Najviše pregledano'],
  ['jeftino', 'Cijena: niža prema višoj'],
  ['skupo', 'Cijena: viša prema nižoj'],
  ['novo', 'Najnovije'],
]

export default function Katalog() {
  const k = useKatalog()
  const { fav } = useStanje()
  const [sp, setSp] = useSearchParams()
  const [filteri, setFilteri] = useState(false)
  const [pBrend, setPBrend] = useState('')
  const [prikazi, setPrikazi] = useState(KORAK)
  const kraj = useRef(null)

  const q = sp.get('q') || ''
  const odjel = sp.get('odjel') || ''
  const vrsta = sp.get('vrsta') || ''
  const brendovi = (sp.get('brend') || '').split(',').filter(Boolean)
  const od = sp.get('od') || ''
  const dok = sp.get('do') || ''
  const sort = sp.get('sort') || ''
  const omiljeno = sp.get('omiljeno') === '1'

  const postavi = (izmjene) => {
    const n = new URLSearchParams(sp)
    for (const [kljuc, v] of Object.entries(izmjene)) { if (v === '' || v == null || (Array.isArray(v) && !v.length)) n.delete(kljuc); else n.set(kljuc, Array.isArray(v) ? v.join(',') : v) }
    setSp(n, { replace: true })
  }

  // Skup prema svim filterima osim jednog (za brojeve uz filtere)
  const filtriraj = (preskoci) => {
    if (!k) return []
    let l = k.artikli
    if (q && preskoci !== 'q') l = trazi(l, q)
    if (odjel && preskoci !== 'odjel') l = l.filter((a) => a.o === odjel)
    if (vrsta && preskoci !== 'vrsta') l = l.filter((a) => String(a.v) === vrsta)
    if (brendovi.length && preskoci !== 'brend') l = l.filter((a) => brendovi.includes(a.b))
    if (omiljeno) l = l.filter((a) => fav.includes(a.id))
    if (od) l = l.filter((a) => a.c >= +od)
    if (dok) l = l.filter((a) => a.c <= +dok)
    return l
  }
  const rezultat = useMemo(() => {
    let l = filtriraj()
    if (sort === 'jeftino') l = [...l].sort((x, y) => x.c - y.c)
    else if (sort === 'skupo') l = [...l].sort((x, y) => y.c - x.c)
    else if (sort === 'pregledi') l = [...l].sort((x, y) => y.p - x.p)
    else if (sort === 'novo') l = [...l].sort((x, y) => y.d - x.d)
    else if (!q) l = [...l].sort((x, y) => ((x.id * 2654435761) % 997) - ((y.id * 2654435761) % 997)) // preporučeno: izmiješano po odjelima, uvijek istim redom
    return l
  }, [k, q, odjel, vrsta, brendovi.join(), od, dok, sort, omiljeno, fav.length])

  const vrsteFacet = useMemo(() => {
    if (!k) return []
    const br = {}
    for (const a of filtriraj('vrsta')) if (!odjel || a.o === odjel) br[a.v] = (br[a.v] || 0) + 1
    return Object.entries(br).map(([id, n]) => ({ id, n, ime: k.vrste[id]?.n, o: k.vrste[id]?.o })).sort((x, y) => y.n - x.n)
  }, [k, q, odjel, brendovi.join(), od, dok, omiljeno, fav.length])
  const brendFacet = useMemo(() => {
    if (!k) return []
    const br = {}
    for (const a of filtriraj('brend')) br[a.b] = (br[a.b] || 0) + 1
    for (const b of brendovi) br[b] ||= 0
    return Object.entries(br).map(([n, c]) => ({ n, c })).sort((x, y) => Number(brendovi.includes(y.n)) - Number(brendovi.includes(x.n)) || y.c - x.c)
  }, [k, q, odjel, vrsta, od, dok, omiljeno, fav.length, brendovi.join()])

  // Nova stranica kad se filter promijeni
  const potpis = [q, odjel, vrsta, brendovi.join(), od, dok, sort, omiljeno].join('|')
  useEffect(() => { setPrikazi(KORAK) }, [potpis])
  useEffect(() => {
    const el = kraj.current
    if (!el) return
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setPrikazi((p) => p + KORAK) }, { rootMargin: '600px' })
    o.observe(el)
    return () => o.disconnect()
  }, [k, rezultat.length])
  useEffect(() => {
    document.documentElement.classList.toggle('bez-skrola', filteri && matchMedia('(max-width: 900px)').matches)
    return () => document.documentElement.classList.remove('bez-skrola')
  }, [filteri])
  useEffect(() => {
    const na = (e) => e.key === 'Escape' && setFilteri(false)
    document.addEventListener('keydown', na)
    return () => document.removeEventListener('keydown', na)
  }, [])

  const odjelIme = k?.odjel[odjel]?.n
  const vrstaIme = k?.vrste[vrsta]?.n
  const naslov = omiljeno ? 'Omiljeni artikli' : q ? `Rezultati za „${q}“` : vrstaIme || odjelIme || 'Svi artikli'
  const aktivnih = [q, odjel, vrsta, od || dok, ...brendovi].filter(Boolean).length
  const vidljivi = rezultat.slice(0, prikazi)
  const brendoviPrikaz = brendFacet.filter((b) => !pBrend || normal(b.n).includes(normal(pBrend))).slice(0, pBrend ? 40 : 14)

  return (
    <div className="katalog">
      <header className="katalog__glava">
        <nav className="mrvice" aria-label="Putanja">
          <Veza to="/">Početna</Veza><span>/</span><Veza to="/prodavnica">Artikli</Veza>
          {odjelIme && <><span>/</span><Veza to={`/prodavnica?odjel=${odjel}`}>{odjelIme}</Veza></>}
          {vrstaIme && <><span>/</span><b>{vrstaIme}</b></>}
        </nav>
        <h1>{naslov}</h1>
        {odjel && !q && !vrsta && <p className="katalog__opis">{k?.odjel[odjel]?.o}</p>}
      </header>

      <div className="katalog__trup">
        <aside className={`filteri${filteri ? ' filteri--otvoreni' : ''}`} aria-label="Filteri">
          <div className="filteri__zavjesa" onClick={() => setFilteri(false)} />
          <div className="filteri__ploca">
            <header className="filteri__glava">
              <h2><Filter /> Filteri {aktivnih > 0 && <span className="znacka znacka--mala znacka--staticka">{aktivnih}</span>}</h2>
              <button type="button" className="ikona-dugme filteri__zatvori" onClick={() => setFilteri(false)} aria-label="Zatvori filtere"><Zatvori /></button>
            </header>

            <section className="filter">
              <h3 className="mali-naslov">Odjel</h3>
              <ul className="filter__lista">
                <li><button type="button" className={!odjel ? 'je' : ''} onClick={() => postavi({ odjel: '', vrsta: '' })}>Svi odjeli <small>{k?.artikli.length}</small></button></li>
                {k?.odjeli.map((o) => (
                  <li key={o.s}><button type="button" className={odjel === o.s ? 'je' : ''} onClick={() => postavi({ odjel: o.s, vrsta: '' })}>{o.n} <small>{o.br}</small></button></li>
                ))}
              </ul>
            </section>

            {vrsteFacet.length > 1 && (
              <section className="filter">
                <h3 className="mali-naslov">Vrsta</h3>
                <ul className="filter__lista">
                  {vrsteFacet.map((v) => <li key={v.id}><button type="button" className={vrsta === v.id ? 'je' : ''} onClick={() => postavi({ vrsta: vrsta === v.id ? '' : v.id, odjel: odjel || v.o })}>{v.ime} <small>{v.n}</small></button></li>)}
                </ul>
              </section>
            )}

            <section className="filter">
              <h3 className="mali-naslov">Cijena (KM)</h3>
              <div className="cijena">
                <label><span className="vidljivo-citacu">Od</span><input type="number" inputMode="numeric" min="0" placeholder="Od" defaultValue={od} key={'od' + od} onBlur={(e) => postavi({ od: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} /></label>
                <i />
                <label><span className="vidljivo-citacu">Do</span><input type="number" inputMode="numeric" min="0" placeholder={k ? String(k.max) : 'Do'} defaultValue={dok} key={'do' + dok} onBlur={(e) => postavi({ do: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} /></label>
              </div>
              <div className="cipovi">
                {[[0, 100], [100, 300], [300, 800], [800, 0]].map(([a, b]) => (
                  <button key={a} type="button" className={`cip${od == a && (dok || '') == (b || '') && (a || b) ? ' cip--je' : ''}`} onClick={() => postavi({ od: a || '', do: b || '' })}>{b ? (a ? `${a}–${b}` : `do ${b}`) : `${a}+`}</button>
                ))}
              </div>
            </section>

            <section className="filter">
              <h3 className="mali-naslov">Brend</h3>
              <label className="filter__trazi"><Trazi /><input value={pBrend} onChange={(e) => setPBrend(e.target.value)} placeholder="Nađi brend" /></label>
              <ul className="filter__lista filter__lista--kvake">
                {brendoviPrikaz.map((b) => (
                  <li key={b.n}>
                    <label className={brendovi.includes(b.n) ? 'je' : ''}>
                      <input type="checkbox" checked={brendovi.includes(b.n)} onChange={() => postavi({ brend: brendovi.includes(b.n) ? brendovi.filter((x) => x !== b.n) : [...brendovi, b.n] })} />
                      <i aria-hidden="true" /><span>{b.n}</span><small>{b.c}</small>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
            <button type="button" className="dugme dugme--velika filteri__gotovo" onClick={() => setFilteri(false)}>Prikaži {artikala(rezultat.length)}</button>
          </div>
        </aside>

        <div className="katalog__glavno">
          <div className="alatna">
            <button type="button" className="dugme dugme--okvir filteri__otvori" onClick={() => setFilteri(true)}><Filter /> Filteri {aktivnih > 0 && <span className="znacka znacka--mala znacka--staticka">{aktivnih}</span>}</button>
            <p className="alatna__broj" aria-live="polite">{k ? artikala(rezultat.length) : '…'}</p>
            <label className="sort">
              <span>Sortiraj</span>
              <select value={sort} onChange={(e) => postavi({ sort: e.target.value })}>{SORT.map(([v, i]) => <option key={v} value={v}>{i}</option>)}</select>
              <Dolje />
            </label>
          </div>

          {aktivnih > 0 && (
            <div className="aktivni" aria-label="Aktivni filteri">
              {q && <button type="button" className="cip cip--ukloni" onClick={() => postavi({ q: '' })}>„{q}“ <Zatvori /></button>}
              {odjel && <button type="button" className="cip cip--ukloni" onClick={() => postavi({ odjel: '', vrsta: '' })}>{odjelIme} <Zatvori /></button>}
              {vrsta && <button type="button" className="cip cip--ukloni" onClick={() => postavi({ vrsta: '' })}>{vrstaIme} <Zatvori /></button>}
              {brendovi.map((b) => <button key={b} type="button" className="cip cip--ukloni" onClick={() => postavi({ brend: brendovi.filter((x) => x !== b) })}>{b} <Zatvori /></button>)}
              {(od || dok) && <button type="button" className="cip cip--ukloni" onClick={() => postavi({ od: '', do: '' })}>{od || 0}–{dok || '∞'} KM <Zatvori /></button>}
              <button type="button" className="aktivni__ocisti" onClick={() => setSp({}, { replace: true })}>Očisti sve</button>
            </div>
          )}

          {!k ? (
            <div className="mreza-artikala">{Array.from({ length: 8 }, (_, n) => <KarticaOkvir key={n} />)}</div>
          ) : rezultat.length === 0 ? (
            <div className="nista">
              <Srce />
              <h2>{omiljeno ? 'Još nema omiljenih artikala' : 'Nema artikala za ovaj izbor'}</h2>
              <p>{omiljeno ? 'Kliknite srce na artiklu da ga sačuvate ovdje.' : 'Probajte ukloniti neki filter ili pretražiti drugačije.'}</p>
              <button type="button" className="dugme dugme--tamno" onClick={() => setSp({}, { replace: true })}>Pogledaj sve artikle <Strelica /></button>
            </div>
          ) : (
            <div className="mreza-artikala" key={potpis}>
              {vidljivi.map((a, n) => <Kartica key={a.id} a={a} k={k} i={n} />)}
            </div>
          )}
          {k && vidljivi.length < rezultat.length && (
            <div className="vise" ref={kraj}>
              <p>Prikazano {vidljivi.length} od {rezultat.length}</p>
              <button type="button" className="dugme dugme--okvir" onClick={() => setPrikazi((p) => p + KORAK)}>Prikaži još</button>
            </div>
          )}
          {k && vidljivi.length >= rezultat.length && rezultat.length > KORAK && <p className="vise vise--kraj">To su svi artikli ({rezultat.length}).</p>}
        </div>
      </div>
    </div>
  )
}
