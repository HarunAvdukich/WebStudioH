import { useEffect, useRef, useState } from 'react'

// Živi dijelovi početne idu korak po korak, polako, samo dok se vide na ekranu.
// Klik skoči na korak i odatle se nastavlja. Uz smanjeno kretanje ništa se ne pomjera samo.
export function useKoraci(broj, ms, mirniKorak = 0) {
  const ref = useRef(null)
  const [k, setK] = useState(0)
  const [vidi, setVidi] = useState(false)
  const [mirno, setMirno] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMirno(true)
      setK(mirniKorak)
    }
    if (!ref.current) return
    const o = new IntersectionObserver(([e]) => setVidi(e.isIntersecting), { threshold: 0.3 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [mirniKorak])
  const ide = vidi && !mirno
  useEffect(() => {
    if (!ide) return
    const s = setTimeout(() => setK((x) => (x + 1) % broj), ms)
    return () => clearTimeout(s)
  }, [k, ide, broj, ms])
  return { ref, k, setK, ide }
}
