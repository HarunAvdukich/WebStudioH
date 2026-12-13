// Pravi katalog za demo TechZone iz OLX/PIK podataka (javni api.olx.ba).
// node demoi/techzone/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json, agregacije.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/techzone/olx).
// Piše public/demo-techzone/podaci/katalog.json, a WooCommerce CSV u <izvor>/woocommerce.csv i u podaci/techzone-woocommerce.csv (javni podaci sa PIK-a).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-techzone/podaci'
mkdirSync(VAN, { recursive: true })
const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))
const agg = JSON.parse(readFileSync(join(IZVOR, 'agregacije.json'), 'utf8'))
const UKUPNO_PIK = agg.categories.reduce((z, c) => z + c.count, 0)

// ---------- odjeli i vrste ----------
// odjel: [oznaka, ime, kratki opis, [OLX kategorije]]
const ODJELI = [
  ['komponente', 'Računarske komponente', 'Procesori, grafičke, matične ploče, memorija, diskovi', [167, 154, 160, 161, 155, 1681, 1042, 159, 152, 427]],
  ['monitori', 'Monitori i projektori', 'Za rad, igru i prezentacije', [163, 248]],
  ['periferija', 'Periferija i oprema', 'Miševi, tastature, slušalice, podloge', [162, 170, 1521, 2148, 1499, 894]],
  ['mreza', 'Mreža', 'Ruteri i access pointi', [194, 190]],
  ['gaming', 'Gaming', 'Konzole, kontroleri, igre, stolice', [292, 2051, 290, 2052, 2057, 2054, 879]],
  ['mobilni', 'Mobilni i nosivo', 'Mobiteli, satovi, punjači, power bank', [31, 2076, 254, 2154, 271]],
  ['sigurnost', 'Video nadzor i sigurnost', 'Kamere, snimači, senzori', [816, 819]],
  ['audio', 'Audio i TV', 'Zvučnici, TV oprema, miksete', [2392, 1764, 2096, 1228, 1232, 2543]],
  ['dronovi', 'Dronovi i kamere', 'Dronovi, akcione kamere, dijelovi', [2115, 2352, 2662]],
  ['dom', 'Dom i ured', 'Radni stolovi i klima uređaji', [852, 775]],
]
const IME_VRSTE = {}
for (const t of agg.categories) for (const c of t.sub_categories) IME_VRSTE[c.id] = c.name
Object.assign(IME_VRSTE, { 1499: 'Slušalice', 894: 'Ostala oprema', 2392: 'Bluetooth zvučnici', 879: 'Gaming stolice', 2662: 'Dijelovi i oprema', 1764: 'TV oprema', 2096: 'TV boxovi', 819: 'Senzori i alarmi', 816: 'Kamere i snimači', 2052: 'Oprema za konzole', 2057: 'Punjači za konzole', 2054: 'Kablovi za konzole', 2076: 'Pametni satovi', 254: 'Punjači', 427: 'Eksterne memorije' })
const ODJEL_VRSTE = new Map()
for (const [s, , , ids] of ODJELI) for (const id of ids) ODJEL_VRSTE.set(id, s)

