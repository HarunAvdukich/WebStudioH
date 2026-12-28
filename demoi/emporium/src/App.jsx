import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { ucitajKatalog, ucitajNekretninu, filtriraj, izaberi, uPonudi, slika, cijena, POCETNI_FILTER, poc } from './podaci'
import { OSNOVA, putanja, pratiPut, klikVeze, kako, idi, linkNekretnine } from './put'
import { Prvi, Zaglavlje } from './Prvi'
import { Posljednje } from './Posljednje'
import { Ekskluzivno } from './Ekskluzivno'
import { Znakovi } from './Brojke'
import { Budzet } from './Budzet'
import { Prodajete, Agentice, Recenzije, Pitanja, Podnozje } from './Sekcije'
import { naPripremu, otvori } from './pokret'

// Ponuda, stranica nekretnine i O nama se učitavaju tek kad zatrebaju, da početna ostane lagana.
const StranaPonuda = lazy(() => import('./StranaPonuda'))
// Kad je kod stranice nekretnine već tu, crta se odmah, da fotografija sa kartice ima u šta narasti.
let Nekretnina = null
const ucitajStranu = () => import('./StranaNekretnina').then((m) => { Nekretnina = m.default; return m })
const LijenaNekretnina = lazy(ucitajStranu)
naPripremu((id) => Promise.all([ucitajStranu(), ucitajKatalog(), ucitajNekretninu(id)]))
const StranaONama = lazy(() => import('./StranaONama'))
const StranaSacuvane = lazy(() => import('./StranaSacuvane'))
const Agencija = lazy(() => import('./Agencija'))   // pitanja posjetilaca i upis odgovora, samo za agenciju
// AI asistent stigne kad se stranica smiri, pa početna ostaje lagana. Ako njegov kod ne stigne, sajt radi i bez njega.
const Asistent = lazy(() => import('./Asistent').catch(() => ({ default: () => null })))
const ZA_ASISTENTA = { OSNOVA, linkNekretnine, slika, cijena, ucitajKatalog }
const NASLOV = 'Nekretnine Brčko: stanovi, kuće i zemljišta | Emporium'
const adresa = () => location.pathname + location.search
const useRaspored = typeof window === 'undefined' ? useEffect : useLayoutEffect
// Budžet uvijek pokazuje neki iznos, pa dok kupac ne izabere svoj, stoji ovaj.
const POLAZNO = { prodaja: poc.pocetak.c, najam: 500 }
const uBudzet = (f, p) => { const n = { ...f, ...p }; return { ...n, r: n.c ? 'skupo' : 'novo' } }

// Pretraga na prvom ekranu (t) i "Koliko možete platiti?" (f) dijele kupovinu ili najam, vrstu i najvišu cijenu:
// šta kupac izabere na jednom mjestu, stoji i na drugom. Polazni iznos budžeta nije njegov izbor, pa se ne prenosi.
function Pocetna() {
  const [k, setK] = useState(null)
  const [t, setT] = useState(POCETNI_FILTER)
  const [f, setF] = useState(() => uBudzet(POCETNI_FILTER, { c: POLAZNO.prodaja }))
  const treba = useCallback(() => { ucitajKatalog().then(setK, () => {}) }, [])
  const naPretragu = (p) => {
    treba()
    const n = izaberi(k, t, p, uPonudi)
    setT(n)
    if (p.a || p.v || 'c' in p || n.c !== t.c) setF(uBudzet(f, { a: n.a, v: n.v, ...(p.a && p.a !== t.a ? { c: POLAZNO[n.a] } : 'c' in p || n.c !== t.c ? { c: n.c } : {}) }))
  }
  const naBudzet = (p) => {
    treba()
    const nov = p.a && p.a !== f.a ? { ...p, c: POLAZNO[p.a], v: uPonudi(p.a, f.v) ? f.v : 'sve' } : p
    setF(uBudzet(f, nov))
    setT(izaberi(k, t, p, uPonudi))
  }
  const rez = useMemo(() => (k ? filtriraj(k, f) : null), [k, f])
  // Izbor se pamti u historiji: Nazad sa ponude ili nekretnine vrati isto.
  const prvi = useRef(true)
  useRaspored(() => { const s = history.state?.izbor; if (s) { treba(); setT(s.t); setF(s.f) } }, [treba])
  useEffect(() => { if (prvi.current) { prvi.current = false; return } history.replaceState({ ...history.state, izbor: { t, f } }, '') }, [t, f])
  useEffect(() => {
    document.title = NASLOV
    const h = window.requestIdleCallback ? requestIdleCallback(treba, { timeout: 2500 }) : setTimeout(treba, 1200)
    return () => (window.cancelIdleCallback ? cancelIdleCallback(h) : clearTimeout(h))
  }, [treba])
  return (
    <>
      <Prvi k={k} treba={treba} t={t} na={naPretragu} />
      <Posljednje k={k} treba={treba} />
      <Ekskluzivno />
      <Budzet f={f} na={naBudzet} rez={rez} k={k} />
      <Prodajete />
      <Agentice />
      <Recenzije />
      <Pitanja />
    </>
  )
}

