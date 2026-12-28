// Provjera onoga što model tvrdi o oglasima, prije nego što posjetilac to vidi. Ne ocjenjuje stil, samo hvata tvrdnje koje
// se mogu provjeriti: osobinu koje nema ni u jednom oglasu, pogrešan sprat, cijenu jednog oglasa uz površinu drugog i
// "da" za nešto što u oglasu ne piše. Kad bilo šta ne štima, umjesto modela odgovara rečenica iz koda.
import { bez, ima, sazmi, OSOBINE_IMENA, OSOBINE_RE } from './pretraga.mjs'

const SPRATOVI = [['prv', 'I'], ['drug', 'II'], ['trec', 'III'], ['cetvrt', 'IV'], ['pet', 'V'], ['sest', 'VI'], ['sedm', 'VII'], ['osm', 'VIII'], ['devet', 'IX'], ['deset', 'X']]
const brojevi = (t) => [...String(t).matchAll(/\d+(?:[.\s\u00a0]\d{3})*(?:,\d+)?/g)].map((m) => m[0].replace(/[.\s\u00a0]/g, ''))
const naSpratu = (z, i) => { const [r, b] = SPRATOVI[i], d = bez(z.det.Sprat || ''), t = ` ${z.n} ${z.o} ${z.karB.join(' ')}`
  return parseInt(d, 10) === i + 1 || d.startsWith(r) || new RegExp(`\\b(${b.toLowerCase()}|${i + 1}\\.?|${r}\\w*)\\s*(sprat|kat|etaz)`).test(t) || new RegExp(`(sprat|kat)\\w*:?\\s*(${i + 1}|${b.toLowerCase()})\\b`).test(t) }
export const neZna = (t) => /\b(ne pise|nije naved|nije spomenut|ne navodi|ne znam|nemam\w* (tacan |tacnih )?(podat|informacij))/.test(bez(t))

// Model voli objasniti zašto nečega nema ("jer su sve naše nekretnine u Brčkom", a nisu), pa se objašnjenje odsiječe. A kad
// nečega nema u ponudi, "to najbolje zna agentica" ne znači ništa.
export const bezObjasnjenja = (t, nema) => t.replace(/,? (jer|zato što|pošto|budući da) [^.!?]*(?=[.!?])/g, '').split(/(?<=[.!?])\s+(?=\p{Lu})/u).filter((r) => !nema || !/najbolje zna agentica/.test(r)).join(' ')

// Model svoje zabrane zna reći kao da su od agencije ("ne procjenjujemo vrijednost", a sajt kaže da procjenjuju).
export const NE_RADI = /\b(ne|niti|nismo|nemamo) (se )?(procjenjujemo|bavimo|nudimo|pruzamo|dajemo|vrsimo|organizujemo|posredujemo|primamo|prihvatamo|pomazemo|naplacujemo|uslug)/

// nadjeni: oglasi koje je model dobio, poznati: brojevi iz pitanja i zbira (koliko ih je, raspon cijena), trazene: osobine iz pitanja.
export function tacneTvrdnje(odgovor, { nadjeni, jedan, poznati = '', okolo = '', trazene = [], agencija = false }) {
  const t = bez(odgovor), sve = bez(okolo) + nadjeni.map((z) => ` ${z.n} ${z.o} ${z.karB.join(' ')}`).join(' ')
  for (const o of OSOBINE_IMENA) { const r = new RegExp(OSOBINE_RE[o]); if (r.test(t) && !r.test(sve)) return `osobina ${o}` }
  if (agencija && NE_RADI.test(t)) return 'šta agencija ne radi'
  if (agencija && /\b(nije|nisu) (neophod|potreb|obavez)|\bne (treba|morate)\b/.test(t)) return 'pravni savjet'
  if (/\b(sve|svi|samo|iskljucivo|jedino)\b[^.]*\b(u|na)( podrucju)? brck/.test(t)) return 'nije samo Brčko'
  for (const [i, [r]] of SPRATOVI.entries()) if (new RegExp(`\\b${r}\\w* (sprat|kat)`).test(t) && !nadjeni.some((z) => naSpratu(z, i))) return `sprat ${i + 1}`
  const zna = new Set(brojevi(poznati)), oglasi = nadjeni.map((z) => new Set(brojevi(JSON.stringify(sazmi(z, { cijeli: true })))))
  for (const re of odgovor.split(/(?<=[.!?])\s+(?=\p{Lu})/u)) {
    const svi = brojevi(re), b = svi.filter((x) => !zna.has(x))
    if (b.length && !oglasi.some((s) => b.every((x) => s.has(x)))) return `brojevi ${b.join(' ')}`
    // Jedna cijena i jedna površina u rečenici o jednom oglasu moraju biti sa istog oglasa.
    if (/\b(izdvaj|jedan od|jedna od|na primjer|poput|taj |ovaj )/.test(bez(re)) && svi.length > 1) { const p = [...new Set([...re.matchAll(/(\d+(?:\.\d{3})*)\s*(?:KM|m²|kvadrat)/g)].map((m) => m[1].replace(/\./g, '')))]; if (p.length === 2 && !oglasi.some((s) => p.every((x) => s.has(x)))) return `par ${p.join(' ')}` }
  }
  if (jedan && trazene.length) {
    const da = trazene.filter((o) => ima(nadjeni[0], o)).length
    if (!da && /^(da|jeste|jesu|naravno|ima|imaju|imamo|stan ima|kuca ima|zgrada ima)\b/.test(t) && !neZna(t)) return 'da, a ne piše'
    if (da === trazene.length && neZna(t)) return 'ne piše, a piše'
  }
  return ''
}
