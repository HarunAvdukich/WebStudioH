import { useEffect, useState } from 'react'
import { useOkvir } from '../../lib/useOkvir.js'
import { procitano, smjerZaglavlja, vidljivVrh } from '../../lib/pokreti/racun.js'
import { naVrh } from '../../lib/glatkiSkrol.js'

// Dugme za vrh na dugim stranicama. Prsten oko njega pokazuje koliko je pročitano. Kad se vidi
// podnožje, skloni se, da ne prekrije njegove linkove (tamo je "Nazad na vrh" u redu na dnu).
// Na telefonu se pokaže tek kad posjetilac krene nazad gore, da ne stoji preko teksta.
export default function NazadNaVrh() {
  const { okvir } = useOkvir()
  const [stanje, setStanje] = useState({ vidljiv: false, p: 0 })

  useEffect(() => {
    const telefon = window.matchMedia('(max-width: 760px)')
    let prije = window.scrollY
    let gore = false
    const naSkrol = () => {
      const y = window.scrollY
      const s = smjerZaglavlja(prije, y)
      prije = y
      if (s) gore = s === 'vidi'
      const ekran = window.innerHeight
      const visina = document.documentElement.scrollHeight
      const podnozje = document.querySelector('.ok-podnozje')?.offsetHeight ?? 0
      const vidljiv = vidljivVrh(y, visina, ekran, podnozje) && (gore || !telefon.matches)
      const p = procitano(y, visina, ekran)
      setStanje((s) => (s.vidljiv === vidljiv && Math.abs(s.p - p) < 0.005 ? s : { vidljiv, p }))
    }
    naSkrol()
    window.addEventListener('scroll', naSkrol, { passive: true })
    return () => window.removeEventListener('scroll', naSkrol)
  }, [])

  return (
    <button
      type="button"
      className={`ok-vrh${stanje.vidljiv ? ' je-vidljiv' : ''}`}
      onClick={naVrh}
      aria-label={okvir.nazadNaVrh}
      tabIndex={stanje.vidljiv ? 0 : -1}
    >
      <svg className="ok-vrh__prsten" viewBox="0 0 58 58" aria-hidden="true">
        <circle className="bg" cx="29" cy="29" r="26" />
        <circle className="pr" cx="29" cy="29" r="26" pathLength="1" style={{ strokeDashoffset: 1 - stanje.p }} />
      </svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}
