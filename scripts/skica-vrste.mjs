// Iz src/skicaVrste.js napiše public/demoskica-vrste.js, da puni šablon skice
// (public/demoskica.html, statičan) ima iste boje, tekst i usluge kao kartica na početnoj.
// Radi prije svake gradnje; test tests/skica-vrste.test.mjs pazi da je fajl svjež.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { skicaVrste } from '../src/skicaVrste.js'
import { skicaPoslovi } from '../src/skicaPoslovi.js'

export const FAJL = fileURLToPath(new URL('../public/demoskica-vrste.js', import.meta.url))

export function ispisi() {
  const vrste = Object.fromEntries(
    skicaVrste.map(({ id, ime, kratko, izbor, ...v }) => [id, { ...v, usluge: v.usluge.map(([naziv, cijena, trajanje]) => ({ naziv, cijena, trajanje })) }]),
  )
  return `// Generisano: scripts/skica-vrste.mjs iz src/skicaVrste.js (ne mijenjati ručno)\nwindow.DEMOSKICA_VRSTE = ${JSON.stringify(vrste, null, 1)}\nwindow.DEMOSKICA_POSLOVI = ${JSON.stringify(skicaPoslovi.filter((p) => p.usluge), null, 1)}\n`
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeFileSync(FAJL, ispisi())
  console.log(`[skica-vrste] public/demoskica-vrste.js: ${skicaVrste.length} vrsta`)
}
