import { useEffect, useState } from 'react'
import { useOkvir } from '../../lib/useOkvir.js'

// Na računaru stalno stoji dolje desno. Skloni se kad na ekranu već postoji isti kontakt:
// dugme na prvom ekranu početne ili podnožje.
export default function DugmePoruka() {
  const { whatsappLink, okvir } = useOkvir()
  const [sklonjeno, setSklonjeno] = useState(true)

  useEffect(() => {
    const provjeri = () => {
      const podnozje = document.querySelector('.ok-podnozje')
      const naVrhu = document.querySelector('.h .hero .akcije')
      setSklonjeno(
        (!!naVrhu && naVrhu.getBoundingClientRect().bottom > 0) ||
        (!!podnozje && podnozje.getBoundingClientRect().top < window.innerHeight - 40),
      )
    }
    provjeri()
    window.addEventListener('scroll', provjeri, { passive: true })
    window.addEventListener('resize', provjeri)
    return () => {
      window.removeEventListener('scroll', provjeri)
      window.removeEventListener('resize', provjeri)
    }
  })

  return (
    <a className={sklonjeno ? 'ok-poruka je-sklonjena' : 'ok-poruka'} href={whatsappLink} target="_blank" rel="noopener">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
      </svg>
      {okvir.poruka}
    </a>
  )
}
