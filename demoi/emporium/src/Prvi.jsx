import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { poc, OSNOVA, VRSTE, cijena, broj, slika, uPonudi, uUrl, POCETNI_FILTER, zaZid } from './podaci'
import { TEL, TEL_T } from './firma'
import { linkNekretnine, doma } from './put'
import { Str, Znak } from './Brojke'
import { Pretraga } from './Pretraga'
import { mirno, njihaj } from './ulaz'

export const BLOG = 'https://emporium-nekretnine.com/blog/'
const IMA_EKS = poc.ekskluzivno.length > 0
export const spisak = (a) => ['sve', ...Object.keys(VRSTE).filter((v) => v !== 'sve')].filter((v) => uPonudi(a, v))
  .map((v) => [`${OSNOVA}/nekretnine${uUrl({ ...POCETNI_FILTER, a, v })}`, v === 'sve' ? `Sve za ${a === 'prodaja' ? 'prodaju' : 'izdavanje'}` : v === 'poslovni' ? 'Poslovni prostori' : VRSTE[v][0], uPonudi(a, v)])
const PADOVI = [['Prodaja', spisak('prodaja')], ['Izdavanje', spisak('najam')]]
const LINKOVI = [IMA_EKS && [doma('#ekskluzivno'), 'Ekskluzivno'], [`${OSNOVA}/o-nama`, 'O nama', 'o-nama'], [BLOG, 'Blog'], ['#kontakt', 'Kontakt']].filter(Boolean)
export const van = (h) => (h.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})
const Veza = ([h, t, s], strana) => <a key={h} href={h} {...van(h)} aria-current={s && s === strana ? 'page' : undefined}>{t}</a>

// Meni kao na njihovom sajtu: Prodaja i Izdavanje otvaraju vrste sa brojem oglasa. Sve su <details>, pa rade i bez JavaScripta.
// Na početnoj zaglavlje leži na slici sobe, a kad se krene niz stranicu dobije tamnu podlogu. Na ostalim stranicama je tamno odmah.
export function Zaglavlje({ strana }) {
  const z = useRef(null)
  const [vrh, setVrh] = useState(true)
  const [meni, setMeni] = useState(false)
  const pocetna = strana === 'pocetna'
  useEffect(() => {
    const t = () => setVrh(scrollY < 60)
    t(); addEventListener('scroll', t, { passive: true })
    return () => removeEventListener('scroll', t)
  }, [])
  // Klik na stavku, klik sa strane i Escape zatvaraju otvoreno.
  useEffect(() => {
    const zatvori = (osim) => z.current.querySelectorAll('details[open]').forEach((d) => { if (d !== osim) d.open = false })
    const klik = (e) => zatvori(e.target.closest('a') ? null : e.target.closest('.zaglavlje details'))
    const esc = (e) => { if (e.key !== 'Escape') return; const d = z.current.querySelector('details[open]'); if (d) { d.open = false; d.firstElementChild.focus() } }
    document.addEventListener('click', klik); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', klik); document.removeEventListener('keydown', esc) }
  }, [])
  return (
    <header ref={z} className={`zaglavlje${pocetna ? ' na-slici' : ''}${pocetna && vrh && !meni ? '' : ' puno'}`}>
      <a className="logo" href={doma()} aria-label="Emporium Nekretnine, početna"><img src={`${OSNOVA}/logo-svijetao.svg`} alt="" width="400" height="207" /></a>
      <nav aria-label="Glavni meni">
        {PADOVI.map(([n, l]) => <details key={n} className="pad" name="meni"><summary>{n}<Str d="dolje" /></summary><div className="lista">{l.map(([h, t, b]) => <a key={h} href={h}>{t}<span>{b}</span></a>)}</div></details>)}
        {LINKOVI.map((l) => Veza(l, strana))}
      </nav>
      <a className="dugme lim" href={`tel:${TEL}`} aria-label={`Nazovite ${TEL_T}`}><Znak z="tel" /><span>{TEL_T}</span></a>
      <details className="meni" onToggle={(e) => setMeni(e.currentTarget.open)}>
        <summary>Meni<svg viewBox="0 0 24 24" aria-hidden="true"><path className="crte" d="M4 7h16M4 12h16M4 17h16" /><path className="iks" d="M6 6l12 12M18 6L6 18" /></svg></summary>
        <nav aria-label="Meni">
          {PADOVI.map(([n, [[h, , b]]]) => <a key={n} href={h}>{n}<span>{b}</span></a>)}
          {LINKOVI.slice(0, IMA_EKS ? 1 : 0).map((l) => Veza(l, strana))}
          <a href={doma('#prodajete')}>Prodajete?</a>
          {LINKOVI.slice(IMA_EKS ? 1 : 0).map((l) => Veza(l, strana))}
        </nav>
      </details>
    </header>
  )
}

const TRAJE = 4200, OKVIRI = [0, 1, 2, 3, 4], RED = [0, 3, 2, 1, 4]
const useRaspored = typeof window === 'undefined' ? useEffect : useLayoutEffect

