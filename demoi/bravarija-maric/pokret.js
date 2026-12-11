import { useEffect, useRef } from 'react'

const reducedMotion = '(prefers-reduced-motion: reduce)'

function useMotion(setup, dependencies) {
  useEffect(() => {
    const preference = window.matchMedia(reducedMotion)
    let generation = 0
    let revert

    async function start() {
      const run = ++generation
      revert?.()
      revert = undefined
      if (preference.matches) return

      const { gsap } = await import('gsap')
      if (run !== generation) return
      const cleanup = await setup(gsap, () => run === generation)
      if (run === generation) revert = cleanup
      else cleanup?.()
    }

    function restart() {
      start().catch(() => {
        // The unanimated photos and controls are available without GSAP.
      })
    }

    preference.addEventListener('change', restart)
    restart()
    return () => {
      generation++
      preference.removeEventListener('change', restart)
      revert?.()
    }
  }, dependencies)
}

export function useHeroOpening(hero, replay) {
  const played = useRef(false)
  const lastReplay = useRef(0)

  useMotion((gsap) => {
    const root = hero.current
    const requested = replay !== lastReplay.current
    if (!requested && (played.current || window.scrollY > root.offsetHeight * 0.22)) return
    played.current = true
    lastReplay.current = replay

    const context = gsap.context(() => {
      const panes = root.querySelectorAll('.pane')
      const reflections = root.querySelectorAll('.pane-light')
      const frame = root.querySelector('.glass')
      const image = root.querySelector('.hero-photo:not(.is-previous)')
      const captions = root.querySelectorAll('[data-hero-entry]')

      const sequence = gsap.timeline({ defaults: { ease: 'power3.inOut' } })
      sequence.set(frame, { visibility: 'visible' })
        .fromTo(panes, { xPercent: 0 }, { xPercent: (index) => index ? 105 : -105, duration: 1.28 }, 0.36)
        .fromTo(reflections, { xPercent: -125, opacity: 0.32 }, { xPercent: 185, opacity: 0.87, duration: 1.32 }, 0.05)
        .fromTo(image, { scale: 1.14 }, { scale: 1, duration: 1.63, ease: 'power2.out' }, 0.11)
        .set(frame, { visibility: 'hidden' })

      if (!requested) {
        sequence.fromTo(captions, { y: 16, opacity: 0.36 }, {
          y: 0, opacity: 1, stagger: 0.105, duration: 0.57, ease: 'power3.out',
        }, 0.38)
      }
    }, root)

    return () => context.revert()
  }, [hero, replay])
}

export function usePortfolioMotion(main, featured) {
  useMotion(async (gsap, isCurrent) => {
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    if (!isCurrent()) return
    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      const lead = featured.current.querySelector('.lead-photo img')
      gsap.fromTo(lead, { yPercent: -5 }, {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: featured.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      })

      for (const frame of main.current.querySelectorAll('[data-photo-entrance]')) {
        const picture = frame.querySelector('img')
        gsap.fromTo(picture, { clipPath: 'inset(0 0 12% 0)', scale: 1.09 }, {
          clipPath: 'inset(0 0 0 0)', scale: 1, duration: 0.75, ease: 'power3.out',
          scrollTrigger: { trigger: frame, start: 'top 93%', once: true },
          immediateRender: false,
        })
      }

      gsap.to('.reading-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.25 },
      })
    })

    return () => context.revert()
  }, [main, featured])
}
