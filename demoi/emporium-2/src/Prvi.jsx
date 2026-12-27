import { useEffect, useRef, useState } from 'react'
import { poc, OSNOVA, ZAJEDNO, cijena, velika, srcsetIzlog, kratko } from './podaci'
import { TEL, TEL_T } from '../../emporium/src/firma'
import { useSacuvane } from '../../emporium/src/sacuvane'
import { linkNekretnine, doma } from './put'
import { Str, SrceZnak } from './Brojke'
import { Pretraga } from './Pretraga'

// Ponuda i O nama su posebne stranice; ostalo su dijelovi početne, a Kontakt je podnožje na svakoj stranici.
const LINKOVI = [[`${OSNOVA}/nekretnine`, 'Ponuda', 'ponuda'], poc.ekskluzivno.length > 0 && [doma('#ekskluzivno'), 'Ekskluzivno'], [`${OSNOVA}/o-nama`, 'O nama', 'o-nama'], [doma('#prodajete'), 'Prodajete?'], [doma('#agentice'), 'Agentice'], [doma('#pitanja'), 'Pitanja'], ['#kontakt', 'Kontakt']].filter(Boolean)

// Na početnoj zaglavlje leži na fotografiji, a kad je kupac prođe, dobije bijelu podlogu (bez animacije).
// Na telefonu i tabletu meni je ikonica sa tri crte.
export function Zaglavlje({ strana }) {
  const m = useRef(null)
  const sac = useSacuvane().length
  const [preko, setPreko] = useState(true)
  useEffect(() => {
    const e = strana === 'pocetna' && document.getElementById('izlog')
    if (!e) return
    const io = new IntersectionObserver(([z]) => setPreko(z.isIntersecting), { rootMargin: '-76px 0px 0px' })
    io.observe(e)
    return () => io.disconnect()
  }, [strana])
  // Klik na stavku, klik sa strane i Escape zatvaraju meni.
  useEffect(() => {
    const klik = (e) => { if (m.current?.open && (e.target.closest('a') || !m.current.contains(e.target))) m.current.open = false }
    const esc = (e) => { if (e.key === 'Escape' && m.current?.open) { m.current.open = false; m.current.firstElementChild.focus() } }
    document.addEventListener('click', klik); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', klik); document.removeEventListener('keydown', esc) }
  }, [])
  const linkovi = LINKOVI.map(([h, t, s]) => <a key={h} href={h} aria-current={s && s === strana ? 'page' : undefined}>{t}</a>)
  return (
    <header className={`zaglavlje${strana === 'pocetna' && preko ? ' preko' : ''}`}>
      <a className="logo" href={doma()} aria-label="Emporium Nekretnine, početna"><img className="l-taman" src={`${ZAJEDNO}/logo-taman.svg`} alt="" width="400" height="207" /><img className="l-svijetao" src={`${ZAJEDNO}/logo-svijetao.svg`} alt="" width="400" height="207" /></a>
      <nav aria-label="Glavni meni">{linkovi}</nav>
      {sac > 0 && <a className="sac" href={`${OSNOVA}/sacuvane`} aria-label={`Sačuvane nekretnine: ${sac}`} aria-current={strana === 'sacuvane' ? 'page' : undefined}><SrceZnak /><b>{sac}</b></a>}
      <a className="zovi" href={`tel:${TEL}`}>{TEL_T}</a>
      <details className="meni" ref={m}>
        <summary aria-label="Meni"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="crte" d="M4 7h16M4 12h16M4 17h16" /><path className="iks" d="M5.5 5.5l13 13M18.5 5.5l-13 13" /></svg></summary>
        <nav aria-label="Meni">{linkovi}<a href={`${OSNOVA}/sacuvane`}>Sačuvane{sac > 0 && ` (${sac})`}</a><a className="dugme pun" href={`tel:${TEL}`}>Nazovite {TEL_T}</a></nav>
      </details>
    </header>
  )
}

const TRAJE = 4500
const IZLOG = poc.izlog