const Nema = () => {
  useEffect(() => { document.title = 'Stranica ne postoji | Emporium Nekretnine' }, [])
  return <section className="nema"><h1>Ova stranica ne postoji</h1><p>Možda je nekretnina prodana ili je adresa pogrešno prepisana.</p><p className="red"><a className="dugme pun" href={`${OSNOVA}/nekretnine`}>Pogledajte ponudu</a><a className="dugme obris" href={`${OSNOVA}/`}>Početna</a></p></section>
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
  const Strana = Nekretnina || LijenaNekretnina
  const [miran, setMiran] = useState(false)
  const i = a.indexOf('?'), p = putanja(i < 0 ? a : a.slice(0, i)), search = i < 0 ? '' : a.slice(i)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    document.documentElement.classList.remove('ruta')   // duboki link je skriven dok se ne nacrta
    if (location.hash && kako() === 'prvi') document.getElementById(location.hash.slice(1))?.scrollIntoView()
    // Stari linkovi oglasa (#n-<id>) vode na stranicu nekretnine.
    const id = location.hash.match(/^#n-(\d+)$/)?.[1]
    if (id) idi(`${OSNOVA}/nekretnina/${id}`, { zamijeni: true })
    const klik = klikVeze(otvori)
    document.addEventListener('click', klik)
    return () => document.removeEventListener('click', klik)
  }, [])
  useEffect(() => { const h = setTimeout(() => setMiran(true), 1200); return () => clearTimeout(h) }, [])
  useRaspored(() => {
    const n = kako()
    if (n === 'zamjena') return
    if (n === 'nazad') return vrati(history.state?.y || 0)
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
    else if (n === 'novo') scrollTo(0, 0)
  }, [a])

  if (p.s === 'asistent') return <Suspense fallback={<div className="cekaj" />}><Agencija /></Suspense>
  return (
    <>
      <Znakovi />
      <a className="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
      <Zaglavlje strana={p.s} />
      <main id="sadrzaj">
        {p.s === 'pocetna' ? <Pocetna /> : (
          <Suspense fallback={<div className="cekaj" />}>
            {p.s === 'ponuda' ? <StranaPonuda search={search} /> : p.s === 'nekretnina' ? <Strana key={p.id} id={p.id} /> : p.s === 'o-nama' ? <StranaONama /> : p.s === 'sacuvane' ? <StranaSacuvane /> : <Nema />}
          </Suspense>
        )}
      </main>
      <Podnozje bezTrake={p.s === 'nekretnina'} />
      {miran && <Suspense fallback={null}><Asistent a={a} oglas={p.s === 'nekretnina' ? p.id : null} v={ZA_ASISTENTA} /></Suspense>}
    </>
  )
}
