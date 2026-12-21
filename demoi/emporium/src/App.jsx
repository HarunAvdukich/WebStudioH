import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ucitajKatalog, filtriraj, POCETNI_FILTER, poc } from './podaci'
import { PrviEkran, Troje, Zaglavlje } from './Zgrada'
import { Ponuda } from './Ponuda'
import { Budzet, Prodajete, Agentice, Recenzije, Pitanja, Podnozje } from './Sekcije'
import { Oglas } from './Oglas'

const NA_PRODAJU = Object.entries(poc.broj).reduce((a, [q, b]) => a + (q.startsWith('prodaja-') ? b : 0), 0)
const idIzLinka = () => +(location.hash.match(/^#n-(\d+)$/)?.[1] || 0)

export function App() {
  const [k, setK] = useState(null)
  const [f, setF] = useState(POCETNI_FILTER)
  const [dirano, setDirano] = useState(false)
  const [oglas, setOglas] = useState(null)
  const gurnuo = useRef(false)

  const treba = useCallback(() => { ucitajKatalog().then(setK, () => {}) }, [])
  const na = useCallback((p) => { setDirano(true); treba(); setF((s) => ({ ...s, ...p })) }, [treba])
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
  const otvori = useCallback((x) => { history.pushState(null, '', `#n-${x.id}`); gurnuo.current = true; setOglas(x) }, [])
  const zatvori = useCallback(() => {
    if (gurnuo.current) history.back()
    else if (idIzLinka()) history.replaceState(null, '', location.pathname + location.search)
    setOglas(null)
  }, [])

  const idi = useCallback((id) => {
    const skoci = () => { if (id === 'vrh') scrollTo({ top: 0, behavior: 'instant' }); else document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }) }
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(skoci)
    else skoci()
  }, [])

  return (
    <>
      <a className="preskoci" href="#ponuda">Preskoči na ponudu</a>
      <Zaglavlje idi={idi} na={na} />
      <main>
        <PrviEkran f={f} na={na} n={rez ? rez.length : NA_PRODAJU} rez={rez} dirano={dirano} otvori={otvori} idi={idi} />
        <Troje otvori={otvori} />
        <Ponuda f={f} na={na} rez={rez} k={k} otvori={otvori} ponisti={() => setF((s) => ({ ...POCETNI_FILTER, a: s.a }))} />
        <Budzet k={k} otvori={otvori} trebaKatalog={treba} />
        <Prodajete />
        <Agentice samo={(g) => { na({ ...POCETNI_FILTER, g }); idi('ponuda') }} />
        <Recenzije />
        <Pitanja />
      </main>
      <Podnozje />
      {oglas && <Oglas key={oglas.id} x={oglas} zatvori={zatvori} />}
    </>
  )
}
