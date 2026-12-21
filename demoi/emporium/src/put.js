// Mali usmjerivač bez biblioteke: tri stranice, History API i dugme Nazad u pregledniku.
// Bez uvoza, da ga provjeri i tests/emporium.test.mjs.
export const OSNOVA = '/demo-emporium'

// /demo-emporium/ (i index.html), /demo-emporium/nekretnine?..., /demo-emporium/nekretnina/<id>
export function putanja(p) {
  const t = p.replace(/\/+$/, '').slice(OSNOVA.length)
  if (!p.startsWith(OSNOVA) || t === '' || t === '/index.html') return { s: 'pocetna' }
  if (t === '/nekretnine') return { s: 'ponuda' }
  const m = t.match(/^\/nekretnina\/(\d+)$/)
  return m ? { s: 'nekretnina', id: +m[1] } : { s: 'nema' }
}

export const linkNekretnine = (x) => `${OSNOVA}/nekretnina/${x.id}`

// Prijedlog prvog ekrana za vlasnika: ?prvi=a|b|c na početnoj. Bez parametra je sadašnji izgled.
// Bira se jednom pri učitavanju i ostaje dok kupac šeta po skici; veze na početnu ga nose dalje.
export const PRIJEDLOG = typeof location === 'undefined' ? '' : (location.search.match(/[?&]prvi=([abc])\b/) || [])[1] || ''
export const doma = (hash = '') => `${OSNOVA}/${PRIJEDLOG ? `?prvi=${PRIJEDLOG}` : ''}${hash}`

// nacin: 'prvi' (učitavanje), 'novo' (link), 'zamjena' (filter u istoj stranici) ili 'nazad' (Nazad, Naprijed).
let nacin = 'prvi'
export const kako = () => nacin
const slusaoci = new Set()
const javi = () => slusaoci.forEach((f) => f())
const pop = () => { nacin = 'nazad'; javi() }
export const pratiPut = (f) => {
  if (!slusaoci.size) addEventListener('popstate', pop)
  slusaoci.add(f)
  return () => { slusaoci.delete(f); if (!slusaoci.size) removeEventListener('popstate', pop) }
}

// Prije odlaska se upamti gdje je kupac stao, da ga Nazad vrati na isto mjesto.
export function idi(href, { zamijeni = false, stanje = {} } = {}) {
  nacin = zamijeni ? 'zamjena' : 'novo'
  if (zamijeni) history.replaceState({ ...history.state, ...stanje }, '', href)
  else {
    history.replaceState({ ...history.state, y: scrollY }, '', location.href)
    history.pushState({ ...stanje, od: location.pathname + location.search }, '', href)
  }
  javi()
}

// Klik na unutrašnji link ide kroz usmjerivač; s Ctrl, Cmd ili Shift otvara novu karticu kao i inače.
export function klikVeze(e) {
  const a = e.target.closest?.('a[href]')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return
  const u = new URL(a.href, location.href)
  if (u.origin !== location.origin || !u.pathname.startsWith(OSNOVA) || /\.\w+$/.test(u.pathname.replace(/index\.html$/, ''))) return
  e.preventDefault()
  const ista = u.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '') && u.search === location.search
  if (ista && u.hash) { history.replaceState(history.state, '', u.hash); document.getElementById(u.hash.slice(1))?.scrollIntoView(); return }
  idi(u.pathname + u.search + u.hash)
}
