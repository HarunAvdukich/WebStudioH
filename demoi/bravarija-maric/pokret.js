import { useEffect, useRef } from 'react'

export function useGlassMotion(hero, featured) {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup
    let generation = 0
    let played = false

    async function activate() {
      cleanup?.()
      const run = ++generation
      if (preference.matches) return

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (run !== generation) return

      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.matchMedia()
      context.add('(prefers-reduced-motion: no-preference)', () => {
        const scene = hero.current
        if (!played && document.documentElement.scrollTop < scene.offsetHeight * 0.25) {
          played = true
          const panels = scene.querySelectorAll('.pane')
          const picture = scene.querySelector('.hero-photo')
          gsap.timeline({ defaults: { ease: 'power3.inOut' } })
            .set(panels, { visibility: 'visible' })
            .fromTo(panels, { xPercent: 0 }, { xPercent: (index) => index ? 105 : -105, duration: 1.2 }, 0.08)
            .fromTo(picture, { scale: 1.045 }, { scale: 1, duration: 1.25 }, 0)
            .set(panels, { visibility: 'hidden' })
        }
      })
      context.add('(min-width: 820px) and (prefers-reduced-motion: no-preference)', () => {
        const picture = featured.current.querySelector('.lead-photo img')
        gsap.fromTo(picture, { yPercent: -3 }, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: featured.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
      })
      cleanup = () => context.revert()
    }

    preference.addEventListener('change', activate)
    activate()
    return () => {
      generation++
      preference.removeEventListener('change', activate)
      cleanup?.()
    }
  }, [hero, featured])
}
export function useSceneMotion(photo, id) {
  const previous = useRef(id)
  useEffect(() => {
    if (previous.current === id) return
    previous.current = id
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const image = photo.current
    let cancelled = false
    let tween
    import('gsap').then(({ gsap }) => {
      if (cancelled) return
      tween = gsap.fromTo(image, { opacity: 0.76, scale: 1.035 }, {
        opacity: 1,
        scale: 1,
        duration: 0.52,
        ease: 'power2.out',
      })
    })

    return () => {
      cancelled = true
      tween?.revert()
    }
  }, [photo, id])
}