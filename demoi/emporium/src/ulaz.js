// Pokreti pri ulasku na ekran: kosi rez krova (iz znaka agencije) otkrije sliku. Osnovno stanje je uvijek gotov izgled,
// pa bez JavaScripta i uz smanjene pokrete sve stoji na mjestu. Element se samo označi: ref={ulaz} data-ulaz="krov" data-k="0".
const OUT = 'cubic-bezier(.23,1,.32,1)'
export const mirno = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const DOLJE = 'polygon(0 112%,100% 100%,100% 100%,0 112%)', CIJELA = 'polygon(0 0,100% -12%,100% 100%,0 100%)'
const pusti = (e, kadrovi, duration, delay = 0, easing = OUT) => e.animate(kadrovi, { duration, delay, easing, fill: 'backwards' })
export const krov = (e, delay = 0, duration = 900) => { if (e && !mirno()) pusti(e, [{ clipPath: DOLJE }, { clipPath: CIJELA }], duration, delay) }
export const izroni = (e) => { if (e && !mirno()) pusti(e, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 480, 180) }
// Okvir na zidu se zanjiše kad dobije novu sliku.
export function njihaj(e, delay = 0) {
  if (!e || mirno()) return
  krov(e.querySelector('[data-nova]'), delay, 800)
  pusti(e, ['0', '-2.2deg', '1.5deg', '-.7deg', '0'].map((r) => ({ transform: `rotate(${r})` })), 1300, delay, 'ease-in-out')
}

const VRSTE = {
  krov: (e, k) => krov(e, (k % 3) * 80 + 60),
  krovd: (e) => pusti(e, [{ clipPath: DOLJE }, { clipPath: 'polygon(0 14%,100% 0,100% 100%,0 100%)' }], 1000, 80),
  agent: (e, k) => pusti(e, [{ clipPath: 'polygon(0 100%,100% 96%,100% 100%,0 100%)' }, {}], 900, k * 90),
  // Ekskluzivne: svaki stub naraste od poda do svoje visine.
  stub: (e, k) => {
    const c = getComputedStyle(e).clipPath.match(/[\d.]+(?=%|px)/g)
    if (c) pusti(e, [{ clipPath: `polygon(${c[0]}% 104%,${c[2]}% 100%,${c[4]}% 100%,${c[6]}% 100%)` }, {}], 900, k * 85)
  },
  graf: (e) => pusti(e, [{ clipPath: 'polygon(0 100%,100% 130%,100% 130%,0 100%)' }, { clipPath: 'polygon(0 -30%,100% 0,100% 100%,0 100%)' }], 1300),
}

// Što je već nacrtano u HTML-u i vidi se pri učitavanju, ne pokreće se ponovo.
const vidjeni = new WeakSet(), izHtmla = new WeakSet()
let io, ozivljava = false
export const ozivljavanje = (da) => { ozivljava = da }
const gledaj = () => (io ||= new IntersectionObserver((l) => l.forEach(({ target: e, isIntersecting }) => {
  if (isIntersecting) { io.unobserve(e); if (!izHtmla.has(e) && !mirno()) VRSTE[e.dataset.ulaz]?.(e, +e.dataset.k || 0) }
  izHtmla.delete(e)
})))
export const ulaz = (e) => {
  if (!e || vidjeni.has(e)) return
  vidjeni.add(e)
  if (ozivljava) izHtmla.add(e)
  gledaj().observe(e)
}
