// Pravi katalog za demo M&A Fashion iz PIK (OLX) podataka (javni api.olx.ba).
// node demoi/mafashion/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/mafashion/olx).
// Piše public/demo-mafashion/podaci/katalog.json, a WooCommerce CSV u <izvor>/woocommerce.csv.
//
// Naslovi su "Nike Air Max TN Plus Triple White-NOVO-ORIGINAL>>>MA_Fashion":
// rastave se na brend, model (liniju) i boju modela (colorway).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-mafashion/podaci'
mkdirSync(VAN, { recursive: true })
const LOKALNE = new Set(existsSync('public/demo-mafashion/slike') ? readdirSync('public/demo-mafashion/slike') : [])
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

// isti oglas zna doći dvaput (sponzorisan i običan)
const svi = [...new Map(JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8')).map((x) => [x.id, x])).values()]

// Linije modela: [ključ, ime linije, regex modela u naslovu]
const LINIJE = [
  ['tn', 'Air Max TN', /Air Max (?:TN|Plus)(?: Plus)?/i],
  ['scorpion', 'Air Max Scorpion', /Air Max Scorpion/i],
  ['shox', 'Shox TL', /Shox TL/i],
  ['9060', '9060', /9060/],
  ['ugg', 'UGG', /(?:Mini Bailey Button|Mini Bailey|Mini Platform|Ultra Mini|Tazz Papuce|Tazz|Mini Neumel)/i],
]
const BRENDOVI = ['New Balance', 'Nike', 'UGG']
const POL = { 526: 'muske', 490: 'zenske', 488: 'zenske' }

const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)
const veliko = (t) => t.replace(/\s+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase())

const artikli = []
let bezDetalja = 0
for (const x of svi) {
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } else bezDetalja++
  const t = x.title.split('>>>')[0].replace(/\s*-\s*NOVO.*$/i, '').replace(/\s+/g, ' ').trim()
  const br = BRENDOVI.find((b) => t.toLowerCase().startsWith(b.toLowerCase())) || d?.brand?.name || ''
  const lin = LINIJE.find(([, , re]) => re.test(t))
  const m = lin ? t.match(lin[2]) : null
  // "Tazz Papuce" -> "Tazz papuče"; model je ime kako ga kupac traži
  let model = m ? m[0].replace(/Papuce/i, 'papuče').replace(/^Air Max Plus$/i, 'Air Max TN') : t.slice(br.length).trim()
  let boja = m ? veliko(t.slice(t.indexOf(m[0]) + m[0].length)) : ''
  boja = boja.replace(/\bAnd\b/g, '&').replace(/&/g, ' & ').replace(/\s+/g, ' ').trim()
  const attr = Object.fromEntries((d?.attributes || []).map((a) => [a.attr_code, a.value]))
  const lokalne = [...LOKALNE].filter((s) => s.startsWith(x.id + '-')).sort()
  const olx = (d?.images || x.images || []).map((u) => u.replace('/sm/', '/lg/').replace(CDN, '~'))
  const sl = lokalne.length ? [...lokalne.map((s) => 'slike/' + s), ...olx.slice(lokalne.length)] : olx
  const pol = POL[x.category_id] || 'zenske'
  artikli.push({
    id: x.id,
    b: br, m: model, cw: boja || 'Original',
    n: `${br} ${model}`.trim(),
    s: slug(`${br} ${model} ${boja}`) + '-' + x.id,
    l: lin ? lin[0] : 'ostalo',
    p: pol,
    v: x.category_id === 488 ? 'cizme' : 'patike',
    c: x.price,
    ...(attr.boja && attr.boja !== 'Ostalo' ? { bo: attr.boja } : {}),
    sl: sl.slice(0, 6),
    t: x.date, ot: x.title,
  })
}
artikli.sort((a, b) => b.t - a.t)
for (const a of artikli) delete a.t

const linije = LINIJE.map(([s, n]) => {
  const l = artikli.filter((a) => a.l === s)
  return { s, n, b: s === 'ugg' ? 'UGG' : s === '9060' ? 'New Balance' : 'Nike', broj: l.length, od: Math.min(...l.map((a) => a.c)) }
}).filter((l) => l.broj)

writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, datum: '5. 12. 2026.', linije, artikli }))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const red = ['ID', 'Type', 'SKU', 'Name', 'Published', 'Short description', 'In stock?', 'Regular price', 'Categories', 'Brands', 'Images', 'Attribute 1 name', 'Attribute 1 value(s)', 'Attribute 2 name', 'Attribute 2 value(s)']
const linijeCsv = [red.join(',')]
for (const a of artikli) {
  const slike = a.sl.map((s) => (s.startsWith('slike/') ? 'https://hunar.ba/demo-mafashion/' + s : s.replace('~', CDN))).join(', ')
  const brojevi = a.p === 'muske' ? '40 | 41 | 42 | 43 | 44 | 45 | 46' : '36 | 37 | 38 | 39 | 40 | 41'
  linijeCsv.push(['', 'simple', 'pik-' + a.id, `${a.n} ${a.cw}`, 1, 'Novo, originalno pakovanje.', 1, a.c,
    `${a.p === 'muske' ? 'Muške' : 'Ženske'} > ${a.v === 'cizme' ? 'Čizme' : 'Patike'}`, a.b, slike, 'Broj', brojevi, 'Boja', a.bo || ''].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linijeCsv.join('\n'))

console.log(`artikala ${artikli.length}, bez detalja ${bezDetalja}, muške ${artikli.filter((a) => a.p === 'muske').length}, ženske ${artikli.filter((a) => a.p === 'zenske').length}`)
console.log(linije.map((l) => `${l.n} ${l.broj} od ${l.od}`).join(', '))
const cw = {}
for (const a of artikli) cw[a.l + ' ' + a.m] = (cw[a.l + ' ' + a.m] || 0) + 1
console.log(cw)
console.log(artikli.slice(0, 12).map((a) => `${a.n} | ${a.cw} | ${a.p}`).join('\n'))