// Pet okvira na zidu. Pokazuju ono što pretraga trenutno nalazi: promjena izbora zamijeni sve, a inače se svake 4 sekunde
// zamijeni jedan. Stoji na pauzi, dok je kartica ili zid van pogleda i dok kupac gleda okvir ili koristi pretragu (stoj).
function useZid(k, t, stoj) {
  const [zid, setZid] = useState(() => poc.zid.map((x) => ({ s: x, n: x })))
  const lista = useMemo(() => (k ? zaZid(k, t) : poc.zid), [k, t])
  const sljedeci = useRef(5), mjesto = useRef(0), prvi = useRef(true), elementi = useRef([]), prije = useRef(zid)
  useEffect(() => {
    if (prvi.current) { prvi.current = false; return }
    sljedeci.current = 5
    setZid((z) => OKVIRI.map((i) => ({ s: z[i].n || z[i].s, n: lista[i] || null })))
  }, [lista])
  useEffect(() => {
    if (!k || stoj || lista.length < 6 || mirno()) return
    let ziv = true
    const h = setTimeout(async () => {
      const na = new Set(zid.map((o) => o.n?.id))
      let x, q = 0
      do x = lista[sljedeci.current++ % lista.length]; while (na.has(x.id) && ++q < lista.length)
      const im = new Image()
      im.src = slika(x)
      try { await im.decode() } catch { return ziv && setZid((z) => [...z]) }
      const m = RED[mjesto.current++ % 5]
      if (ziv) setZid((z) => z.map((o, i) => (i === m ? { s: o.n, n: x } : o)))
    }, TRAJE)
    return () => { ziv = false; clearTimeout(h) }
  }, [zid, k, stoj, lista])
  useRaspored(() => {
    zid.forEach((o, i) => { if (o.n && prije.current[i].n?.id !== o.n.id) njihaj(elementi.current[i], i * 70) })
    prije.current = zid
  }, [zid])
  return [zid, elementi]
}

function useVidi(e) {
  const [vidi, setVidi] = useState(true)
  useEffect(() => {
    let na = true
    const t = () => setVidi(na && !document.hidden), io = new IntersectionObserver(([z]) => { na = z.isIntersecting; t() }, { threshold: 0.2 })
    io.observe(e.current); document.addEventListener('visibilitychange', t)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', t) }
  }, [e])
  return vidi
}

export function Prvi({ k, treba, t, na }) {
  const okvir = useRef(null)
  const [pauza, setPauza] = useState(false)
  const [mis, setMis] = useState(false)       // miš je na slikama
  const [fokus, setFokus] = useState(false)   // kupac koristi pretragu ili ide tastaturom
  const [svjetlo, setSvjetlo] = useState(true)
  const [mrak, setMrak] = useState(false)     // slika ugašene sobe je stigla (traži se tek na prvi klik na lampu)
  const vidi = useVidi(okvir)
  const [zid, elementi] = useZid(k, t, pauza || mis || fokus || !vidi)
  return (
    <section className="prvi" id="pocetak" aria-labelledby="prvi-n" ref={okvir} onFocus={() => setFokus(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFokus(false) }}>
      <div className="soba" aria-hidden="true">
        <picture><source media="(max-width:760.98px)" srcSet={`${OSNOVA}/soba/soba-m.webp`} /><img className="svijetla" src={`${OSNOVA}/soba/soba-1400.webp`} srcSet={`${OSNOVA}/soba/soba-1400.webp 1400w, ${OSNOVA}/soba/soba.webp 2000w`} sizes="100vw" alt="" loading="lazy" fetchpriority="high" /></picture>
        {(mrak || !svjetlo) && <picture><source media="(max-width:760.98px)" srcSet={`${OSNOVA}/soba/mrak-m.webp`} /><img className={`mrak${mrak && !svjetlo ? ' da' : ''}`} src={`${OSNOVA}/soba/mrak.webp`} alt="" onLoad={() => setMrak(true)} /></picture>}
      </div>
      <button className="lampe" type="button" aria-label={svjetlo ? 'Ugasite svjetlo' : 'Upalite svjetlo'} onClick={() => setSvjetlo(!svjetlo)} />
      <div className="zid" onPointerEnter={(e) => e.pointerType === 'mouse' && setMis(true)} onPointerLeave={() => setMis(false)}>
        {zid.map((o, i) => {
          const x = o.n || o.s
          return (
            <a key={i} ref={(e) => { elementi.current[i] = e }} className={`okv o${i}${o.n ? '' : ' nema'}`} href={linkNekretnine(x)} aria-label={`${x.n}, ${cijena(x)}`} tabIndex={o.n ? undefined : -1}>
              <span className="plt">
                {o.s && o.s.id !== x.id && <img src={slika(o.s)} alt="" width="640" height="427" />}
                <img key={x.id} data-nova="1" src={slika(x)} alt="" width="640" height="427" loading="lazy" />
              </span>
              <b>{x.c ? <>{broj(x.c)}<i> KM</i></> : 'Na upit'}</b>
            </a>
          )
        })}
      </div>
      <button className="pauza" type="button" aria-label={pauza ? 'Pustite slike' : 'Zaustavite slike'} onClick={() => setPauza(!pauza)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={pauza ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} /></svg></button>
      <div className="prvi-u">
        <h1 id="prvi-n">Kupujete ili prodajete nekretnine?</h1>
        <p>Pretražite nekretnine u Brčko distriktu i regiji i pronađite idealnu nekretninu za sebe.</p>
        <Pretraga k={k} treba={treba} t={t} na={na} />
      </div>
    </section>
  )
}
