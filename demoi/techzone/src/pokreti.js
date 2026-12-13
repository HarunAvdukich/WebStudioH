// Pokreti: izranjanje pri skrolu, brojanje, prelaz među stranicama i "let" artikla u korpu.
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export const manjePokreta = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Element dobije klasu "vidljivo" kad uđe u ekran. data-u="" na elementu ili roditelju sa djecom [data-u].
let posmatrac
function uzmiPosmatraca() {
  return (posmatrac ||= new IntersectionObserver((z) => {
    for (const e of z) if (e.isIntersecting) { e.target.classList.add('vidljivo'); posmatrac.unobserve(e.target) }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }))
}
export function useIzranjanje(zavisnosti = []) {
  const ref = useRef(null)
  useEffect(() => {
    const korijen = ref.current
    if (!korijen) return
    const p = uzmiPosmatraca()
    const sve = [...korijen.querySelectorAll('[data-u]:not(.vidljivo)'), ...(korijen.matches?.('[data-u]') ? [korijen] : [])]
    if (manjePokreta()) { sve.forEach((e) => e.classList.add('vidljivo')); return }
    sve.forEach((e) => p.observe(e))
  }, zavisnosti)
  return ref
}

// Brojač do ciljne vrijednosti kad uđe u ekran
export function useBroji(cilj, trajanje = 1400) {
  const ref = useRef(null)
  const [v, setV] = useState(manjePokreta() ? cilj : 0)
  useEffect(() => {
    if (manjePokreta()) { setV(cilj); return }
    const el = ref.current
    if (!el) return
    let raf
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      o.disconnect()
      const t0 = performance.now()
      const korak = (t) => {
        const p = Math.min(1, (t - t0) / trajanje)
        setV(Math.round(cilj * (1 - Math.pow(1 - p, 4))))
        if (p < 1) raf = requestAnimationFrame(korak)
      }
      raf = requestAnimationFrame(korak)
    }, { threshold: 0.4 })
    o.observe(el)
    return () => { o.disconnect(); cancelAnimationFrame(raf) }
  }, [cilj, trajanje])
  return [ref, v]
}

// Prelaz među stranicama (View Transitions): artikal koji se klikne "leti" u svoju stranicu.
export function prijelaz(navigate, odrediste, slikaEl) {
  if (!document.startViewTransition || manjePokreta()) { navigate(odrediste); return }
  if (slikaEl) slikaEl.style.viewTransitionName = 'artikal-slika'
  const t = document.startViewTransition(() => { flushSync(() => navigate(odrediste)) })
  t.finished.finally(() => { if (slikaEl) slikaEl.style.viewTransitionName = '' })
}

// Slika artikla leti lukom do ikone korpe
export function letUKorpu(izvor, cilj) {
  if (!izvor || !cilj || manjePokreta()) return Promise.resolve()
  const a = izvor.getBoundingClientRect(), b = cilj.getBoundingClientRect()
  const klon = izvor.cloneNode(true)
  const s = Math.min(a.width, a.height, 160)
  Object.assign(klon.style, { position: 'fixed', left: a.left + a.width / 2 - s / 2 + 'px', top: a.top + a.height / 2 - s / 2 + 'px', width: s + 'px', height: s + 'px', objectFit: 'contain', zIndex: 200, pointerEvents: 'none', borderRadius: '14px', background: '#fff', boxShadow: '0 18px 50px rgba(10,20,36,.3)', margin: 0, transition: 'none' })
  document.body.appendChild(klon)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
  const an = klon.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1, offset: 0 },
    { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(.62)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.4, offset: 1 },
  ], { duration: 640, easing: 'cubic-bezier(.5,0,.2,1)' })
  return an.finished.then(() => klon.remove(), () => klon.remove())
}

// Glatko mijenja broj (npr. ukupni iznos korpe)
export function useTween(cilj, trajanje = 450) {
  const [v, setV] = useState(cilj)
  const od = useRef(cilj)
  useEffect(() => {
    if (manjePokreta()) { setV(cilj); od.current = cilj; return }
    const a = od.current, t0 = performance.now()
    let raf
    const korak = (t) => {
      const p = Math.min(1, (t - t0) / trajanje)
      const x = a + (cilj - a) * (1 - Math.pow(1 - p, 3))
      setV(x); od.current = x
      if (p < 1) raf = requestAnimationFrame(korak)
    }
    raf = requestAnimationFrame(korak)
    return () => cancelAnimationFrame(raf)
  }, [cilj, trajanje])
  return Math.round(v)
}
