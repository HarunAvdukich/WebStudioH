// Pravi katalog za demo DeLLshop iz OLX podataka (javni api.olx.ba).
// node demoi/dellshop/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json, cats.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/dellshop/olx).
// Piše public/demo-dellshop/podaci/katalog.json i opis-<grupa>.json,
// a WooCommerce CSV u <izvor>/woocommerce.csv (nije u gitu).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-dellshop/podaci'
mkdirSync(VAN, { recursive: true })
const LOKALNE = new Set(readdirSync('public/demo-dellshop/slike'))

const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))
const stablo = JSON.parse(readFileSync(join(IZVOR, 'cats.json'), 'utf8')).categories

// Kategorije: OLX podkategorije složene u grupe web shopa.
const GRUPE = [
  { s: 'mobiteli', n: 'Mobiteli i satovi', kat: [31, 2076, 1495, 1045, 254, 2154, 271, 1092, 256, 1044, 1526] },
  { s: 'racunari', n: 'Laptopi i računari', kat: [39, 163, 162, 170, 1521, 1496, 159, 161, 155, 167, 427, 1875, 154, 1064, 166] },
  { s: 'mreza', n: 'Mreža i nadzor', kat: [194, 2114, 1876, 1066, 816] },
  { s: 'toneri', n: 'Toneri i tinte', kat: [924] },
  { s: 'tv', n: 'TV i kuhinja', kat: [1748, 2068, 2096, 893, 837, 831, 832, 2454, 833, 834] },
  { s: 'dom', n: 'Dom i klima', kat: [775, 1226, 838, 792, 1277, 2529] },
  { s: 'biznis', n: 'Za radnje i ugostitelje', kat: [2633, 1166, 1151] },
]
const imeKat = {}
;(function hodaj(c) { for (const x of c) { imeKat[x.id] = x.name; hodaj(x.children || []) } })(stablo)
const grupaKat = {}
for (const g of GRUPE) for (const k of g.kat) grupaKat[k] = g.s

const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

const BOJE = ['mist blue', 'light blue', 'dark blue', 'steel grey', 'space gray', 'space grey', 'night sky', 'star white', 'palm green', 'glacial blue',
  'graphite gray', 'black', 'white', 'silver', 'blue', 'gray', 'grey', 'green', 'gold', 'pink', 'purple', 'violet', 'lavender', 'graphite', 'navy',
  'teal', 'brown', 'orange', 'red', 'yellow', 'rose', 'champagne', 'charcoal', 'olive', 'lilac', 'midnight', 'starlight', 'crna', 'bijela', 'siva',
  'plava', 'crvena', 'zelena', 'roza', 'bež', 'bez']
const BOJA_HEX = { black: '#1c1d1f', crna: '#1c1d1f', midnight: '#1f2430', 'night sky': '#1f2430', white: '#f1f1ee', bijela: '#f1f1ee', 'star white': '#f1f1ee', starlight: '#efe9dd',
  silver: '#cfd2d4', gray: '#8a8f94', grey: '#8a8f94', siva: '#8a8f94', 'space gray': '#5f6368', 'space grey': '#5f6368', 'steel grey': '#7c8288', graphite: '#4a4d52', 'graphite gray': '#4a4d52', charcoal: '#3a3c40',
  blue: '#3d6fb6', plava: '#3d6fb6', 'mist blue': '#9fb8d6', 'light blue': '#a9c8e8', 'dark blue': '#233b66', navy: '#22314f', 'glacial blue': '#b8d3e6', teal: '#5a9a96',
  green: '#4f8a63', zelena: '#4f8a63', 'palm green': '#6b8f6a', olive: '#7d8456', gold: '#d8bf8a', champagne: '#e4d3b5', pink: '#efb7c4', roza: '#efb7c4', rose: '#e8b3b0',
  purple: '#8f78b8', violet: '#8c7cc0', lavender: '#bdb2dc', lilac: '#c6b3d9', brown: '#7a5b45', orange: '#e7863a', red: '#c8453b', crvena: '#c8453b', yellow: '#f0cc3a', bež: '#d9c8ac', bez: '#d9c8ac' }

