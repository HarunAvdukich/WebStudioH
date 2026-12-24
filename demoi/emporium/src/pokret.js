// Pokret samo kad ga kupac izazove: klik na oglas, listanje fotografija, promjena filtera. Ništa ne kreće na skrol,
// i ništa se ne otkriva iz praznog: oglas je uvijek tu, cijeli.
import { flushSync } from 'react-dom'
import { idi, putanja } from './put'

export const mirno = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Promjena filtera: kartica koja ostaje pređe na novo mjesto, nova se pojavi, a ništa ne skoči.
// Prije promjene se zapamti gdje šta stoji (snimi), a poslije nacrtanog se pomjeri odatle (presloz).
export function snimi(mreza) {
  const m = new Map()
  if (mreza && !mirno()) for (const e of mreza.children) {
    const r = e.getBoundingClientRect()
    if (r.bottom > 0 && r.top < innerHeight) m.set(e.dataset.id, r)
  }
  return m
}
export function presloz(mreza, bilo) {
  if (!mreza || !bilo || mirno()) return
  for (const e of mreza.children) {
    const r = e.getBoundingClientRect(), s = bilo.get(e.dataset.id)
    if (r.bottom < 0 || r.top > innerHeight) continue
    if (!s) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' })
    else if (s.left !== r.left || s.top !== r.top) e.animate([{ transform: `translate(${s.left - r.left}px,${s.top - r.top}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.77,0,.175,1)' })
  }
}

// Klik na oglas: njegova fotografija naraste u veliku fotografiju na stranici nekretnine (View Transitions).
// Gdje to preglednik nema, ili uz smanjene pokrete, stranica se samo otvori.
let pripremi = () => Promise.resolve()
export const naPripremu = (f) => { pripremi = f }
export const spremi = (id) => pripremi(id).catch(() => {})
export async function otvori(href, veza) {
  const p = putanja(new URL(href, location.href).pathname), foto = p.s === 'nekretnina' && veza?.closest('[data-foto]')?.querySelector('.film')
  if (!foto || !document.startViewTransition || mirno()) return idi(href)
  await Promise.race([spremi(p.id), new Promise((r) => setTimeout(r, 400))])
  foto.style.viewTransitionName = 'foto'
  const cilj = () => document.querySelector('.film-n .prva')
  const t = document.startViewTransition(() => {
    foto.style.viewTransitionName = ''
    flushSync(() => idi(href))
    if (cilj()) cilj().style.viewTransitionName = 'foto'
  })
  t.finished.finally(() => { if (cilj()) cilj().style.viewTransitionName = '' })
  t.ready.catch(() => {})
}
