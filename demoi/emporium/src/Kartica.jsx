import { useEffect, useRef, useState } from 'react'
import { cijena, broj, kratko, slika, upl, ucitajNekretninu, OSNOVA } from './podaci'
import { AGENTICE } from './firma'
import { linkNekretnine } from './put'
import { Str, Znak } from './Brojke'
import { mirno, spremi } from './pokret'
import { useSacuvane, sacuvaj } from './sacuvane'

// Srce: sačuva oglas za kasnije. Na kartici je samo znak, na stranici nekretnine piše i riječ.
export function Srce({ x, rijec }) {
  const da = useSacuvane().includes(x.id)
  return <button className={rijec ? 'srce rijec' : 'srce'} type="button" aria-pressed={da} aria-label={rijec ? undefined : `Sačuvajte: ${kratko(x)}`} onClick={() => sacuvaj(x.id)}><Znak z="srce" />{rijec && (da ? 'Sačuvano' : 'Sačuvajte')}</button>
}

// Fotografije oglasa se listaju na samoj kartici: mišem strelicama, a na dodir prstom (prst). Prva je uz sajt, a ostale
// stignu tek kad kupac priđe kartici, i to jedna po jedna. Klik na fotografiju otvara nekretninu.
function Film({ x, zurno, velika, prst, href }) {
  const [l, setL] = useState([])
  const [i, setI] = useState(0)
  const [vidjeno, setVidjeno] = useState(0)
  const film = useRef(null), cilj = useRef(0), sat = useRef(0)
  const ucitaj = () => ucitajNekretninu(x.id).then((d) => { const s = d.slike.slice(1).map((q) => q[0]); setL(s); return s }, () => [])
  const n = l.length ? l.length + 1 : x.f || 1
  const pomak = () => { const e = film.current, q = Math.round(e.scrollLeft / e.clientWidth); setI(q); setVidjeno((v) => Math.max(v, q)) }
  const listaj = async (p) => {
    const uk = (l.length || (await ucitaj()).length) + 1, e = film.current
    if (uk < 2 || !e) return
    const od = Date.now() < sat.current ? cilj.current : Math.round(e.scrollLeft / e.clientWidth), z = (od + p + uk) % uk
    cilj.current = z; sat.current = Date.now() + 500
    setVidjeno((v) => Math.max(v, z))
    requestAnimationFrame(() => e.scrollTo({ left: z * e.clientWidth, behavior: mirno() || Math.abs(z - od) > 1 ? 'instant' : 'smooth' }))
  }
  // Na dodir nema prelaska mišem, pa se spisak fotografija traži kad je kartica na ekranu.
  useEffect(() => {
    if (!prst || !(x.f > 1) || !matchMedia('(pointer:coarse)').matches) return
    let h
    const io = new IntersectionObserver(([z]) => { clearTimeout(h); if (z.isIntersecting) h = setTimeout(() => { io.disconnect(); ucitaj() }, 250) }, { threshold: 0.6 })
    io.observe(film.current)
    return () => { clearTimeout(h); io.disconnect() }
  }, [x.id, prst])
  const mis = (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(sat.h); sat.h = setTimeout(() => { spremi(x.id); if (!l.length && x.f > 1) ucitaj() }, 120) }
  const g = { objectPosition: x.y ? `50% ${x.y}%` : undefined }
  return (
    <div className="slika" onPointerEnter={mis} onPointerLeave={() => clearTimeout(sat.h)}>
      <a className={prst ? 'film prst' : 'film'} ref={film} href={href} tabIndex={-1} aria-hidden="true" draggable="false" onScroll={pomak}>
        <img src={slika(x)} {...(velika && x.i ? { srcSet: `${slika(x)} 640w, ${upl(x.i)} 1200w`, sizes: '(max-width:760px) 84vw, 46vw' } : {})} style={g} alt="" width="640" height="427" loading={zurno ? undefined : 'lazy'} draggable="false" />
        {l.map((s, j) => <span key={s}>{j <= vidjeno && <img src={upl(s)} alt="" draggable="false" />}</span>)}
      </a>
      <span className="ozn">{x.ek && <em className="eks-z">Ekskluzivno</em>}{x.t && <em className="top">Top ponuda</em>}{x.z && <em className="sni">Sniženo</em>}</span>
      <Srce x={x} />
      {n > 1 && <>
        <span className="brs"><Znak z="foto" /><span className="skriven">Fotografija: </span>{i ? `${i + 1} od ${n}` : n}</span>
        <button className="lis l" type="button" tabIndex={-1} aria-label="Prethodna fotografija" onClick={() => listaj(-1)}><Str d="l" /></button>
        <button className="lis d" type="button" tabIndex={-1} aria-label="Sljedeća fotografija" onClick={() => listaj(1)}><Str d="d" /></button>
      </>}
    </div>
  )
}

const Mjere = ({ x }) => (
  <span className="mje">
    {x.m ? <span><Znak z="kv" />{broj(x.m)}{'\u00a0m²'}</span> : null}
    {x.s ? <span><Znak z="krevet" /><span className="skriven">Spavaće sobe: </span>{x.s}</span> : null}
    {x.k ? <span><Znak z="kada" /><span className="skriven">Kupatila: </span>{x.k}</span> : null}
  </span>
)

// velika: istaknuti oglas; mala: bez agentice (početna); prst: fotografije se listaju prstom (ponuda, gdje kartice ne klize same).
// x.y je visina kadra za fotografije kojima rez po sredini kvari (KADAR u pripremi.py).
export function Kartica({ x, zurno = false, velika = false, mala = false, prst = false }) {
  const ag = mala ? null : AGENTICE.find((a) => a.k === x.g), href = linkNekretnine(x)
  return (
    <article className={`kartica${velika ? ' velika' : ''}`} data-id={x.id} data-foto="">
      <Film x={x} zurno={zurno} velika={velika} prst={prst} href={href} />
      <a className="tij" href={href}>
        <b className="cij">{cijena(x)}</b>
        <span className="ime">{kratko(x)}</span>
        <Mjere x={x} />
        {!mala && <span className="age">{ag && <><img src={`${OSNOVA}/tim/${ag.slika}-mala.webp`} alt="" width="80" height="80" loading="lazy" />{ag.ime}</>}{x.e && <i>ID {x.e}</i>}</span>}
      </a>
    </article>
  )
}

// Uska kartica u redu: jedna fotografija i ono najvažnije (budžet).
export const Uska = ({ x, naslov }) => (
  <a className="uska" href={linkNekretnine(x)} data-foto="">
    <span className="film"><img src={slika(x)} style={x.y ? { objectPosition: `50% ${x.y}%` } : undefined} alt="" width="640" height="427" loading="lazy" /></span>
    <span className="usk"><b>{naslov || cijena(x)}</b><span className="ime">{kratko(x)}</span><Mjere x={x} /></span>
  </a>
)
