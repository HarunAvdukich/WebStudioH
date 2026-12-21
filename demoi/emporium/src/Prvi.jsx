import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { poc, OSNOVA, km, mjere, velika, srcset, kratko, kolicina, zaokruzi, uUrl, POCETNI_FILTER } from './podaci'
import { TEL, TEL_T } from './firma'
import { idi, linkNekretnine, PRIJEDLOG, doma } from './put'
import { Brojke, Korak } from './Brojke'

// Ponuda je posebna stranica; ostalo su dijelovi početne, a Kontakt je podnožje na svakoj stranici.
const LINKOVI = [[`${OSNOVA}/nekretnine`, 'Ponuda', 'ponuda'], [doma('#prodajete'), 'Prodajete?'], [doma('#agentice'), 'Agentice'], [doma('#pitanja'), 'Pitanja'], ['#kontakt', 'Kontakt']]
export const VRSTE1 = [['kuca', 'Kuću', 'Sve kuće', 'Kuća'], ['stan', 'Stan', 'Svi stanovi', 'Stan'], ['zemljiste', 'Zemljište', 'Sva zemljišta', 'Zemljište']]
export const uPonudu = (f) => `${OSNOVA}/nekretnine${uUrl({ ...POCETNI_FILTER, ...f })}`
const useRaspored = typeof window === 'undefined' ? useEffect : useLayoutEffect

// Na telefonu i tabletu meni je ikonica sa tri crte.
export function Zaglavlje({ strana }) {
  const m = useRef(null)
  const linkovi = LINKOVI.map(([h, t, s]) => <a key={h} href={h} aria-current={s && s === strana ? 'page' : undefined} onClick={() => { if (m.current) m.current.open = false }}>{t}</a>)
  // Prijedlozi a i c imaju tamnu podlogu iza zaglavlja (a samo na početnoj, preko fotografije).
  const svijetao = PRIJEDLOG === 'c' || (PRIJEDLOG === 'a' && strana === 'pocetna')
  return (
    <header className={`zaglavlje${PRIJEDLOG ? ` z-${PRIJEDLOG}` : ''}${PRIJEDLOG === 'a' && strana === 'pocetna' ? ' preko' : ''}`}>
      <a className="logo" href={doma()}><img src={`${OSNOVA}/logo-${svijetao ? 'svijetao' : 'taman'}.svg`} alt="Emporium Nekretnine, početna" width="400" height="207" /></a>
      <nav aria-label="Glavni meni">{linkovi}</nav>
      <a className="dugme lim zovi" href={`tel:${TEL}`}>{TEL_T}</a>
      <details className="meni" ref={m}>
        <summary aria-label="Meni"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
        <nav aria-label="Meni">{linkovi}</nav>
      </details>
    </header>
  )
}

const VEL = '(min-width:1000px) 60vw, 100vw'
export const ucitaj = (x, vel = VEL) => { const i = new Image(); i.sizes = vel; i.srcset = srcset(x); i.src = velika(x); return i.decode ? i.decode().catch(() => {}) : Promise.resolve() }
const najblizi = (l, c) => l.reduce((n, x, j) => (Math.abs(x.c - c) < Math.abs(l[n].c - c) ? j : n), 0)
const POCETNI = () => ({ v: 'kuca', i: Math.max(0, poc.stepenice.kuca.findIndex((x) => x.id === poc.prva)) })

