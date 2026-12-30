import { useEffect, useRef } from 'react'

// Kartice radova i ponuda, i sve s data-naginji="stepeni", blago se naginju prema mišu. Samo uz pravi miš i kad posjetilac
// nije tražio manje kretanja; na telefonu stoji mirno.
export function useNagib() {
  const korijen = useRef(null)
  useEffect(() => {
    const k = korijen.current
    if (!k || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let zadnji = null
    const smiri = () => {
      if (!zadnji) return
      zadnji.style.removeProperty('--rx')
      zadnji.style.removeProperty('--ry')
      zadnji = null
    }
    const pomjeri = (e) => {
      const el = e.target.closest?.('[data-naginji],.rad,.pon')
      if (el !== zadnji) smiri()
      if (!el) return
      zadnji = el
      const b = el.getBoundingClientRect()
      const jacina = Number(el.dataset.naginji || (el.classList.contains('rad') ? 4 : 8))
      el.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * jacina).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * jacina).toFixed(2)}deg`)
    }
    k.addEventListener('pointermove', pomjeri)
    k.addEventListener('pointerleave', smiri)
    return () => {
      k.removeEventListener('pointermove', pomjeri)
      k.removeEventListener('pointerleave', smiri)
    }
  }, [])
  return korijen
}
