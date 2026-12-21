import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ucitajKatalog, filtriraj, POCETNI_FILTER } from './podaci'
import { PrviEkran, Zaglavlje } from './Prvi'
import { Ponuda } from './Ponuda'
import { Prodajete, Agentice, Recenzije, Pitanja, Podnozje } from './Sekcije'
import { Oglas } from './Oglas'

const mirno = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const idIzLinka = () => +(location.hash.match(/^#n-(\d+)$/)?.[1] || 0)

export function App() {
  const [k, setK] = useState(null)
  const [f, setF] = useState(POCETNI_FILTER)
  const [oglas, setOglas] = useState(null)
  const gurnuo = useRef(false)

  const treba = useCallback(() => { ucitajKatalog().then(setK, () => {}) }, [])
  const na = useCallback((p) => { treba(); setF((s) => ({ ...s, ...p })) }, [treba])
  const rez = useMemo(() => (k ? filtriraj(k, f) : null), [k, f])

  // Katalog dolazi poslije prvog ekrana, a odmah ako je neko došao na link oglasa.
  useEffect(() => {
    const id = idIzLinka()
    if (id) { ucitajKatalog().then((l) => { setK(l); setOglas(l.find((x) => x.id === id) || null) }, () => {}); return }
    const h = window.requestIdleCallback ? requestIdleCallback(treba, { timeout: 2500 }) : setTimeout(treba, 1200)
    return () => (window.cancelIdleCallback ? cancelIdleCallback(h) : clearTimeout(h))
  }, [treba])
  useEffect(() => {
    const p = () => {
      const id = idIzLinka()
      gurnuo.current = false
      if (!id) setOglas(null)
      else ucitajKatalog().then((l) => setOglas(l.find((x) => x.id === id) || null), () => {})
    }
    addEventListener('popstate', p)
    return () => removeEventListener('popstate', p)
  }, [])
  // Slika na koju je kliknuto naraste u oglas (View Transitions); bez podrške se oglas samo otvori.
  const otvori = useCallback((x, el) => {
    history.pushState(null, '', `#n-${x.id}`); gurnuo.current = true
    if (!el || !document.startViewTransition || mirno()) return setOglas(x)
    el.style.viewTransitionName = 'foto'
    const t = document.startViewTransition(() => { el.style.viewTransitionName = ''; flushSync(() => setOglas(x)) })
    t.finished.catch(() => {})
  }, [])
  const zatvori = useCallback(() => {
    if (gurnuo.current) history.back()
    else if (idIzLinka()) history.replaceState(null, '', location.pathname + location.search)
    setOglas(null)
  }, [])

  const pokazi = useCallback((p) => { na({ ...POCETNI_FILTER, r: p.c ? 'skupo' : 'novo', ...p }); document.getElementById('ponuda').scrollIntoView({ behavior: 'instant' }) }, [na])

  return (
    <>
      <a className="preskoci" href="#ponuda">Preskoči na ponudu</a>
      <Zaglavlje />
      <main>
        <PrviEkran otvori={otvori} pokazi={pokazi} />
        <Ponuda f={f} na={na} rez={rez} k={k} otvori={otvori} ponisti={() => setF((s) => ({ ...POCETNI_FILTER, a: s.a }))} />
        <Prodajete />
        <Agentice samo={(g) => pokazi({ g })} />
        <Recenzije />
        <Pitanja />
      </main>
      <Podnozje />
      {oglas && <Oglas key={oglas.id} x={oglas} zatvori={zatvori} />}
    </>
  )
}