// Koja je slika na redu. Prva je u HTML-u; sljedeća se učita tek kad je stranica gotova, uvijek jedna unaprijed.
// Smjena stoji na pauzi, dok je kartica skrivena, dok izlog nije na ekranu i dok kupac čita natpis ili koristi pretragu (stoj).
// Uz smanjene pokrete ili štednju podataka ostaje prva slika.
function useIzlog(stoj) {
  const [s, setS] = useState({ i: 0, bila: -1, ima: 1 })
  const [moze, setMoze] = useState(false)
  const [pauza, setPauza] = useState(false)
  const [vidi, setVidi] = useState(true)
  const okvir = useRef(null), slike = useRef([])
  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)')
    const t = () => setMoze(document.readyState === 'complete' && !q.matches && !navigator.connection?.saveData)
    const poslije = () => setTimeout(t, 400)
    if (document.readyState === 'complete') poslije(); else addEventListener('load', poslije, { once: true })
    q.addEventListener('change', t)
    return () => { removeEventListener('load', poslije); q.removeEventListener('change', t) }
  }, [])
  useEffect(() => {
    let naEkranu = true
    const t = () => setVidi(naEkranu && !document.hidden)
    const io = new IntersectionObserver(([z]) => { naEkranu = z.isIntersecting; t() }, { threshold: 0.25 })
    io.observe(okvir.current); document.addEventListener('visibilitychange', t)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', t) }
  }, [])
  useEffect(() => {
    if (!moze) return
    setS((a) => (a.ima > a.i + 1 ? a : { ...a, ima: Math.min(IZLOG.length, a.i + 2) }))
    if (pauza || !vidi || stoj) return
    let gotovo = false
    const h = setTimeout(async () => {
      const n = (s.i + 1) % IZLOG.length
      try { await slike.current[n].decode() } catch { return }
      if (!gotovo) setS((a) => ({ ...a, i: n, bila: a.i }))
    }, TRAJE)
    return () => { gotovo = true; clearTimeout(h) }
  }, [moze, pauza, vidi, stoj, s.i])
  return { ...s, moze, pauza, setPauza, okvir, slike }
}

export function Izlog({ k, treba, t, na }) {
  const [radi, setRadi] = useState(false)      // kupac koristi pretragu
  const [vise, setVise] = useState(false)
  const [cita, setCita] = useState(false)      // miš ili fokus je na natpisu, pa slika ne smije pobjeći
  const { i, bila, ima, moze, pauza, setPauza, okvir, slike } = useIzlog(radi || vise || cita)
  const x = IZLOG[i]
  return (
    <section className={`izlog${vise ? ' otvoren' : ''}`} id="izlog" aria-labelledby="izlog-n" ref={okvir}>
      <div className="izlog-foto">
        {IZLOG.slice(0, ima).map((q, j) => <img key={q.id} ref={(e) => { slike.current[j] = e }} className={j === i ? 'sad' : j === bila ? 'bila' : ''} src={velika(q)} srcSet={srcsetIzlog(q)} sizes="(max-width:699.98px) 400px, (max-width:999.98px) max(100vw,75vh), 100vw" style={{ '--y': `${q.y}%` }} alt={j === i ? q.n : ''} width="1200" height="800" loading={j ? undefined : 'lazy'} fetchpriority={j ? 'low' : 'high'} />)}
      </div>
      <div className="izlog-t">
        <div className="izlog-n">
          <h1 id="izlog-n">Šta tražite u Brčkom?</h1>
          <p>Emporium je brčanska agencija za nekretnine od 2016: prodaja, najam i papiri na jednom mjestu.</p>
        </div>
        <p className="natpis">
          <a href={linkNekretnine(x)} onPointerEnter={(e) => e.pointerType === 'mouse' && setCita(true)} onPointerLeave={() => setCita(false)} onFocus={() => setCita(true)} onBlur={() => setCita(false)}><span>{kratko(x)}</span> <b>{cijena(x)}</b><Str d="s" /></a>
          {moze && <button type="button" aria-label={pauza ? 'Nastavi smjenu slika' : 'Zaustavi smjenu slika'} onClick={() => setPauza(!pauza)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={pauza ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'} /></svg></button>}
        </p>
        <Pretraga k={k} treba={treba} t={t} na={na} vise={vise} setVise={setVise} setRadi={setRadi} />
      </div>
    </section>
  )
}
