import { marked } from 'marked'
import { oglasiMrt } from './brojke.js'
import { formatBroj } from './lib/pokreti/racun.js'

// Duga priča studije slučaja: src/content/radovi/<slug>.md (bosanski) i <slug>.en.md
// (engleski), učitano pri gradnji.
const files = import.meta.glob('./content/radovi/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const price = Object.fromEntries(
  Object.entries(files).map(([path, raw]) => [path.split('/').pop().replace(/\.md$/, ''), raw.trim()]),
)

// Priča u dijelovima: prvi (šta je trebalo) stoji kao uvod, ostali se otvaraju na dodir, a česta
// pitanja su zadnji dio (h3 su pitanja). Sve je u HTML-u i prije otvaranja.
const naDijelove = (md, oznaka) =>
  md
    .split(new RegExp(`^${oznaka} `, 'm'))
    .slice(1)
    .map((d) => {
      const kraj = d.indexOf('\n')
      return { naslov: d.slice(0, kraj).trim(), md: d.slice(kraj).trim() }
    })
const zaListu = (d) => ({ p: d.naslov, blok: marked.parse(d.md) })

export function pricaRada(slug, jezik = 'bs') {
  const raw = price[jezik === 'en' ? `${slug}.en` : slug]
  if (!raw) return null
  const [uvod, ...ostalo] = naDijelove(raw, '##')
  const pitanja = ostalo.pop()
  return {
    uvod: { naslov: uvod.naslov, html: marked.parse(uvod.md) },
    dijelovi: ostalo.map(zaListu),
    pitanja: { naslov: pitanja.naslov, lista: naDijelove(pitanja.md, '###').map(zaListu) },
  }
}

// Prvi ekran studije: brojke iz radovi.js, sa najjačom naprijed. `prva` je njen redni broj, a
// `uvod`, `izvor` i `jos` stoje samo gdje rad ima dokaz koji kupac može sam provjeriti.
const VRH = {
  mrt: {
    prva: 1,
    bs: {
      uvod: 'Motor Remont Trade iz Brčkog prodaje alate, mašine i vrtnu opremu. Cijenu i zalihu mijenjaju samo u web shopu, a OLX oglasi ih preuzmu sami.',
      izvor: { put: oglasiMrt().o.izvor, tekst: 'Provjerite na OLX-u' },
      jos: { broj: '14 s', opis: 'od nove cijene u shopu do OLX oglasa', datum: 'test 6. 10. 2026', put: '/olx', tekst: 'Pogledajte snimak' },
    },
    en: {
      uvod: 'Motor Remont Trade from Brčko sells tools, machines and garden equipment. They change prices and stock only in the online store, and the OLX listings follow by themselves.',
      izvor: { put: oglasiMrt().o.izvor, tekst: 'Check it on OLX' },
      jos: { broj: '14 s', opis: 'from a new price in the store to the OLX listing', datum: 'tested 6 Oct 2026' },
    },
  },
}

export function vrhRada(r, jezik = 'bs') {
  const v = VRH[r.slug]
  const t = v?.[jezik] || {}
  const brojke = (r.brojke || []).map((b) => ({ broj: `${formatBroj(b.do, jezik)}${b.poslije || ''}`, opis: b.opis, datum: b.datum }))
  if (v) brojke.unshift(...brojke.splice(v.prva, 1))
  if (t.izvor) brojke[0] = { ...brojke[0], ...t.izvor }
  if (t.jos) brojke.splice(2, 1, t.jos)
  return { uvod: t.uvod || r.uvod, brojke: brojke.slice(0, 3) }
}