function cistiNaslov(t) {
  let n = t.replace(/\bAp+l+e\b/gi, 'Apple').replace(/\b(pro|max|plus|mini|ultra)\b/g, (w) => w[0].toUpperCase() + w.slice(1)).replace(/\bhoco\./gi, 'hoco').replace(/^\((\w+)\)\s*/, '$1 ')
  n = n.replace(/\s*-?\s*\(?POLOVAN\)?/i, '').replace(/\(stanje 10\/10\)/i, '').replace(/\s+-\s*$/, '')
  const r = n.split(/\s+/)
  if (r.length > 1 && r[0].toLowerCase() === r[1].toLowerCase()) r.shift()
  // "Brend Model ŠIFRA Brend Opis..." -> naziv do drugog pojavljivanja brenda
  const b = r[0].toLowerCase().replace(/[().]/g, '')
  const drugi = r.findIndex((w, i) => i > 1 && w.toLowerCase().replace(/[().]/g, '') === b)
  let naziv = r, opis = []
  if (drugi > 1) { naziv = r.slice(0, drugi); opis = r.slice(drugi + 1) }
  if (t.length >= 60 && opis.length > 1) opis.pop() // OLX skraćuje naslov, zadnja riječ je često odsječena
  while (opis.length && /^(za|sa|s|i|u|na|od|do|-|,)$/i.test(opis.at(-1))) opis.pop()
  if (opis.length < 2) opis = []
  return { naziv: naziv.join(' ').replace(/\s+/g, ' ').trim(), podnaslov: opis.join(' ').replace(/\s+/g, ' ').trim() }
}

function boja(naziv) {
  const t = naziv.toLowerCase()
  for (const c of BOJE) {
    const i = t.lastIndexOf(c)
    if (i > 0 && (i + c.length === t.length || /[\s,)\-]/.test(t[i + c.length]))) return { c, bez: (naziv.slice(0, i) + naziv.slice(i + c.length)).replace(/\s+/g, ' ').replace(/\s+(EU)?$/, '').trim() }
  }
  return null
}

