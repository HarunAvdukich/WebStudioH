// Pravi katalog za skicu NP Originali Nino (PIK trgovina NINO1805) iz javnog api.olx.ba.
// node demoi/nino1805/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/nino1805/olx).
// Piše public/demo-nino1805/podaci/katalog.json i podaci/artikli/<id>.json, a WooCommerce CSV u <izvor>.
//
// Naslovi su "*HUGO BOSS* Majica (muška) vl.L, XL i XXL": rastave se na brend, vrstu i brojeve.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const slug = (t) => t.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

// Brendovi kako ih firma piše velikim slovima, vraćeni u oblik koji kupac poznaje.
const BREND = {
  'adidas performance': 'adidas Performance', 'adidas originals': 'adidas Originals', adidas: 'adidas', 'adidas performence': 'adidas Performance',
  'jack & jones': 'Jack & Jones', 'jack jones': 'Jack & Jones', 'joop!': 'JOOP!', 's.oliver': 's.Oliver', 'u.s. polo assn.': 'U.S. Polo Assn.',
  'ea7 emporio armani': 'EA7 Emporio Armani', 'dc shoes': 'DC Shoes', 'g-star': 'G-Star', 'pull&bear': 'Pull&Bear', timberalnd: 'Timberland',
  gap: 'GAP', levis: "Levi's", 'under armour': 'Under Armour', 'marco polo': "Marc O'Polo", oneill: "O'Neill", lacoste: 'Lacoste', gant: 'GANT',
  siksilk: 'SikSilk', only: 'ONLY', 'only & sons': 'Only & Sons', 'new era': 'New Era', 'lyle & scott': 'Lyle & Scott', trisa: 'Trisa', 'jack&jones': 'Jack & Jones', boss: 'Hugo Boss', 'nike sb': 'Nike SB',
}
export function brend(t) {
  const k = t.toLowerCase().replace(/\s+/g, ' ').trim()
  return BREND[k] || k.replace(/(^|[\s&-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase())
}

// Odjeli: [slug, naziv, vrsta broja, PIK kategorije]
export const ODJELI = [
  ['jakne', 'Jakne i prsluci', 'odjeca', [511, 474, 2545, 2544]],
  ['duksevi', 'Duksevi i džemperi', 'odjeca', [515, 475]],
  ['majice', 'Majice i košulje', 'odjeca', [510, 473]],
  ['trenerke', 'Trenerke', 'odjeca', [516, 1352, 479]],
  ['hlace', 'Hlače i šorcevi', 'odjeca', [514, 492, 529]],
  ['patike', 'Patike i kopačke', 'obuca', [526, 490, 1349, 1763]],
  ['cipele', 'Cipele i papuče', 'obuca', [523, 524, 525, 486, 487, 488, 489]],
  ['torbice', 'Torbice i ruksaci', null, [621, 542, 531, 1816, 1493]],
  ['novcanici', 'Novčanici', null, [505]],
  ['dodaci', 'Kape i dodaci', null, [500, 501, 497, 244, 1814]],
  ['ves', 'Donji veš', 'odjeca', [513]],
  ['kuca', 'Za kuću', null, [793, 2564, 1401]],
]
const ZENSKE = new Set([473, 474, 486, 487, 488, 489, 490, 492, 542, 2544, 475, 479])

const REC = [
  [/\bmuske|\bmuski|\bmuska/gi, ''], [/\bzenske|\bzenski|\bzenska/gi, ''],
  [/novcanik/gi, 'novčanik'], [/\bsorc/gi, 'šorc'], [/kacket/gi, 'kačket'], [/\bhlace/gi, 'hlače'], [/papuce/gi, 'papuče'], [/gleznjac/gi, 'gležnjač'],
  [/kupaci/gi, 'kupaći'], [/\bkozne\b/gi, 'koža'], [/\bkoza\b/gi, 'koža'], [/kosulja/gi, 'košulja'], [/dzemper/gi, 'džemper'], [/dzoger/gi, 'džoger'],
  [/kopačk(?= |$)/gi, 'kopačke'], [/cizm/gi, 'čizm'], [/\bsal\b/gi, 'šal'], [/suskavac/gi, 'šuškavac'], [/prasak/gi, 'prašak'],
]

// Dvostruki nazivi iz oglasa ("Cipele/gležnjače") svedeni na jedan.
const NAZIV = [
  [/^polo ?majica$|^U\. ?S\. Polo Assn\. Polo majica$/i, 'Polo majica'], [/^zimska jakna$/i, 'Zimska jakna'], [/^bomber jakna$/i, 'Bomber jakna'],
  [/^cipele\/gojzerice$/i, 'Gojzerice'], [/^cipele\/gležnjače$/i, 'Gležnjače'], [/^cipele\/mokasinke$/i, 'Mokasinke'], [/^koža cipele$/i, 'Mokasinke', 'koža'],
  [/^cipele\/čizmice$|^čizmice\/cipele$/i, 'Čizmice'], [/^cipele\/patike$/i, 'Cipele'], [/^patike\/cipele$/i, 'Patike'], [/^patike\/gle[zž]njače$/i, 'Patike', 'duboke'],
  [/^patike\/kopa[cč]ke$/i, 'Kopačke'], [/neseser$/i, 'Neseser'], [/^kapa\/[sš]e[sš]ir$/i, 'Šešir'], [/kačket/i, 'Kačket'], [/^kratke hlače\/šorc$/i, 'Šorc'],
  [/laptop|aktovka/i, 'Torba za laptop'], [/^torbica unisex$/i, 'Torbica'], [/^trenerka\/$/i, 'Trenerka'], [/^trenerka komplet$/i, 'Trenerka', 'komplet'],
  [/^jakna\/duks$/i, 'Jakna', 'kao duks'], [/^jakna\/[sš]u[sš]kavac$/i, 'Jakna', 'šuškavac'], [/^lagana jakna$/i, 'Jakna', 'lagana'], [/^trenerka\/jakna$/i, 'Trenerka', 'gornji dio'],
  [/^ruksak\*$/i, 'Ruksak'], [/^papuče\/japanke$/i, 'Papuče'], [/^majica\/top$/i, 'Majica'], [/ferarri patike/i, 'Scuderia Ferrari patike'], [/^ferrari trenerka$/i, 'Ferrari trenerka'],
  [/^terrex/i, 'Terrex Gore-Tex patike'], [/^neocroc/i, 'Sat Neocroc Holiday Capsule'], [/^set kapa i šal$/i, 'Set kapa i šal'], [/^arsenal london/i, 'Arsenal London trenerka'],
  [/^trenerka ajax/i, 'Ajax Amsterdam trenerka'], [/^glamour fen/i, 'Glamour fen i pegla'], [/^phantom gx2/i, 'Phantom GX2 kopačke'], [/^chuck 70/i, 'Chuck 70 OX tene'],
]

// "vl.43, 44 i 45" -> ['43','44','45']; "38-39" -> dva broja; "45 1/3" ostaje cijeli
export function velicine(t) {
  const m = t.match(/\bv[li]\s*\.?\s*(.+)$/i)
  if (!m) return { v: [], ostalo: '' }
  const pak = m[1].match(/\((\d+\s*kom[^)]*)\)/i)
  const rep = m[1].replace(/\([^)]*\)/g, ' ')
  const v = [...rep.matchAll(/\b(\d{2,3})(?:[.,](5)|\s+(1\/3|2\/3))?(?![\dX])|\b(\d)(?![\dX])|\b([2-5]XL|X{0,3}L|XS|S|M)\b/gi)]
    .map((x) => (x[5] ? x[5].toUpperCase().replace(/^XXL$/, '2XL').replace(/^XXXL$/, '3XL') : x[4] || x[1] + (x[2] ? ',5' : x[3] ? ' ' + x[3] : '')))
  return { v: [...new Set(v)], ostalo: pak ? pak[1].replace(/\.$/, '').replace(/kom\.?( pakovanje)?/, 'kom. u pakovanju').trim() : '' }
}