// ---------- brendovi ----------
const VISE_RIJECI = ['SILICON POWER', 'LIAN LI', 'MY ARCADE', 'PORT DESIGNS', 'KOEI TECMO', 'THE G LAB', 'COUGAR GAMING', 'INTER TECH', 'INTER-TECH']
const IME_BRENDA = {
  'TP-LINK': 'TP-Link', 'WD': 'WD', 'HP': 'HP', 'MSI': 'MSI', 'AMD': 'AMD', 'DJI': 'DJI', 'JBL': 'JBL', 'PNY': 'PNY', 'ASUS': 'ASUS', 'ASROCK': 'ASRock', 'AXIS': 'Axis', 'ADATA': 'ADATA',
  'STEELSERIES': 'SteelSeries', 'THERMALTAKE': 'Thermaltake', 'SILICON POWER': 'Silicon Power', 'G.SKILL': 'G.Skill', 'LIAN LI': 'Lian Li', 'MY ARCADE': 'My Arcade', 'PORT DESIGNS': 'Port Designs',
  'KOEI TECMO': 'Koei Tecmo', 'THE G LAB': 'The G-Lab', 'COUGAR GAMING': 'Cougar', 'INTER TECH': 'Inter-Tech', 'INTER-TECH': 'Inter-Tech', 'HYPERX': 'HyperX', 'UBIQUITI': 'Ubiquiti', 'MIKROTIK': 'MikroTik',
  'UNIVIEW': 'Uniview', 'NINTENDO': 'Nintendo', 'LOGITECH': 'Logitech', 'XIAOMI': 'Xiaomi', 'DAHUA': 'Dahua', 'SAMSUNG': 'Samsung', 'KINGSTON': 'Kingston', 'STARTECH': 'StarTech', 'GIGABYTE': 'Gigabyte',
  'SANDISK': 'SanDisk', 'GARMIN': 'Garmin', 'VIEWSONIC': 'ViewSonic', 'ALPHACOOL': 'Alphacool', 'SUNNYLIFE': 'Sunnylife', 'PGYTECH': 'PGYTech', 'HUAWEI': 'Huawei', 'NZXT': 'NZXT', 'ANKER': 'Anker', 'ACER': 'Acer',
  'CORSAIR': 'Corsair', 'SEAGATE': 'Seagate', 'PHILIPS': 'Philips', 'FRACTAL': 'Fractal Design', 'LENOVO': 'Lenovo', 'RAZER': 'Razer', 'CRUCIAL': 'Crucial', 'INTEL': 'Intel', 'AMAZON': 'Amazon', 'SONY': 'Sony',
  'OPPO': 'Oppo', 'BASEUS': 'Baseus', 'TRUST': 'Trust', 'NATEC': 'Natec', 'EDIFIER': 'Edifier', 'GENIUS': 'Genius', 'HERCULES': 'Hercules', 'ENDORFY': 'Endorfy', 'SHARKOON': 'Sharkoon', 'KENSINGTON': 'Kensington',
}
const KRATKI = new Set(['HP', 'WD', 'MSI', 'AMD', 'DJI', 'JBL', 'PNY', 'ASUS', 'NZXT', 'GDU', 'LG', 'TCL', 'APC', 'ATK', 'JVC', 'AOC', 'BQ', 'EZVIZ', 'DAHUA', 'TRYX', 'KRUX', 'ZTE', 'AKG', 'MSI', 'XPG', 'TP-LINK', 'SMSL', 'GPD'])
function brendOd(naslov) {
  const T = naslov.trim().replace(/\s+/g, ' ')
  const gore = T.toUpperCase()
  const vise = VISE_RIJECI.find((b) => gore.startsWith(b + ' ') || gore === b)
  const sirovi = vise || T.split(' ')[0]
  const K = sirovi.toUpperCase()
  const ime = IME_BRENDA[K] || (K.length <= 3 && /^[A-Z]+$/.test(K) ? K : sirovi.charAt(0).toUpperCase() + sirovi.slice(1).toLowerCase())
  return { ime, ostatak: T.slice(sirovi.length).trim() }
}

// ---------- čišćenje naslova ----------
const MAD = /hungarian|billentyu|jatek|tarto|allvany|halszem|muhold|toltokabel|tolto|osztaly|y-kabel|vilagit|szekreny|padlo|optika|keszlet|egyuttes|tobbeszkoz|\beger\b|magyar|lezergraviroz|kiveheto|tokozat|csatlakoz|italian|german|french|spanish|czech|polish|nordic|swedish|surface|scandinavian|palaszurke|szurke/i
const SKU_RE = /^[A-Z0-9][A-Z0-9\-\/.+]*$/
// Naslovi iz dobavljačevog feeda imaju prevodilačke ostatke; ovdje se pretvaraju u uobičajene riječi.
const BOJE_HU = { fekete: 'black', feher: 'white', piros: 'red', kek: 'blue', zold: 'green', sarga: 'yellow', rozsaszin: 'pink' }
function popravi(t) {
  return t
    .replace(/\bcable without\b/gi, 'wireless')
    .replace(/\bgame planned\b/gi, 'gaming')
    .replace(/\b(fekete|feher|piros|kek|zold|sarga|rozsaszin)\b/gi, (m) => BOJE_HU[m.toLowerCase()])
}
function ocisti(ostatak) {
  let r = popravi(ostatak).replace(/\s+/g, ' ').trim()
  let sku = ''
  const p = r.split(' ')
  const z = p[p.length - 1] || ''
  const cifara = (z.match(/\d/g) || []).length
  if (p.length > 2 && SKU_RE.test(z) && cifara >= 5 && !/^\d+(\.\d+)?(GB|TB|MB|MHZ|GHZ|HZ|W|MAH)$/i.test(z) && !/\d{3,4}X\d{3,4}/i.test(z)) { sku = z; p.pop(); r = p.join(' ') }
  r = r.replace(/\s*\(ED\)\s*/g, ' ').replace(/\s+/g, ' ').trim()
  return { naziv: r, sku }
}