function tekst(html) {
  return (html || '').replace(/<\/p>|<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim()
}
// Telefone iz opisa ne prenosimo (demo je javan).
const bezTelefona = (t) => t.replace(/(kontakt\s*(tel)?\.?\s*)?\b0\d{2}[\s/-]?\d{3}[\s/-]?\d{3,4}\b/gi, '').replace(/\n\s*\n+/g, '\n').trim()

function specs(opis) {
  const out = []
  for (const dio of opis.split(/\s*[•\n]\s*|\s+-\s+(?=[A-ZČĆŠŽĐ])/)) {
    const m = dio.trim().match(/^([A-ZČĆŠŽĐa-zčćšžđ0-9 /\-.()]{2,32}):\s*(.{2,160})$/)
    if (m) out.push([m[1].trim(), m[2].trim().replace(/\.$/, '')])
  }
  return out.slice(0, 12)
}

function tonerBrend(naziv) {
  const t = naziv.toUpperCase()
  if (/\b(CEXV|C-EXV|CRG|PGI|CLI|PG|CL|GI)\s?-?\d|\bCAN\b/.test(t)) return 'Canon'
  if (/\bTN-?\s?\d{3}\b/.test(t) && !/\bBRO\b/.test(t)) return 'Konica Minolta'
  if (/\b(TN|LC|DR)-?\s?\d|\bBRO\b/.test(t)) return 'Brother'
  if (/\bMLT|\bMLTD/.test(t)) return 'Samsung'
  if (/\bTK-?\s?\d/.test(t)) return 'Kyocera'
  if (/\b(CF|CE|CB|CC|Q|W)\d{3,4}|\bNO\s?\d{3}|\bHP\b|\bC\d{4}|F6[UV]\d|\b\d{3}XL\b|\bC87/.test(t)) return 'HP'
  if (/\b10[68]R/.test(t)) return 'Xerox'
  if (/\bMS\d{3}|\bX\d{3}A|\bE2\d\d/.test(t)) return 'Lexmark'
  if (/\bTOS\b|\bT-\d{4}/.test(t)) return 'Toshiba'
  if (/RICOH|\bMP\s?\d{4}/.test(t)) return 'Ricoh'
  if (/EPSON|\bT\d{4}/.test(t)) return 'Epson'
  return 'Ostali'
}
function tonerNaziv(t) {
  const r = t.replace(/\b(POT|LSR|TON|INK)\b/g, ' ').replace(/\s+/g, ' ').trim().split(' ')
  const KOD = { OR: '', BRO: 'Brother', INT: 'Integral', CAN: 'Canon', TOS: 'Toshiba', HP: 'HP', FLM: '', TIN: '', HYB: '', BUB: '', STAPLE: 'Spajalice' }
  const vrsta = r.shift()
  const kod = r[0] in KOD ? KOD[r.shift()] : ''
  return { naziv: `${vrsta} ${kod ? kod + ' ' : ''}${r.join(' ')}`.replace(/\s+/g, ' ').trim(), sifra: r.join(' ') }
}

// Kratki opis na kartici: samo ključne stavke (ekran, procesor, memorija...).
const VAZNO = /^(ekran|zaslon|display|dijagonala|veli[čc]ina ekrana|procesor|[čc]ip|ram|memorija|interna memorija|pohrana|kapacitet|grafika|kamera|baterija|rezolucija|snaga|tip panela|tehnologija panela|kapacitet hla[đd]enja|energetska klasa|layout)/i
function kratko(sp) {
  return sp.filter((s) => VAZNO.test(s[0])).slice(0, 3).map((s) => s[1].split(/[(;]|,\s/)[0].trim().slice(0, 40))
}

// ---------- artikli ----------
const artikli = []
const opisi = {}
let bezDetalja = 0
for (const x of svi) {
  const g = grupaKat[x.category_id] || 'ostalo'
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } else bezDetalja++
  const toner = x.category_id === 924
  let naziv, podnaslov = ''
  if (toner) ({ naziv } = tonerNaziv(x.title))
  else ({ naziv, podnaslov } = cistiNaslov(x.title))
  const polovan = x.state === 'used'
  let opis = bezTelefona(tekst(d?.additional?.description || ''))
  if (opis.startsWith(x.title)) opis = opis.slice(x.title.length).trim()
  const sp = d ? specs(opis) : []
  const lab = Object.fromEntries((x.special_labels || []).map((l) => [l.label, l.value + (l.unit || '')]))
  if (polovan) {
    const bat = lab['Zdravlje baterije'] || (opis.match(/baterije\s*(\d{2,3})\s*%/i) || [])[1] + '%'
    if (bat && !bat.startsWith('undefined')) sp.unshift(['Zdravlje baterije', bat])
    if (/10\/10/.test(x.title + opis)) sp.unshift(['Stanje', '10/10'])
  }
  const slikeOlx = (d?.images || x.images || []).map((u) => u.replace('/sm/', '/lg/'))
  const lokalne = [...LOKALNE].filter((s) => s.startsWith(x.id + '-')).sort()
  const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'
  const slike = lokalne.length ? lokalne.map((s) => 'slike/' + s) : slikeOlx.map((u) => u.replace(CDN, '~'))
  const kr = polovan ? sp.slice(0, 2).map((s) => (s[0] === 'Stanje' ? 'Stanje ' : 'Baterija ') + s[1]) : kratko(sp)
  const a = {
    id: x.id, n: naziv, s: slug(naziv) + '-' + x.id, c: x.price, k: x.category_id, g, b: d?.brand?.name || '',
    ...(kr.length ? { p: kr.join(' · ').slice(0, 110) } : podnaslov ? { p: podnaslov.slice(0, 90) } : {}),
    ...(polovan ? { u: 1 } : {}), q: d?.quantity ?? null, t: x.date, img: slike[0] || '',
    ...(toner ? { tb: tonerBrend(x.title) } : {}),
  }
  if (!a.b && toner) a.b = a.tb
  if (!a.b) a.b = naziv.split(' ')[0]
  artikli.push(a)
  ;(opisi[g] ||= {})[x.id] = { sl: slike.slice(0, 6), sp, o: opis.slice(0, 1400) }
}

// Varijante: isti naziv bez boje i ista cijena.
const grupeV = {}
for (const a of artikli) {
  const bj = a.k === 924 ? null : boja(a.n)
  if (!bj) continue
  a.boja = bj.c; a.hex = BOJA_HEX[bj.c] || '#999'
  ;(grupeV[bj.bez.toLowerCase() + '|' + a.c] ||= []).push(a)
}
const izbaci = new Set()
for (const [kljuc, l0] of Object.entries(grupeV)) {
  const vidjene = new Set()
  const l = [...l0].sort((a, b) => (b.img.startsWith('slike/') ? 1 : 0) - (a.img.startsWith('slike/') ? 1 : 0)).filter((a) => { if (vidjene.has(a.boja)) { izbaci.add(a.id); return false } vidjene.add(a.boja); return true })
  if (l.length < 2) continue
  const v = 'v' + l[0].id
  for (const a of l) { a.v = v; a.nv = kljuc.split('|')[0] }
}
for (const a of artikli) if (a.v) { const bj = boja(a.n); a.nv = bj.bez }
for (let i = artikli.length - 1; i >= 0; i--) if (izbaci.has(artikli[i].id)) artikli.splice(i, 1)

artikli.sort((a, b) => b.t - a.t)
for (const a of artikli) delete a.t

// kategorije sa brojem artikala
const kategorije = GRUPE.map((g) => ({
  s: g.s, n: g.n,
  pod: g.kat.map((k) => ({ id: k, n: imeKat[k], broj: artikli.filter((a) => a.k === k).length })).filter((p) => p.broj),
  broj: artikli.filter((a) => a.g === g.s).length,
}))

writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, kategorije, artikli }))
for (const [g, o] of Object.entries(opisi)) writeFileSync(join(VAN, `opis-${g}.json`), JSON.stringify(o))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const red = ['ID', 'Type', 'SKU', 'Name', 'Published', 'Short description', 'Description', 'In stock?', 'Stock', 'Regular price', 'Categories', 'Brands', 'Images', 'Parent', 'Attribute 1 name', 'Attribute 1 value(s)']
const linije = [red.join(',')]
const roditelji = new Set()
for (const a of artikli) {
  const o = opisi[a.g][a.id]
  const kat = `${kategorije.find((k) => k.s === a.g)?.n || 'Ostalo'} > ${imeKat[a.k] || ''}`
  const slikeUrl = o.sl.map((s) => s.startsWith('slike/') ? 'https://hunar.ba/demo-dellshop/' + s : s.replace('~', 'https://d4n0y8dshd77z.cloudfront.net/listings/')).join(', ')
  if (!o) continue
  if (a.v && !roditelji.has(a.v)) {
    roditelji.add(a.v)
    const sve = artikli.filter((x) => x.v === a.v)
    linije.push([ '', 'variable', a.v, a.nv, 1, a.p || '', o.o, 1, '', '', kat, a.b, slikeUrl, '', 'Boja', sve.map((x) => x.boja).join(', ') ].map(csv).join(','))
  }
  linije.push([ '', a.v ? 'variation' : 'simple', 'olx-' + a.id, a.v ? '' : a.n, 1, a.p || '', a.v ? '' : o.o, 1, a.q ?? '', a.c, a.v ? '' : kat, a.b, slikeUrl, a.v || '', a.v ? 'Boja' : '', a.v ? a.boja : '' ].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length}, bez detalja ${bezDetalja}, grupa varijanti ${roditelji.size}`)
for (const k of kategorije) console.log(k.s, k.broj)
console.log('ostalo', artikli.filter((a) => a.g === 'ostalo').length)
