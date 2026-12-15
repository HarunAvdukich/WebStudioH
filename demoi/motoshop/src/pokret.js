import { useEffect, useRef, useState } from 'react'

export const smanjeno = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Element dobije klasu "vidljivo" kad uđe u ekran (jednom). Bez pokreta je odmah vidljiv.
export function useVidljivo(opcije = { rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || smanjeno() || !('IntersectionObserver' in window)) { setV(true); return }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect() } }, opcije)
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return [ref, v]
}
