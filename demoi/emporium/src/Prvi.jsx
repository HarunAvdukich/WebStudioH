import { useEffect, useMemo, useRef, useState } from 'react'
import { poc, OSNOVA, VRSTE, cijena, kratko, slika, upl, uPonudi, uUrl, POCETNI_FILTER, zaZid } from './podaci'
import { TEL, TEL_T } from './firma'
import { linkNekretnine, doma } from './put'
import { Str, Znak } from './Brojke'
import { Pretraga } from './Pretraga'
import { mirno } from './pokret'
import { useSacuvane } from './sacuvane'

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
  const pocetna = strana === 'pocetna', sac = useSacuvane().length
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
      <a className={sac ? 'sac ima' : 'sac'} href={`${OSNOVA}/sacuvane`} aria-label={`Sačuvane nekretnine${sac ? `: ${sac}` : ''}`} aria-current={strana === 'sacuvane' ? 'page' : undefined}><Znak z="srce" />{sac > 0 && <b key={sac}>{sac}</b>}</a>
      <a className="dugme lim" href={`tel:${TEL}`} aria-label={`Nazovite ${TEL_T}`}><Znak z="tel" /><span>{TEL_T}</span></a>
      <details className="meni" onToggle={(e) => setMeni(e.currentTarget.open)}>
        <summary>Meni<svg viewBox="0 0 24 24" aria-hidden="true"><path className="crte" d="M4 7h16M4 12h16M4 17h16" /><path className="iks" d="M6 6l12 12M18 6L6 18" /></svg></summary>
        <nav aria-label="Meni">
          {PADOVI.map(([n, [[h, , b]]]) => <a key={n} href={h}>{n}<span>{b}</span></a>)}
          {LINKOVI.slice(0, IMA_EKS ? 1 : 0).map((l) => Veza(l, strana))}
          <a href={doma('#prodajete')}>Prodajete?</a>
          <a href={`${OSNOVA}/sacuvane`}>Sačuvane{sac > 0 && <span>{sac}</span>}</a>
          {LINKOVI.slice(IMA_EKS ? 1 : 0).map((l) => Veza(l, strana))}
        </nav>
      </details>
    </header>
  )
}

const TRAJE = 6500
// Uz sajt je velika samo fotografija koju kupac vidi prvu; ostale su originali iz njihovog WordPressa.
const PRVA = poc.izdvojeno[0], RED = poc.izdvojeno.map((x) => x.id)
const foto = (x) => (x.id === PRVA.id ? `${OSNOVA}/velike/${x.id}.webp` : x.i ? upl(x.i) : slika(x))
const stigla = (src) => { const im = new Image(); im.src = src; return im.decode() }

// Jedna velika fotografija iz ponude. Pokazuje ono što pretraga trenutno nalazi, i sama pređe na sljedeću.
// Stoji na pauzi, dok je kartica ili prvi ekran van pogleda i dok kupac gleda sliku ili koristi pretragu (stoj).
function useSlika(k, t, stoj) {
  const lista = useMemo(() => (k ? zaZid(k, t, RED) : poc.izdvojeno), [k, t])
  const [s, setS] = useState({ x: PRVA, src: foto(PRVA), bila: null })
  const red = useRef(0), zadnji = useRef(0)
  const pokazi = async (x) => {
    const b = ++zadnji.current
    if (!x) return
    // Prvo manja slika sa sajta, da klik odmah nešto uradi i da se nikad ne vidi prazno; oštrija je zamijeni kad stigne.
    await stigla(slika(x)).catch(() => {})
    if (b !== zadnji.current) return
    setS((q) => (q.x.id === x.id ? q : { x, src: slika(x), bila: q.src }))
    await stigla(foto(x)).then(() => setS((q) => (q.x.id === x.id ? { ...q, src: foto(x) } : q)), () => {})
  }
  const korak = (p) => { red.current = (red.current + p + lista.length) % lista.length; pokazi(lista[red.current]) }
  const prvi = useRef(true)
  useEffect(() => { if (prvi.current) { prvi.current = false; return } if (lista[0]?.id === PRVA.id && s.x.id === PRVA.id) return; red.current = 0; pokazi(lista[0]) }, [lista])
  useEffect(() => {
    if (!k || stoj || lista.length < 2 || mirno()) return
    const h = setTimeout(() => korak(1), TRAJE)
    return () => clearTimeout(h)
  }, [s.x, k, stoj, lista])
  return [s, korak, lista.length]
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
  const [mis, setMis] = useState(false)       // miš je na slici
  const [fokus, setFokus] = useState(false)   // kupac koristi pretragu ili ide tastaturom
  const [svjetlo, setSvjetlo] = useState(true)
  const [mrak, setMrak] = useState(false)     // slika ugašene sobe je stigla (traži se tek na prvi klik na lampu)
  const vidi = useVidi(okvir)
  const [{ x, src, bila }, korak, uk] = useSlika(k, t, pauza || mis || fokus || !vidi)
  return (
    <section className="prvi" id="pocetak" aria-labelledby="prvi-n" ref={okvir} onFocus={() => setFokus(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFokus(false) }}>
      <div className="soba" aria-hidden="true">
        <picture><source media="(max-width:760.98px)" srcSet={`${OSNOVA}/soba/soba-m.webp`} /><img className="svijetla" src={`${OSNOVA}/soba/soba-1400.webp`} srcSet={`${OSNOVA}/soba/soba-1400.webp 1400w, ${OSNOVA}/soba/soba.webp 2000w`} sizes="100vw" alt="" loading="lazy" fetchpriority="high" /></picture>
        {(mrak || !svjetlo) && <picture><source media="(max-width:760.98px)" srcSet={`${OSNOVA}/soba/mrak-m.webp`} /><img className={`mrak${mrak && !svjetlo ? ' da' : ''}`} src={`${OSNOVA}/soba/mrak.webp`} alt="" onLoad={() => setMrak(true)} /></picture>}
      </div>
      <button className="lampe" type="button" aria-label={svjetlo ? 'Ugasite svjetlo' : 'Upalite svjetlo'} onClick={() => setSvjetlo(!svjetlo)} />
      <div className="prvi-t">
        <h1 id="prvi-n">Kupujete ili prodajete nekretnine?</h1>
        <p>Pretražite nekretnine u Brčko distriktu i regiji i pronađite idealnu nekretninu za sebe.</p>
      </div>
      <div className="ram" data-foto="" onPointerEnter={(e) => e.pointerType === 'mouse' && setMis(true)} onPointerLeave={() => setMis(false)}>
        <a className="film" href={linkNekretnine(x)} aria-label={`${x.n}, ${cijena(x)}`}>
          {bila && <img src={bila} alt="" />}
          <img key={x.id} className={bila ? 'nova' : 'prva-f'} src={src} alt="" width="1200" height="800" loading="lazy" />
        </a>
        <div className="nat">
          <a href={linkNekretnine(x)} tabIndex={-1} aria-hidden="true"><b>{cijena(x)}</b><span>{kratko(x)}</span></a>
          {uk > 1 && <div className="kor3">
            <button type="button" aria-label="Prethodna nekretnina" onClick={() => korak(-1)}><Str d="l" /></button>
            <button className="pauza" type="button" aria-label={pauza ? 'Pustite slike' : 'Zaustavite slike'} onClick={() => setPauza(!pauza)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={pauza ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} /></svg></button>
            <button type="button" aria-label="Sljedeća nekretnina" onClick={() => korak(1)}><Str d="d" /></button>
          </div>}
        </div>
      </div>
      <Pretraga k={k} treba={treba} t={t} na={na} />
    </section>
  )
}
