import { marked } from 'marked'
import { pitanjaIz } from './lib/pitanja.js'
import { saCrtezima } from './components/savjeti/crtezi.js'

// Load all markdown posts at build time (works in dev + SSG).
const files = import.meta.glob('./content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

// Minimal front-matter parser (key: "value" lines between --- fences).
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
    data[key] = val
  }
  return { data, body: match[2] }
}

marked.setOptions({ mangle: false, headerIds: false })

const idOd = (tekst) =>
  tekst
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'dj')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// Naslovi dijelova (h2) dobiju id (za oznaku dijela i link) i izranjaju (data-pokret).
function naslovi(html) {
  const lista = []
  const sa = html.replace(/<h2>(.*?)<\/h2>/g, (m, t) => {
    const tekst = t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    const id = idOd(tekst)
    lista.push({ id, tekst })
    return `<h2 id="${id}" data-pokret="izroni">${t}</h2>`
  })
  return { html: sa, naslovi: lista }
}

// Iznos ne smije ostati prelomljen ("1.799" pa "KM" u novom redu).
const iznosi = (t) => t.replace(/(\d) KM/g, '$1\u00a0KM')

// Tabela na telefonu: kad je u ćeliji cijela rečenica (ili ima više od tri kolone), redovi se
// slože jedan ispod drugog, a ime kolone stoji uz podatak (data-n, vidi savjeti.css).
function tabele(html) {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (m, u) => {
    const kolone = [...u.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => x[1].replace(/<[^>]+>/g, '').trim())
    const najduza = Math.max(...[...u.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((x) => x[1].replace(/<[^>]+>/g, '').length))
    const tijelo = u.replace(/<tr>([\s\S]*?)<\/tr>/g, (r, celije) => {
      let i = 0
      return `<tr>${celije.replace(/<td/g, () => `<td data-n="${(kolone[i++] || '').replace(/"/g, '&quot;')}"`)}</tr>`
    })
    return `<table${najduza > 45 || kolone.length > 3 ? ' class="je-slog"' : ''}>${tijelo}</table>`
  })
}

// "Česta pitanja" na kraju članka: harmonika, ista kao na ostalim stranicama. Odgovor je u HTML-u.
function harmonika(html) {
  return html.replace(/(<h2[^>]*>\s*Česta pitanja\s*<\/h2>)([\s\S]*?)(?=<h2|$)/, (m, h2, dio) => {
    const stavke = [...dio.matchAll(/<h3[^>]*>(.*?)<\/h3>([\s\S]*?)(?=<h3|$)/g)]
    if (!stavke.length) return m
    return `${h2}<div class="cp">${stavke.map((x) => `<details class="cp__p"><summary><h3>${x[1]}</h3><i class="cp__plus" aria-hidden="true"></i></summary><div class="cp__o">${x[2].trim()}</div></details>`).join('')}</div>`
  })
}

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '')
    const { data, body } = parseFrontmatter(raw)
    // Vrijeme čitanja iz broja riječi (oko 200 u minuti), da ne zastari kad se tekst dopuni.
    const rijeci = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
    const html = marked.parse(body.trim())
    return {
      slug,
      title: data.title || slug,
      // Kraći naslov za <title> kad je naslov članka predug za rezultate pretrage.
      seoTitle: data.seoTitle || '',
      date: data.date || '',
      // Datum zadnje dopune; ide u dateModified i u zaglavlje članka.
      updated: data.updated || '',
      excerpt: data.excerpt || '',
      // Kratki odgovor na vrhu članka: 3 do 4 reda, u front matteru razdvojena sa " | ".
      ukratko: iznosi(data.ukratko || '').split(' | ').filter(Boolean),
      // Spisak na /savjeti: pitanje kako ga ljudi postave i odgovor u jednom redu.
      pitanje: data.pitanje || data.title || slug,
      odgovor: iznosi(data.odgovor || ''),
      read: `${Math.max(2, Math.round(rijeci / 200))} min`,
      minuta: Math.max(2, Math.round(rijeci / 200)),
      pitanja: pitanjaIz(html),
      ...naslovi(saCrtezima(harmonika(tabele(html)))),
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))
