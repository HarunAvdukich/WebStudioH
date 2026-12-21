import { lazy, Suspense, startTransition, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { ucitajKatalog, filtriraj, POCETNI_FILTER, poc } from './podaci'
import { OSNOVA, putanja, pratiPut, klikVeze, kako, idi, PRIJEDLOG } from './put'
import { PrviEkran, Zaglavlje } from './Prvi'
import { Budzet, Najnovije } from './Budzet'
import { Prodajete, Agentice, Recenzije, Pitanja, Podnozje } from './Sekcije'

// Ponuda i stranica nekretnine se učitavaju tek kad zatrebaju, da početna ostane lagana.
const StranaPonuda = lazy(() => import('./StranaPonuda'))
const StranaNekretnina = lazy(() => import('./StranaNekretnina'))
// Tri prijedloga prvog ekrana (?prvi=a|b|c) sa svojim stilom; bez parametra se ne učitavaju.
const Prijedlog = lazy(() => import('./Prijedlog'))
const NASLOV = 'Nekretnine Brčko: stanovi, kuće i zemljišta | Emporium'
const adresa = () => location.pathname + location.search
const useRaspored = typeof window === 'undefined' ? useEffect : useLayoutEffect
// Budžet kreće od iznosa kuće sa prvog ekrana, vidljivo na brojčaniku.
const POCETAK = { ...POCETNI_FILTER, c: poc.pocetak.c, r: 'skupo' }

function Pocetna() {
  const [k, setK] = useState(null)
  const [f, setF] = useState(POCETAK)
  const treba = useCallback(() => { ucitajKatalog().then(setK, () => {}) }, [])
  const na = useCallback((p) => { treba(); setF((s) => ({ ...s, ...p })) }, [treba])
  const rez = useMemo(() => (k ? filtriraj(k, f) : null), [k, f])
  // Budžet se pamti u historiji: Nazad sa nekretnine vrati isti iznos.
  const prvi = useRef(true)
  useRaspored(() => { const s = history.state?.budzet; if (s) { treba(); setF(s) } }, [treba])
  useEffect(() => { if (prvi.current) { prvi.current = false; return } history.replaceState({ ...history.state, budzet: f }, '') }, [f])
  useEffect(() => {
    document.title = NASLOV
    const h = window.requestIdleCallback ? requestIdleCallback(treba, { timeout: 2500 }) : setTimeout(treba, 1200)
    return () => (window.cancelIdleCallback ? cancelIdleCallback(h) : clearTimeout(h))
  }, [treba])
  // Prvi ekran i budžet imaju isti izbor, ali tek kad kupac gore nešto izabere.
  const izabrano = useCallback((v, c) => { treba(); startTransition(() => setF({ ...POCETNI_FILTER, v, c, r: c ? 'skupo' : 'novo' })) }, [treba])
  return (
    <>
      {PRIJEDLOG ? <Suspense fallback={<div className="cekaj" />}><Prijedlog izabrano={izabrano} /></Suspense> : <PrviEkran izabrano={izabrano} />}
      <Budzet f={f} na={na} rez={rez} k={k} />
      <Najnovije />
      <Prodajete />
      <Agentice />
      <Recenzije />
      <Pitanja />
    </>
  )
}

const Nema = () => {
  useEffect(() => { document.title = 'Stranica ne postoji | Emporium Nekretnine' }, [])
  return <section className="nema"><h1>Ova stranica ne postoji</h1><p><a className="dugme ljub" href={`${OSNOVA}/nekretnine`}>Pogledajte ponudu</a></p></section>
}

// Nazad vraća na isto mjesto. Ponuda se crta tek kad stigne katalog, pa se pokušava dok stranica ne naraste,
// a prestaje čim kupac sam skroluje.
function vrati(y) {
  let gotovo = false
  const t0 = performance.now(), ro = new ResizeObserver(() => probaj())
  const kraj = () => { gotovo = true; ro.disconnect(); for (const d of ['wheel', 'touchstart', 'keydown']) removeEventListener(d, kraj) }
  function probaj() { if (gotovo) return; scrollTo(0, y); if (Math.abs(scrollY - y) < 2 || performance.now() - t0 > 4000) kraj() }
  for (const d of ['wheel', 'touchstart', 'keydown']) addEventListener(d, kraj, { passive: true })
  ro.observe(document.body); probaj()
}

export function App() {
  const a = useSyncExternalStore(pratiPut, adresa, () => `${OSNOVA}/`)
  const i = a.indexOf('?'), p = putanja(i < 0 ? a : a.slice(0, i)), search = i < 0 ? '' : a.slice(i)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    // Stranica je skrivena (html.ruta) dok se ne nacrta; uz prijedlog i dok ne stigne njegov stil.
    const gotovo = () => { document.documentElement.classList.remove('ruta'); if (location.hash && kako() === 'prvi') document.getElementById(location.hash.slice(1))?.scrollIntoView() }
    if (PRIJEDLOG) import('./Prijedlog').then(gotovo, gotovo)
    else gotovo()
    // Stari linkovi oglasa (#n-<id>) vode na stranicu nekretnine.
    const id = location.hash.match(/^#n-(\d+)$/)?.[1]
    if (id) idi(`${OSNOVA}/nekretnina/${id}`, { zamijeni: true })
    document.addEventListener('click', klikVeze)
    return () => document.removeEventListener('click', klikVeze)
  }, [])
  useRaspored(() => {
    const n = kako()
    if (n === 'zamjena') return
    if (n === 'nazad') return vrati(history.state?.y || 0)
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
    else if (n === 'novo') scrollTo(0, 0)
  }, [a])

  return (
    <>
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje strana={p.s} />
      <main id="sadrzaj">
        {p.s === 'pocetna' ? <Pocetna /> : (
          <Suspense fallback={<div className="cekaj" />}>
            {p.s === 'ponuda' ? <StranaPonuda search={search} /> : p.s === 'nekretnina' ? <StranaNekretnina key={p.id} id={p.id} /> : <Nema />}
          </Suspense>
        )}
      </main>
      <Podnozje bezTrake={p.s === 'nekretnina'} />
    </>
  )
}
