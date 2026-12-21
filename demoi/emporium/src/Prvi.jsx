import { useEffect, useRef, useState } from 'react'
import { poc, OSNOVA, km, mjere, velika, srcset, kratko } from './podaci'
import { TEL, TEL_T } from './firma'
import { Brojke } from './Brojke'

const LINKOVI = [['ponuda', 'Ponuda'], ['prodajete', 'Prodajete?'], ['agentice', 'Agentice'], ['pitanja', 'Pitanja'], ['kontakt', 'Kontakt']]
const VRSTE1 = [['kuca', 'Kuću', 'kuće', 'ovu kuću'], ['stan', 'Stan', 'stanovi', 'ovaj stan'], ['zemljiste', 'Zemljište', 'zemljišta', 'ovo zemljište']]
const POCETAK = { kuca: 46436, stan: 38474, zemljiste: 45923 }

export function Zaglavlje() {
  const [vece, setVece] = useState(false)
  const m = useRef(null)
  useEffect(() => { try { if (localStorage.getItem('emporium-slova') === 'veca') setVece(true) } catch { /* bez pamćenja */ } }, [])
  useEffect(() => { document.documentElement.classList.toggle('veca', vece) }, [vece])
  const slova = () => { setVece(!vece); try { localStorage.setItem('emporium-slova', vece ? '' : 'veca') } catch { /* bez pamćenja */ } }
  const linkovi = LINKOVI.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => { if (m.current) m.current.open = false }}>{t}</a>)
  return (
    <header className="zaglavlje">
      <a className="logo" href="#vrh"><img src={`${OSNOVA}/logo-taman.svg`} alt="Emporium Nekretnine, početna" width="400" height="207" /></a>
      <nav aria-label="Glavni meni">{linkovi}</nav>
      <button type="button" className="slova" aria-pressed={vece} onClick={slova}>{vece ? 'Manja slova' : 'Veća slova'}</button>
      <a className="dugme lim zovi" href={`tel:${TEL}`}>{TEL_T}</a>
      <details className="meni" ref={m}><summary>Meni</summary><nav aria-label="Meni">{linkovi}</nav></details>
    </header>
  )
}

const ucitaj = (x) => { const i = new Image(); i.sizes = '(min-width:1000px) 60vw, 100vw'; i.srcset = srcset(x); i.src = velika(x); return i.decode ? i.decode().catch(() => {}) : Promise.resolve() }

export function PrviEkran({ otvori, pokazi }) {
  const [v, setV] = useState('kuca')
  const [mj, setMj] = useState(() => Object.fromEntries(Object.entries(POCETAK).map(([q, id]) => [q, Math.max(0, poc.stepenice[q].findIndex((x) => x.id === id))])))
  const l = poc.stepenice[v], i = mj[v], x = l[i]
  const [sloj, setSloj] = useState([{ x, k: 0, s: '' }])
  const red = useRef(0)
  const foto = useRef(null)
  const r = VRSTE1.find((q) => q[0] === v)

  // Nova slika prekrije staru tek kad je učitana. Skuplje ide odozdo, jeftinije odozgo.
  const idi = (nv, ni) => {
    const y = poc.stepenice[nv][ni], s = y.c >= x.c ? 'gore' : 'dolje', k = ++red.current
    setV(nv); setMj((m) => ({ ...m, [nv]: ni }))
    Promise.race([ucitaj(y), new Promise((z) => setTimeout(z, 2500))]).then(() => { if (k === red.current) setSloj((a) => [a[a.length - 1], { x: y, k, s }]) })
    const dalje = poc.stepenice[nv][ni + (s === 'gore' ? 1 : -1)]
    if (dalje) setTimeout(() => ucitaj(dalje), 300)
  }
  const Korak = ({ p, t, z }) => {
    const y = l[i + p]
    return <button type="button" className="korak" disabled={!y} onClick={() => idi(v, i + p)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={z} /></svg><span><b>{t}</b><small>{y ? km(y.c) : p < 0 ? 'ovo je najjeftinije' : 'ovo je najskuplje'}</small></span></button>
  }
  return (
    <section className="prvi" aria-labelledby="prvi-n">
      <div className="tabla">
        <h1 id="prvi-n">Šta tražite u Brčkom?</h1>
        <div className="vrste1" role="group" aria-label="Vrsta nekretnine">{VRSTE1.map(([q, t]) => <button key={q} type="button" aria-pressed={q === v} onClick={() => q !== v && idi(q, mj[q])}>{t}</button>)}</div>
        <p className="velika"><Brojke n={x.c} /><span className="km" aria-hidden="true">KM</span></p>
        <p className="sta" aria-live="polite"><span className="skriven">{km(x.c)}. </span>{kratko(x)}{mjere(x) && <span>{mjere(x)}</span>}</p>
        <div className="koraci"><Korak p={-1} t="Jeftinije" z="M4 12h16" /><Korak p={1} t="Skuplje" z="M4 12h16M12 4v16" /></div>
      </div>
      <div className="fotke" ref={foto}>
        {sloj.map((q) => <img key={q.k} className={q.s} src={velika(q.x)} srcSet={srcset(q.x)} sizes="(min-width:1000px) 60vw, 100vw" alt={q === sloj[sloj.length - 1] ? q.x.n : ''} width="1200" height="800" fetchpriority={q.k ? undefined : 'high'} onClick={() => otvori(x, foto.current)} />)}
        <div className="nafoti">
          <button type="button" className="dugme lim" onClick={() => otvori(x, foto.current)}>Pogledajte {r[3]}</button>
          <button type="button" className="dugme bijelo" onClick={() => pokazi({ v, a: 'prodaja', c: Math.min(500000, Math.ceil(x.c / 5000) * 5000) })}>Sve {v === 'stan' ? 'stanove' : r[2]} do te cijene</button>
        </div>
      </div>
    </section>
  )
}
