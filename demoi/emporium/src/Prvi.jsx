import { useCallback, useEffect, useRef, useState } from 'react'
import { poc, OSNOVA, km, mjere, velika, srcset, kratko, kolicina, zaokruzi, uUrl, POCETNI_FILTER } from './podaci'
import { TEL, TEL_T } from './firma'
import { idi, linkNekretnine } from './put'
import { Brojke, Korak } from './Brojke'

// Ponuda je posebna stranica; ostalo su dijelovi početne, a Kontakt je podnožje na svakoj stranici.
const LINKOVI = [[`${OSNOVA}/nekretnine`, 'Ponuda', 'ponuda'], [`${OSNOVA}/#prodajete`, 'Prodajete?'], [`${OSNOVA}/#agentice`, 'Agentice'], [`${OSNOVA}/#pitanja`, 'Pitanja'], ['#kontakt', 'Kontakt']]
const VRSTE1 = [['kuca', 'Kuću', 'Sve kuće'], ['stan', 'Stan', 'Svi stanovi'], ['zemljiste', 'Zemljište', 'Sva zemljišta']]
const uPonudu = (f) => `${OSNOVA}/nekretnine${uUrl({ ...POCETNI_FILTER, ...f })}`

export function Zaglavlje({ strana }) {
  const [vece, setVece] = useState(false)
  const m = useRef(null)
  useEffect(() => { try { if (localStorage.getItem('emporium-slova') === 'veca') setVece(true) } catch { /* bez pamćenja */ } }, [])
  useEffect(() => { document.documentElement.classList.toggle('veca', vece) }, [vece])
  const slova = () => { setVece(!vece); try { localStorage.setItem('emporium-slova', vece ? '' : 'veca') } catch { /* bez pamćenja */ } }
  const linkovi = LINKOVI.map(([h, t, s]) => <a key={h} href={h} aria-current={s && s === strana ? 'page' : undefined} onClick={() => { if (m.current) m.current.open = false }}>{t}</a>)
  return (
    <header className="zaglavlje">
      <a className="logo" href={`${OSNOVA}/`}><img src={`${OSNOVA}/logo-taman.svg`} alt="Emporium Nekretnine, početna" width="400" height="207" /></a>
      <nav aria-label="Glavni meni">{linkovi}</nav>
      <button type="button" className="slova" aria-pressed={vece} onClick={slova}>{vece ? 'Manja slova' : 'Veća slova'}</button>
      <a className="dugme lim zovi" href={`tel:${TEL}`}>{TEL_T}</a>
      <details className="meni" ref={m}><summary>Meni</summary><nav aria-label="Meni">{linkovi}</nav></details>
    </header>
  )
}

const VEL = '(min-width:1000px) 60vw, 100vw'
const ucitaj = (x) => { const i = new Image(); i.sizes = VEL; i.srcset = srcset(x); i.src = velika(x); return i.decode ? i.decode().catch(() => {}) : Promise.resolve() }
const najblizi = (l, c) => l.reduce((n, x, j) => (Math.abs(x.c - c) < Math.abs(l[n].c - c) ? j : n), 0)