// Sva logika prvog ekrana: vrsta, korak u nizu cijena, slojevi fotografija. Isti je za sadašnji izgled i za
// prijedloge a, b i c; razlikuje se samo izgled. Izbor se pamti u historiji, pa Nazad vrati isti iznos i sliku.
export function usePrvi(izabrano, vel = VEL) {
  const [{ v, i }, setGdje] = useState(POCETNI)
  const l = poc.stepenice[v], x = l[i]
  const [sloj, setSloj] = useState([{ x, k: 0, s: '' }])
  const [ceka, setCeka] = useState(false)
  const red = useRef(0), kad = useRef(0), prvi = useRef(true)
  const [, , sve] = VRSTE1.find((q) => q[0] === v)
  const uk = poc.broj[`prodaja-${v}`], c = zaokruzi(x.c)

  useRaspored(() => {
    const s = history.state?.prvi
    if (s && poc.stepenice[s.v]?.[s.i] && (s.v !== v || s.i !== i)) { setGdje(s); setSloj([{ x: poc.stepenice[s.v][s.i], k: 0, s: '' }]) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (prvi.current) { prvi.current = false; return }
    history.replaceState({ ...history.state, prvi: { v, i } }, '')
  }, [v, i])

  // Obje susjedne slike su spremne prije klika, da se fotografija smijeni odmah.
  const spremi = useCallback((v1, i1) => { if (!navigator.connection?.saveData) for (const y of [poc.stepenice[v1][i1 + 1], poc.stepenice[v1][i1 - 1]]) if (y) ucitaj(y, vel) }, [vel])
  useEffect(() => {
    const h = window.requestIdleCallback ? requestIdleCallback(() => spremi(v, i), { timeout: 2500 }) : setTimeout(() => spremi(v, i), 900)
    return () => (window.cancelIdleCallback ? cancelIdleCallback(h) : clearTimeout(h))
  }, [v, i, spremi])

  // Nova slika prekrije staru čim je učitana. Skuplje ide odozdo, jeftinije odozgo.
  const na = (nv, ni) => {
    const y = poc.stepenice[nv][ni], s = y.c >= x.c ? 'gore' : 'dolje', k = ++red.current
    kad.current = performance.now()
    setGdje({ v: nv, i: ni }); setCeka(true); izabrano?.(nv, zaokruzi(y.c))
    Promise.race([ucitaj(y, vel), new Promise((z) => setTimeout(z, 2500))]).then(() => { if (k === red.current) { setSloj((a) => [a[a.length - 1], { x: y, k, s }]); setCeka(false) } })
  }
  // p = -1 jeftinije, 1 skuplje. Kraj niza vodi u cijelu ponudu te vrste; brzi klikovi ne preskaču stranicu.
  const korak = (p) => {
    const y = l[i + p]
    if (y) return { y, t: p < 0 ? 'Jeftinije' : 'Skuplje', m: km(y.c), klik: () => na(v, i + p) }
    return { kraj: true, t: 'Pokaži sve', m: kolicina(uk, v), klik: () => performance.now() - kad.current > 700 && idi(uPonudu({ v, r: p > 0 ? 'skupo' : 'jeftino' })) }
  }
  const vrsta = (q) => q !== v && na(q, najblizi(poc.stepenice[q], x.c))
  const ime = kratko(x)
  return {
    v, x, sloj, ceka, uk, c, ime, mj: mjere(x, ime), korak, vrsta,
    doTe: c ? `${sve} do ${km(c)} (${x.u})` : `${sve} (${uk})`,
    doTeL: uPonudu({ v, c, r: 'skupo' }),
    ovu: `Pogledajte ${v === 'stan' ? 'ovaj stan' : v === 'kuca' ? 'ovu kuću' : 'ovo zemljište'}`,
  }
}

// Slojevi fotografija: stara ostaje ispod dok nova ne prekrije.
export const Fotke = ({ p, vel = VEL, cls = 'fotke' }) => (
  <div className={`${cls}${p.ceka ? ' ceka' : ''}`}>
    {p.sloj.map((q) => <img key={q.k} className={`${q.s}${q.x.w ? ' nisko' : ''}`} src={velika(q.x)} srcSet={srcset(q.x)} sizes={vel} alt={q === p.sloj[p.sloj.length - 1] ? q.x.n : ''} width="1200" height="800" loading={q.k ? undefined : 'lazy'} fetchpriority={q.k ? undefined : 'high'} onClick={() => idi(linkNekretnine(p.x))} />)}
  </div>
)

// izabrano(v, c): kupac je nešto izabrao gore, pa ponuda ispod prati isti izbor.
export function PrviEkran({ izabrano }) {
  const p = usePrvi(izabrano)
  const dugme = (q, znak) => { const k = p.korak(q); return k.kraj ? <Korak znak="sve" cls="kraj" t={k.t} m={k.m} onClick={k.klik} /> : <Korak znak={znak} t={k.t} m={k.m} onClick={k.klik} /> }
  return (
    <section className="prvi" aria-labelledby="prvi-n">
      <div className="tabla">
        <h1 id="prvi-n">Šta tražite u Brčkom?</h1>
        <div className="vrste1" role="group" aria-label="Vrsta nekretnine">{VRSTE1.map(([q, t]) => <button key={q} type="button" aria-pressed={q === p.v} onClick={() => p.vrsta(q)}>{t}</button>)}</div>
        <p className="velika"><Brojke n={p.x.c} /><span className="km" aria-hidden="true">KM</span></p>
        <p className="sta" aria-live="polite"><span className="skriven">{km(p.x.c)}. </span><span className="ime">{p.ime}</span>{p.mj && <span className="mj">{p.mj}</span>}</p>
        <div className="koraci">{dugme(-1, 'manje')}{dugme(1, 'vise')}</div>
        <a className="do-te" href={p.doTeL}>{p.doTe}</a>
      </div>
      <Fotke p={p} />
      <div className="nafoti">
        <a className="dugme bijelo" href={linkNekretnine(p.x)}>{p.ovu}</a>
        <a className="dugme bijelo do-te2" href={p.doTeL}>{p.doTe}</a>
      </div>
    </section>
  )
}