// ---------- karakteristike iz naziva ----------
const BOJE = { black: 'Crna', white: 'Bijela', grey: 'Siva', gray: 'Siva', silver: 'Srebrna', red: 'Crvena', blue: 'Plava', green: 'Zelena', pink: 'Roza', yellow: 'Žuta', purple: 'Ljubičasta', orange: 'Narandžasta', gold: 'Zlatna', graphite: 'Grafit', beige: 'Bež', brown: 'Smeđa', titanium: 'Titan', indigo: 'Indigo' }
const SPECS = [
  ['Kapacitet', /\b(\d+(?:[.,]\d+)?\s?(?:TB|GB))\b(?!\s?\/)/i],
  ['Memorija', /\b(\d+\/\d+\s?GB)\b/i],
  ['Brzina memorije', /\b(DDR[345]\s?\d{3,5}\s?MHz|\d{4}\s?MHz)\b/i],
  ['Tip memorije', /\b(DDR[345])\b/i],
  ['Dijagonala', /\b(\d{1,2}(?:[.,]\d)?")/],
  ['Rezolucija', /\b(\d{3,4}\s?[x×]\s?\d{3,4})\b/i],
  ['Osvježavanje', /\b(\d{2,3}\s?Hz)\b/i],
  ['Snaga', /\b(\d{2,4}\s?W)\b/],
  ['Baterija', /\b(\d{3,6}\s?mAh)\b/i],
  ['Socket', /\b(AM[45]|LGA[-\s]?\d{3,4}|TR5|sTR5)\b/i],
  ['Format', /\b(M\.2(?:\s?\d{4})?|2\.5"|3\.5"|ATX|Micro-?ATX|Mini-?ITX|Mid-Tower|Full-Tower)\b/i],
  ['Sučelje', /\b(PCIe(?:\s?x?\d)?(?:\s?\d\.\d)?|SATA\s?3?|USB\s?[3-4]\.\d|USB-C|Type-C|Bluetooth(?:\s?\d\.\d)?|Wi-?Fi\s?[5-7])\b/i],
  ['Certifikat napajanja', /\b(80\s?Plus\s?\w+)\b/i],
  ['Kamera', /\b(\d{1,2}\s?MP)\b/i],
]
function karakteristike(naziv, atribute, vrsta) {
  const k = []
  const vidjeno = new Set()
  for (const [ime, re] of SPECS) {
    const m = naziv.match(re)
    if (m) {
      const v = m[1].replace(/\s+/g, ' ').trim()
      if (ime === 'Dijagonala' && /^[23]\.5/.test(v)) continue
      if (ime === 'Kapacitet' && vrsta === 154) { if (!vidjeno.has(v.toLowerCase())) { vidjeno.add(v.toLowerCase()); k.push(['Video memorija', v]) } continue }
      if (!vidjeno.has(v.toLowerCase())) { vidjeno.add(v.toLowerCase()); k.push([ime, v]) }
    }
  }
  const l = naziv.toLowerCase()
  const boja = Object.keys(BOJE).find((b) => new RegExp(`\\b${b}\\b`).test(l))
  if (boja) k.push(['Boja', BOJE[boja]])
  for (const a of atribute || []) {
    if (a.value && a.name && !['Vrsta'].includes(a.name) && String(a.value).length < 40) k.push([a.name, String(a.value)])
    if (a.name === 'Vrsta' && a.value) k.unshift(['Vrsta', String(a.value)])
  }
  return k
}

// ---------- sastavljanje ----------
const slug = (t) => String(t).replace(/Đ/g, 'DJ').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)
const kes = (id) => { const f = join(IZVOR, 'detalji', `${id}.json`); return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null }
const cdn = (u) => u.replace('https://d4n0y8dshd77z.cloudfront.net/listings/', '').replace('/sm/', '/lg/').replace('/md/', '/lg/')

const artikli = []
const brojBrenda = {}
let bezDetalja = 0, izbaceno = 0
const koristeni = new Set()
for (const x of svi) {
  if (!x.price || !x.image) continue
  if (MAD.test(x.title)) { izbaceno++; continue }
  const odjel = ODJEL_VRSTE.get(x.category_id)
  if (!odjel) { izbaceno++; continue }
  const d = kes(x.id)
  if (!d) bezDetalja++
  const { ime: brend, ostatak } = brendOd(x.title)
  const { naziv, sku } = ocisti(ostatak)
  let s = slug(`${brend} ${naziv}`)
  if (koristeni.has(s)) s = `${s}-${x.id % 10000}`
  koristeni.add(s)
  const slike = (d?.images?.length ? d.images : [x.image]).slice(0, 5).map(cdn)
  artikli.push({
    id: x.id,
    s,
    n: naziv || brend,
    b: brend,
    o: odjel,
    v: x.category_id,
    c: Math.round(x.price),
    sl: slike,
    k: karakteristike(`${naziv}`, d?.attributes, x.category_id),
    sku: sku || d?.sku_number || '',
    p: d?.views || 0,
    d: x.date,
  })
  brojBrenda[brend] = (brojBrenda[brend] || 0) + 1
}
// brend sa jednim artiklom ostaje, ali ide u pretragu; za filtere se prikazuju brendovi sa 3+ artikla
const brendovi = Object.entries(brojBrenda).sort((a, b) => b[1] - a[1]).map(([n, br]) => ({ n, br }))

const vrsteKoristene = {}
for (const a of artikli) vrsteKoristene[a.v] = { n: IME_VRSTE[a.v] || String(a.v), o: a.o, br: (vrsteKoristene[a.v]?.br || 0) + 1 }

const katalog = {
  meta: { izvor: 'PIK.ba (api.olx.ba)', datum: new Date().toISOString().slice(0, 10), ukupnoPik: UKUPNO_PIK, uzorak: artikli.length },
  odjeli: ODJELI.map(([s, n, o]) => ({ s, n, o, br: artikli.filter((a) => a.o === s).length })).filter((o) => o.br),
  vrste: vrsteKoristene,
  brendovi,
  artikli,
}
writeFileSync(join(VAN, 'katalog.json'), JSON.stringify(katalog))

// WooCommerce CSV (uvoz: Proizvodi > Uvoz)
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const odjelIme = Object.fromEntries(ODJELI.map((o) => [o[0], o[1]]))
const red = ['ID', 'Type', 'SKU', 'Name', 'Published', 'Short description', 'Description', 'Regular price', 'Categories', 'Images', 'In stock?', 'Brands', 'Attribute 1 name', 'Attribute 1 value(s)', 'Attribute 1 visible', 'Attribute 1 global'].join(',')
const linije = artikli.map((a) => [
  a.id, 'simple', a.sku || `TZ-${a.id}`, `${a.b} ${a.n}`, 1,
  a.k.map(([k, v]) => `${k}: ${v}`).join(' · '),
  `${a.b} ${a.n}. Novo, u originalnom pakovanju, sa garancijom.`,
  a.c, `${odjelIme[a.o]} > ${vrsteKoristene[a.v].n}`,
  a.sl.map((p) => `https://d4n0y8dshd77z.cloudfront.net/listings/${p}`).join(','),
  1, a.b, 'Brend', a.b, 1, 0,
].map(csv).join(','))
writeFileSync(join(IZVOR, 'woocommerce.csv'), [red, ...linije].join('\n'), 'utf8')
writeFileSync(join(VAN, 'techzone-woocommerce.csv'), [red, ...linije].join('\n'), 'utf8')

console.log(`artikala ${artikli.length} (bez detalja ${bezDetalja}, izbačeno ${izbaceno}), brendova ${brendovi.length}, odjela ${katalog.odjeli.length}`)