// izabrano(v, c): kupac je nešto izabrao gore, pa ponuda ispod prati isti izbor.
export function PrviEkran({ izabrano }) {
  const [{ v, i }, setGdje] = useState(() => ({ v: 'kuca', i: Math.max(0, poc.stepenice.kuca.findIndex((x) => x.id === poc.prva)) }))
  const l = poc.stepenice[v], x = l[i]
  const [sloj, setSloj] = useState([{ x, k: 0, s: '' }])
  const [ceka, setCeka] = useState(false)
  const red = useRef(0), kad = useRef(0), foto = useRef(null)
  const [, , sve] = VRSTE1.find((q) => q[0] === v)
  const uk = poc.broj[`prodaja-${v}`], ime = kratko(x), mj = mjere(x, ime), c = zaokruzi(x.c)

  // Obje susjedne slike su spremne prije klika, da se fotografija smijeni odmah.
  const spremi = useCallback((v1, i1) => { if (!navigator.connection?.saveData) for (const y of [poc.stepenice[v1][i1 + 1], poc.stepenice[v1][i1 - 1]]) if (y) ucitaj(y) }, [])
  useEffect(() => {
    const h = window.requestIdleCallback ? requestIdleCallback(() => spremi(v, i), { timeout: 2500 }) : setTimeout(() => spremi(v, i), 900)
    return () => (window.cancelIdleCallback ? cancelIdleCallback(h) : clearTimeout(h))
  }, [v, i, spremi])

  // Nova slika prekrije staru čim je učitana. Skuplje ide odozdo, jeftinije odozgo.
  const idi = (nv, ni) => {
    const y = poc.stepenice[nv][ni], s = y.c >= x.c ? 'gore' : 'dolje', k = ++red.current
    kad.current = performance.now()
    setGdje({ v: nv, i: ni }); setCeka(true); izabrano(nv, zaokruzi(y.c))
    Promise.race([ucitaj(y), new Promise((z) => setTimeout(z, 2500))]).then(() => { if (k === red.current) { setSloj((a) => [a[a.length - 1], { x: y, k, s }]); setCeka(false) } })
  }
  const dugme = (p, znak, t) => {
    const y = l[i + p]
    if (y) return <Korak znak={znak} t={t} m={km(y.c)} onClick={() => idi(v, i + p)} />
    // Kraj niza vodi u cijelu ponudu te vrste. Brzi klikovi koji su tek stigli do kraja ne preskaču stranicu.
    return <Korak znak="sve" cls="kraj" t="Pokaži sve" m={kolicina(uk, v)} onClick={() => performance.now() - kad.current > 700 && idi(uPonudu({ v, r: p > 0 ? 'skupo' : 'jeftino' }))} />
  }
  const doTe = <>{sve} {c ? `do ${km(c)} (${x.u})` : `(${uk})`}</>
  const doTeL = uPonudu({ v, c, r: 'skupo' })
  return (
    <section className="prvi" aria-labelledby="prvi-n">
      <div className="tabla">
        <h1 id="prvi-n">Šta tražite u Brčkom?</h1>
        <div className="vrste1" role="group" aria-label="Vrsta nekretnine">{VRSTE1.map(([q, t]) => <button key={q} type="button" aria-pressed={q === v} onClick={() => q !== v && idi(q, najblizi(poc.stepenice[q], x.c))}>{t}</button>)}</div>
        <p className="velika"><Brojke n={x.c} /><span className="km" aria-hidden="true">KM</span></p>
        <p className="sta" aria-live="polite"><span className="skriven">{km(x.c)}. </span><span className="ime">{ime}</span>{mj && <span className="mj">{mj}</span>}</p>
        <div className="koraci">{dugme(-1, 'manje', 'Jeftinije')}{dugme(1, 'vise', 'Skuplje')}</div>
        <a className="do-te" href={doTeL}>{doTe}</a>
      </div>
      <div className={`fotke${ceka ? ' ceka' : ''}`} ref={foto}>
        {sloj.map((q) => <img key={q.k} className={`${q.s}${q.x.w ? ' nisko' : ''}`} src={velika(q.x)} srcSet={srcset(q.x)} sizes={VEL} alt={q === sloj[sloj.length - 1] ? q.x.n : ''} width="1200" height="800" fetchpriority={q.k ? undefined : 'high'} onClick={() => idi(linkNekretnine(x))} />)}
      </div>
      <div className="nafoti">
        <a className="dugme bijelo" href={linkNekretnine(x)}>Pogledajte {v === 'stan' ? 'ovaj stan' : v === 'kuca' ? 'ovu kuću' : 'ovo zemljište'}</a>
        <a className="dugme bijelo do-te2" href={doTeL}>{doTe}</a>
      </div>
    </section>
  )
}