export function rastavi(naslov, kat) {
  const m = naslov.match(/^\s*\*\s*([^*]+?)\s*\*\s*(.*)$/)
  let b = m ? m[1] : '', o = m ? m[2] : naslov
  if (!m && /^superdry/i.test(naslov)) { b = 'SUPERDRY'; o = naslov.slice(8) }
  // "*ADIDAS* Performance ..." i "*adidas*Originals"
  const { v, ostalo } = velicine(o)
  o = o.replace(/\(?\bv[li]\s*\.?\s*(?=[\dSMLX]).*$/i, '').replace(/\s\(\d+\)\s*$/, '')
  const pol = /žensk|zensk/i.test(o) ? 'zene' : /mušk|musk/i.test(o) ? 'muskarci' : ZENSKE.has(kat) ? 'zene' : [793, 2564, 1401].includes(kat) ? '' : kat === 500 || kat === 1816 ? 'svi' : 'muskarci'
  o = o.replace(/\b(?:mušk|musk|žensk|zensk)(?:e|i|a|o)\b/gi, '')
  for (const [re, z] of REC) o = o.replace(re, z)
  o = o.replace(/\(\s*,?\s*/g, '(').replace(/\s*,?\s*\)/g, ')').replace(/\(\s*\)/g, '').replace(/,(?=\S)/g, ', ').replace(/(\S)\(/g, '$1 (').replace(/\s+/g, ' ').replace(/[\s.,-]+$/, '').trim()
  // "Majica (dugi rukavi)" -> naziv i dodatak
  const z = o.match(/^(.*?)\s*\(([^)]*)\)\s*(.*)$/)
  let n = z ? `${z[1]} ${z[3]}`.trim() : o, dod = z ? z[2].trim() : ''
  n = n.replace(/\s*\/\s*/g, '/').replace(/^Tene\/Patike|^Patike\/Tene/i, 'Patike').replace(/^Kapa\/Kačket/i, 'Kačket')
  for (const [re, zam, plus] of NAZIV) if (re.test(n)) { n = zam; if (plus && !dod) dod = plus }
  if (/^majica$/i.test(n) && /^polo$/i.test(dod)) { n = 'Polo majica'; dod = '' }
  if (/^jakna$/i.test(n) && /^zimska$/i.test(dod)) { n = 'Zimska jakna'; dod = '' }
  if (/^tene$/i.test(dod)) { n = 'Tene'; dod = '' }
  dod = dod.replace(/^dolji/, 'donji').replace(/^mucke$/, '').replace(/^dugi rukavi$/, 'dugi rukav').replace(/^gaće$|^Pantalone$|^Trenerka$|^Mokasinke$|^Laptop torba$|^Pulover$/i, '')
  n = n ? n[0].toUpperCase() + n.slice(1) : ''
  return { b: b ? brend(b) : '', n, dod, v, pak: ostalo, pol }
}

function glavna(IZVOR) {
  const VAN = 'public/demo-nino1805/podaci'
  rmSync(join(VAN, 'artikli'), { recursive: true, force: true })
  mkdirSync(join(VAN, 'artikli'), { recursive: true })
  const SL = 'public/demo-nino1805/slike'
  const LOK = existsSync(SL) ? readdirSync(SL) : []
  const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'
  const kratko = (u) => u.replace(CDN, '~').replace('/sm/', '/lg/')
  const svi = [...new Map(JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8')).map((x) => [x.id, x])).values()]
  const artikli = [], bez = [], nepoznato = []
  for (const x of svi) {
    if (x.category_id === 369) continue // oglas sa logotipom trgovine, nije artikal
    const f = join(IZVOR, 'detalji', `${x.id}.json`)
    let d = null
    if (existsSync(f)) { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } else bez.push(x.id)
    const r = rastavi(x.title, x.category_id)
    let od = ODJELI.find((o) => o[3].includes(x.category_id))
    if (/^(zimska )?jakna|prsluk/i.test(r.n) && od?.[0] !== 'jakne') od = ODJELI[0]
    if (!od) { nepoznato.push([x.category_id, x.title]); od = ODJELI.find((o) => o[0] === 'dodaci') }
    const attr = Object.fromEntries((d?.attributes || []).map((a) => [a.attr_code, a.value]))
    const opis = (d?.additional?.description || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ')
    const sifra = opis.match(/\((\d{1,4})\)/)?.[1] || ''
    const lok = LOK.filter((s) => s.startsWith(x.id + '-')).sort().map((s) => 'slike/' + s)
    const olx = (d?.images || x.images || []).map(kratko)
    const sl = lok.length ? [...lok, ...olx.slice(lok.length)] : olx
    if (!sl.length) continue
    const boja = attr.boja && !/ostalo|višebojna/i.test(attr.boja) ? attr.boja.toLowerCase() : ''
    const a = {
      id: x.id, s: slug(`${r.b} ${r.n}`) + '-' + x.id, b: r.b, n: r.n, ...(r.dod ? { d: r.dod } : {}), o: od[0],
      ...(r.pol ? { p: r.pol } : {}), c: x.price, ...(x.has_discount && x.original_price > x.price ? { sc: x.original_price } : {}),
      v: r.v, ...(r.pak ? { pak: r.pak } : {}), ...(boja ? { bo: boja } : {}), sl: sl.slice(0, 2), t: x.date,
    }
    artikli.push(a)
    const uvoz = opis.match(/uvoz iz (Austrije|Njemačke|Italije)/i)?.[1] || ''
    writeFileSync(join(VAN, 'artikli', `${x.id}.json`), JSON.stringify({
      id: x.id, sl: sl.slice(0, 10), ...(sifra ? { sifra } : {}), ...(uvoz ? { uvoz } : {}), novo: /komplet nov/i.test(opis), fix: /fix cijena/i.test(opis),
      ...(attr.sezona ? { sezona: attr.sezona } : {}),
    }))
  }
  artikli.sort((a, b) => b.t - a.t)
  for (const a of artikli) delete a.t
  const br = new Map()
  for (const a of artikli) if (a.b) br.set(a.b, (br.get(a.b) || 0) + 1)
  const brendovi = [...br].map(([n, k]) => ({ s: slug(n), n, k })).sort((a, b) => b.k - a.k || a.n.localeCompare(b.n))
  const odjeli = ODJELI.map(([s, n, m]) => ({ s, n, m, k: artikli.filter((a) => a.o === s).length })).filter((o) => o.k)
  writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ datum: '16. 12. 2026.', odjeli, brendovi, artikli }))

  const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const red = [['Type', 'SKU', 'Name', 'Published', 'In stock?', 'Regular price', 'Categories', 'Brands', 'Images', 'Attribute 1 name', 'Attribute 1 value(s)'].join(',')]
  for (const a of artikli) red.push(['simple', 'pik-' + a.id, `${a.b} ${a.n}`, 1, 1, a.c, ODJELI.find((o) => o[0] === a.o)[1], a.b, a.sl.map((s) => s.replace('~', CDN)).join(', '), 'Veličina', a.v.join(' | ')].map(csv).join(','))
  writeFileSync(join(IZVOR, 'woocommerce.csv'), '\ufeff' + red.join('\n'))

  console.log(`artikala ${artikli.length}, bez detalja ${bez.length}, brendova ${brendovi.length}`)
  console.log(odjeli.map((o) => `${o.n} ${o.k}`).join(', '))
  console.log('nepoznate kategorije', nepoznato)
  return artikli
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) throw new Error('Navedi folder sa OLX podacima')
  const a = glavna(process.argv[2])
  if (process.argv.includes('--ispis')) {
    console.log([...new Set(a.map((x) => `${x.n}${x.d ? ' [' + x.d + ']' : ''}`))].sort().join(' | '))
    const v = {}
    for (const x of a) { const k = x.o; v[k] ||= {}; for (const q of x.v.length ? x.v : ['-']) v[k][q] = (v[k][q] || 0) + 1 }
    console.log(v); console.log([...new Set(a.map((x) => x.b))].join(', '))
  }
}
