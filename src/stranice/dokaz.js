// Radovi za blok Dokaz, iz istog izvora kao stranica Radovi.
import * as radovi from './radovi.js'

const lista = Object.values(radovi).filter(Array.isArray).flat().filter((r) => r?.slug && r.citat && r.slika)
export const poSlugu = (slug) => lista.find((r) => r.slug === slug)
