import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import '@fontsource-variable/urbanist'
import './components/okvir/okvir.css'
import Zaglavlje from './components/okvir/Zaglavlje.jsx'
import Podnozje from './components/okvir/Podnozje.jsx'
import Zavjesa from './components/okvir/Zavjesa.jsx'
import TrakaTelefon from './components/okvir/TrakaTelefon.jsx'
import DugmePoruka from './components/okvir/DugmePoruka.jsx'
import NazadNaVrh from './components/okvir/NazadNaVrh.jsx'
import Pristanak from './components/okvir/Pristanak.jsx'
import IzborKanala from './components/okvir/IzborKanala.jsx'
import Tost from './components/okvir/Tost.jsx'
import JsonLd from './components/JsonLd.jsx'
import { pokreniPokrete } from './lib/pokreti/pokretac.js'
import './lib/pokreti/pokreti.css'
import { pratiNaslovKartice } from './lib/naslovKartice.js'
import { naslovKartice } from './okvir.js'
import { useGlatkiSkrol } from './lib/glatkiSkrol.js'
import { pokreniStatistiku } from './lib/statistika.js'

export default function App() {
  const { pathname } = useLocation()
  // Početna je na bosanskom i engleskom; okvir je isti kao na ostalim stranicama.
  const naslovna = pathname === '/' || pathname === '/en' || pathname === '/en/'
  const engleski = pathname === '/en' || pathname.startsWith('/en/')
  // Evidencija rada (/sati) je alat za klijenta: bez okvira, statistike i naslova koji zove nazad.
  const bezOkvira = pathname === '/sati' || pathname === '/sati/'

  // Statistika bez kolačića (Umami), samo na hunar.ba; učita se poslije stranice.
  useEffect(() => {
    if (!bezOkvira) pokreniStatistiku()
  }, [])

  // Male animacije (data-pokret) poslije svake promjene stranice.
  useEffect(() => pokreniPokrete(document), [pathname])
  // Naslov kartice poziva nazad kad posjetilac ode na drugu karticu.
  useEffect(
    () => (bezOkvira ? undefined : pratiNaslovKartice(document, engleski ? naslovKartice.en : naslovKartice.bs)),
    [engleski, bezOkvira],
  )
  // Glatki skrol na svim stranicama osim početne i evidencije rada.
  useGlatkiSkrol(!naslovna && !bezOkvira)

  // Vlastiti kursor samo za miš; kod se učita tek na prvi pokret miša.
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let ugasi
    let gotovo = false
    const prvi = (e) => {
      if (e.pointerType !== 'mouse') return
      window.removeEventListener('pointermove', prvi)
      import('./lib/kursor.js').then(({ pokreniKursor }) => {
        if (!gotovo) ugasi = pokreniKursor(e)
      })
    }
    window.addEventListener('pointermove', prvi, { passive: true })
    return () => {
      gotovo = true
      window.removeEventListener('pointermove', prvi)
      ugasi?.()
    }
  }, [])

  if (bezOkvira) {
    return (
      <div className="page page--sati">
        <JsonLd />
        <main>
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className={naslovna ? 'page page--naslovna' : 'page'}>
      <JsonLd />
      <ScrollToTop />
      <Zaglavlje />
      <main>
        <Outlet />
      </main>
      <Podnozje />
      <TrakaTelefon />
      <DugmePoruka />
      <NazadNaVrh />
      <Pristanak />
      <IzborKanala />
      <Tost />
      <Zavjesa />
    </div>
  )
}
