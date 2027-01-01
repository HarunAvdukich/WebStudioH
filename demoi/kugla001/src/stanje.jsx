// Korpa i budžet ostaju u pregledniku. Skica nigdje ništa ne šalje.
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { KORACI } from './podaci.js'

const K = createContext(null)
export const useStanje = () => useContext(K)
export const mirno = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const citaj = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }

// Prelaz između stranica: slika artikla preraste iz kartice u svoju stranicu (View Transitions).
// Zaglavlje je iznad stranice, pa boju odjela dobija odavde.
export function useBoja(b) { useLayoutEffect(() => { document.documentElement.style.setProperty('--z', b); return () => document.documentElement.style.removeProperty('--z') }, [b]) }

export function useIdi() {
  const nav = useNavigate()
  return useCallback((kuda, slikaEl, o) => {
    if (!document.startViewTransition || mirno() || document.hidden) { nav(kuda, o); return }
    if (slikaEl) slikaEl.style.viewTransitionName = 'artikal'
    const t = document.startViewTransition(() => { if (slikaEl) slikaEl.style.viewTransitionName = ''; flushSync(() => nav(kuda, o)) })
    t.ready.catch(() => {}); t.finished.catch(() => {})
  }, [nav])
}

// Slika odleti u kuglu u zaglavlju, a kugla baci zrake na sve strane.
function leti(od, src, boja, kraj) {
  const cilj = document.querySelector('.korpica svg')
  if (!od || !cilj || mirno() || document.hidden) return kraj()
  const a = od.getBoundingClientRect(), b = cilj.getBoundingClientRect(), d = Math.min(a.width, 220)
  const f = document.createElement('div'); f.className = 'let'
  f.style.cssText = `left:${a.left + a.width / 2 - d / 2}px;top:${a.top + a.height / 2 - d / 2}px;width:${d}px;height:${d}px;background-image:url("${src}")`
  document.body.append(f)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
  const an = f.animate([
    { transform: 'perspective(900px) translate(0,0) rotateY(0) scale(1)' },
    { transform: `perspective(900px) translate(${dx * .35}px,${dy * .35 - 70}px) rotateY(200deg) scale(.55)`, offset: .45 },
    { transform: `perspective(900px) translate(${dx}px,${dy}px) rotateY(540deg) scale(.1)` },
  ], { duration: 820, easing: 'cubic-bezier(.5,0,.2,1)' })
  const gotovo = () => { f.remove(); kraj(); zrake(b.left + b.width / 2, b.top + b.height / 2, boja) }
  an.onfinish = gotovo; an.oncancel = gotovo
}
export function zrake(x, y, boja = '#fff', n = 18) {
  if (mirno()) return
  for (let i = 0; i < n; i++) {
    const z = document.createElement('i'), u = (i / n) * Math.PI * 2 + Math.random() * .5, r = 70 + Math.random() * 190, v = 7 + Math.random() * 15
    z.className = 'zraka'; z.style.cssText = `left:${x - v / 2}px;top:${y - v / 2}px;width:${v}px;height:${v}px;background:${i % 3 ? '#fff' : boja}`
    document.body.append(z)
    z.animate([{ transform: 'translate(0,0) rotate(0) scale(.2)', opacity: 1 }, { transform: `translate(${Math.cos(u) * r}px,${Math.sin(u) * r}px) rotate(${(Math.random() - .5) * 220}deg) skewX(${(Math.random() - .5) * 30}deg) scale(1)`, opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => z.remove()
  }
}

export function Stanje({ children }) {
  const [stavke, setStavke] = useState(() => citaj('kugla001-korpa', []))
  const [korak, setKorak] = useState(() => { const v = citaj('kugla001-budzet', 5); return v >= 0 && v < KORACI.length ? v : 5 })
  const [biran, setBiran] = useState(() => citaj('kugla001-budzet', null) != null)
  const [otvorena, setOtvorena] = useState(false)
  const [udar, setUdar] = useState(0)
  const [rekao, setRekao] = useState('')
  const sat = useRef(0)
  useEffect(() => { localStorage.setItem('kugla001-korpa', JSON.stringify(stavke)) }, [stavke])
  const budzet = useCallback((i) => { setKorak(i); setBiran(true); localStorage.setItem('kugla001-budzet', i) }, [])
  const dodaj = useCallback((a, { kol = 1, v = '', od = null, boja = '#fff', src = '' } = {}) => {
    leti(od, src, boja, () => {
      setStavke((s) => { const kljuc = a.id + '|' + v, i = s.findIndex((x) => x.kljuc === kljuc)
        return i < 0 ? [...s, { kljuc, id: a.id, n: a.n, s: a.s, c: a.c, g: a.g, k: a.k, d: a.d || 0, sl: a.moj ? '' : a.sl[0], v, kol }] : s.map((x, j) => (j === i ? { ...x, kol: Math.min(999, x.kol + kol) } : x)) })
      setUdar((u) => u + 1); setRekao(`${a.n} je u korpi`); clearTimeout(sat.current); sat.current = setTimeout(() => setRekao(''), 3200)
    })
  }, [])
  const kolicina = useCallback((kljuc, kol) => setStavke((s) => (kol <= 0 ? s.filter((x) => x.kljuc !== kljuc) : s.map((x) => (x.kljuc === kljuc ? { ...x, kol: Math.min(999, kol) } : x)))), [])
  const isprazni = useCallback(() => setStavke([]), [])
  const v = useMemo(() => ({ stavke, dodaj, kolicina, isprazni, otvorena, setOtvorena, udar, rekao, korak, budzet, biran, imam: KORACI[korak],
    ukupno: Math.round(stavke.reduce((z, x) => z + x.c * x.kol, 0) * 100) / 100, broj: stavke.length, dostava: stavke.length === 1 && stavke[0].d ? `${stavke[0].d} KM` : 'od 7 do 11 KM' }), [stavke, otvorena, udar, rekao, korak, biran, dodaj, kolicina, isprazni, budzet])
  return <K.Provider value={v}>{children}</K.Provider>
}
