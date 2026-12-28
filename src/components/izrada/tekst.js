import { marked } from 'marked'

// Tekst usluge iz src/content/usluge/<put>.md, u dijelovima: svaki `##` je red koji se otvara na
// dodir, a prvi citat (`> ...`) ispod naslova je kratka rečenica koja se vidi i dok je zatvoren.
// Zadnji (ili jedini) dio su "Česta pitanja" (`###` je pitanje). Sve je u HTML-u već pri gradnji.
const izvori = import.meta.glob('../../content/usluge/*.md', { eager: true, query: '?raw', import: 'default' })

const naDijelove = (md, oznaka) =>
  md
    .split(new RegExp(`^${oznaka} `, 'm'))
    .slice(1)
    .map((d) => {
      const kraj = d.indexOf('\n')
      return { naslov: d.slice(0, kraj).trim(), md: d.slice(kraj).trim() }
    })

export function tekstUsluge(put) {
  const raw = Object.entries(izvori).find(([p]) => p.endsWith(`${put}.md`))[1].replace(/\r\n/g, '\n')
  const dijelovi = naDijelove(raw, '##')
  const pitanja = dijelovi.pop()
  return {
    dijelovi: dijelovi.map(({ naslov, md }) => {
      const [, kratko = '', ostatak = md] = md.match(/^> (.+)\n+([\s\S]*)$/) || []
      return { naslov, kratko, html: marked.parse(ostatak) }
    }),
    pitanja: naDijelove(pitanja.md, '###').map((d) => ({ p: d.naslov, blok: marked.parse(d.md) })),
    // Isti tekst za FAQPage (src/lib/pitanja.js čita HTML).
    html: marked.parse(`## ${pitanja.naslov}\n\n${pitanja.md}`),
  }
}
