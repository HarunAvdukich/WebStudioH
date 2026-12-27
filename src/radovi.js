import { marked } from 'marked'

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
