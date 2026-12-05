// Pravi katalog za demo Auto Bečarević iz OLX podataka (javni api.olx.ba).
// node demoi/autobecarevic/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/autobecarevic/olx).
// Piše public/demo-autobecarevic/podaci/katalog.json i opis-<odjel>.json,
// a WooCommerce CSV u <izvor>/woocommerce.csv (nije u gitu).
//
// Radnja prodaje gume, felge i akumulatore, pa se iz naslova i OLX atributa
// čitaju mjere: guma (širina/visina R promjer, sezona, indeks), felga (inči,
// raspon šarafa, J, ET, centralna rupa, marke vozila), akumulator (Ah, EN).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-autobecarevic/podaci'
mkdirSync(VAN, { recursive: true })
const LOKALNE = new Set(existsSync('public/demo-autobecarevic/slike') ? readdirSync('public/demo-autobecarevic/slike') : [])
const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))

const ODJELI = [
  { s: 'gume', n: 'Gume', kat: [940] },
  { s: 'felge', n: 'Felge', kat: [937] },
  { s: 'akumulatori', n: 'Akumulatori', kat: [1446] },
  { s: 'servis', n: 'Kočnice i servis', kat: [] },
]
const odjelKat = { 940: 'gume', 937: 'felge', 1446: 'akumulatori' }

const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)
const bez = (t) => t.replace(/Đ/g, 'DJ').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '')

// ---------- brendovi (naslovi su velikim slovima) ----------
const BREND = {
  AUSTONE: 'Austone', BARUM: 'Barum', BRIDGESTONE: 'Bridgestone', COOPER: 'Cooper', CROSSWIND: 'Crosswind', DUNLOP: 'Dunlop',
  FIRESTONE: 'Firestone', FULDA: 'Fulda', GOODYEAR: 'Goodyear', HANKOOK: 'Hankook', HIFLY: 'Hifly', KUMHO: 'Kumho', LEAO: 'Leao',
  LINGLONG: 'Linglong', MATADOR: 'Matador', MICHELIN: 'Michelin', NEXEN: 'Nexen', NOVEX: 'Novex', PETLAS: 'Petlas', PIRELLI: 'Pirelli',
  PRINX: 'Prinx', SAILUN: 'Sailun', SAVA: 'Sava', SEMPERIT: 'Semperit', TAURUS: 'Taurus', TRACMAX: 'Tracmax', UNIROYAL: 'Uniroyal',
  CONTINENTAL: 'Continental', NOKIAN: 'Nokian', KLEBER: 'Kleber', DEBICA: 'Dębica', TIGAR: 'Tigar', KORMORAN: 'Kormoran', YOKOHAMA: 'Yokohama',
  TOYO: 'Toyo', FALKEN: 'Falken', VREDESTEIN: 'Vredestein', LASSA: 'Lassa', TRIANGLE: 'Triangle', ROADX: 'RoadX', NANKANG: 'Nankang', GISLAVED: 'Gislaved',
  BOSCH: 'Bosch', VARTA: 'Varta', EXIDE: 'Exide', CIDAK: 'Cidak', SZNAJDER: 'Sznajder', TOPLA: 'Topla', BANNER: 'Banner', ROMBAT: 'Rombat', MUTLU: 'Mutlu', YUASA: 'Yuasa', ENERGIZER: 'Energizer', BLACKMAX: 'BlackMax',
  BREMBO: 'Brembo', TEXTAR: 'Textar', ZIMMERMANN: 'Zimmermann', ATE: 'ATE', FAG: 'FAG', BERU: 'Beru', METELLI: 'Metelli',
}
// ---------- vozila na felgama i dijelovima ----------
const MARKE = {
  vw: ['VW', ['VW', 'VOLKSWAGEN']], audi: ['Audi', ['AUDI']], skoda: ['Škoda', ['SKODA']], seat: ['Seat', ['SEAT']], cupra: ['Cupra', ['CUPRA']],
  mercedes: ['Mercedes-Benz', ['MERCEDES', 'MB']], bmw: ['BMW', ['BMW']], peugeot: ['Peugeot', ['PEUGEOT']], citroen: ['Citroën', ['CITROEN']],
  renault: ['Renault', ['RENAULT']], dacia: ['Dacia', ['DACIA']], opel: ['Opel', ['OPEL']], ford: ['Ford', ['FORD']], toyota: ['Toyota', ['TOYOTA']],
  kia: ['Kia', ['KIA']], hyundai: ['Hyundai', ['HYUNDAI']], mazda: ['Mazda', ['MAZDA']], nissan: ['Nissan', ['NISSAN']], honda: ['Honda', ['HONDA']],
  fiat: ['Fiat', ['FIAT']], volvo: ['Volvo', ['VOLVO']], mitsubishi: ['Mitsubishi', ['MITSUBISHI']], suzuki: ['Suzuki', ['SUZUKI']],
  landrover: ['Land Rover', ['LAND', 'RANGE']], porsche: ['Porsche', ['PORSCHE']], tesla: ['Tesla', ['TESLA']], jeep: ['Jeep', ['JEEP']],
}
// Modeli koji sami kažu marku (GOLF -> VW)
const MODEL = {
  GOLF: 'vw', PASSAT: 'vw', CADDY: 'vw', TIGUAN: 'vw', TOURAN: 'vw', ARTEON: 'vw', CC: 'vw', POLO: 'vw', JETTA: 'vw', TOUAREG: 'vw', T5: 'vw', T6: 'vw', TRANSPORTER: 'vw',
  OCTAVIA: 'skoda', SUPERB: 'skoda', KODIAQ: 'skoda', KAROQ: 'skoda', FABIA: 'skoda', LEON: 'seat', ATECA: 'seat',
  A3: 'audi', A4: 'audi', A5: 'audi', A6: 'audi', A7: 'audi', A8: 'audi', Q3: 'audi', Q5: 'audi', Q7: 'audi', Q8: 'audi',
  SPRINTER: 'mercedes', VITO: 'mercedes', CLA: 'mercedes', CLS: 'mercedes', GLC: 'mercedes', GLA: 'mercedes', GLE: 'mercedes', W204: 'mercedes', W205: 'mercedes', W206: 'mercedes', W212: 'mercedes', W213: 'mercedes', W176: 'mercedes', W246: 'mercedes',
  F10: 'bmw', F30: 'bmw', G30: 'bmw', G20: 'bmw', X5: 'bmw', X6: 'bmw', X3: 'bmw', X1: 'bmw',
}
const MODELI_IME = { GOLF: 'Golf', PASSAT: 'Passat', CADDY: 'Caddy', TIGUAN: 'Tiguan', TOURAN: 'Touran', ARTEON: 'Arteon', OCTAVIA: 'Octavia', SUPERB: 'Superb', KODIAQ: 'Kodiaq', KAROQ: 'Karoq', LEON: 'Leon', SPRINTER: 'Sprinter', VITO: 'Vito' }

function vozilaIz(naslov) {
  const T = ' ' + bez(naslov).toUpperCase().replace(/[,;/()+]/g, ' ').replace(/\s+/g, ' ') + ' '
  const nadjeno = []
  const dodaj = (s) => { if (!nadjeno.includes(s)) nadjeno.push(s) }
  for (const [s, [, al]] of Object.entries(MARKE)) for (const a of al) if (T.includes(' ' + a + ' ')) dodaj(s)
  for (const [m, s] of Object.entries(MODEL)) if (T.includes(' ' + m + ' ')) dodaj(s)
  const modeli = []
  for (const [m, n] of Object.entries(MODELI_IME)) if (T.includes(' ' + m + ' ')) modeli.push(n)
  return { marke: nadjeno, modeli, sva: /ZA SVE|ZA SVA|SVE VRSTE/.test(T) }
}

// ---------- tekst ----------
const VELIKA = new Set(['XL', 'SUV', 'UHP', 'UHP2', 'HP', 'HP2', 'AGM', 'EFB', 'SLI', 'EN', 'VW', 'BMW', 'MB', 'R-LINE', 'S-LINE', 'AMG', 'RS', 'GTI', 'FR', 'M+S', '4S', '3PMSF', 'TDI', 'ATE', 'FAG', 'II', 'III', 'SR', 'RF', 'C', 'ZR', 'RFT', 'LT', 'HA32', 'HA32+', 'WP52', 'WP52+', 'WS71', 'TX3', 'ET', 'CB'])
function lijepo(t) {
  return t.split(' ').filter(Boolean).map((w, i) => {
    const b = bez(w).toUpperCase().replace(/[.,]$/, '')
    if (BREND[b]) return BREND[b]
    for (const [, [n, al]] of Object.entries(MARKE)) if (al.includes(b)) return n
    if (MODELI_IME[b]) return MODELI_IME[b]
    if (/\d/.test(w) || VELIKA.has(b)) return w
    const m = w.toLowerCase()
    return i === 0 ? m[0].toUpperCase() + m.slice(1) : m[0].toUpperCase() + m.slice(1)
  }).join(' ').replace(/\s+/g, ' ').trim()
}
function tekst(html) {
  return (html || '').replace(/<\/p>|<br\s*\/?>|<\/li>/gi, '\n').replace(/<li>/gi, '• ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ').replace(/ +\n/g, '\n').replace(/\n\s*\n+/g, '\n').trim()
}
// Telefone i OLX upute ne prenosimo (demo je javan).
const ociscen = (t) => t.replace(/[^\n]*\b0\d{2}[\s/-]?\d{3}[\s/-]?\d{3,4}\b[^\n]*/g, '').replace(/[^\n]*(poruku|OLX|PIK)[^\n]*/gi, '')
  .replace(/\p{Extended_Pictographic}️?/gu, '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').replace(/^• \s*/gm, '• ').trim()

const atr = (d, kod) => (d?.attributes || []).find((a) => a.attr_code === kod)?.value

// ---------- gume ----------
const ZIMA = /WINTER|SNOW|ZIMSK|ULTRA ?GRIP|ESKIMO|NORDICCA|KRISTALL|WINTERCRAFT|ALPIN|BLIZZAK|POLARIS|WINGUARD|ICE|FROST|SNOWPROX|SNOWMASTER|WINTRAC|NIXIA WINTER|WINTERHAWK|SCORPION WINTER|SOTTOZERO|I FIT|W FIT|ARCTIC/
const CIJELA = /ALL ?SEASON|ALLSEASON|4 ?S\b|4SEASON|4 SEASON|CROSSCLIMATE|QUATRAC|CJELOGODI|MULTI ?SEASON|ALL ?WEATHER|KINERGY 4S|HA32|ALLWEATHER|AS\b/
function guma(t, d) {
  const T = bez(t).toUpperCase()
  // 185R14C je stara oznaka bez visine boka, a to je visina 80
  const st = T.match(/\b(\d{3}) ?R(\d{2})(C)?\b/)
  const m = T.match(/(\d{3})\/(\d{2})\/?R?Z?R?(\d{2})(C)?/) || (st && [st[0], st[1], '80', st[2], st[3]])
  if (!m) return null
  const broj = (a, b) => (+a > 0 ? +a : +b)
  const sir = broj(atr(d, 'sirina'), m[1]), vis = broj(atr(d, 'visina'), m[2]), pr = broj(atr(d, 'velicina-precnik-promjer'), m[3])
  const vrsta = atr(d, 'vrsta') || ''
  const sez = /Zim/.test(vrsta) ? 'zimske' : /All|Cjelo/.test(vrsta) ? 'cjelogodisnje' : /Ljet/.test(vrsta) ? 'ljetne'
    : ZIMA.test(T) ? 'zimske' : CIJELA.test(T) ? 'cjelogodisnje' : 'ljetne'
  const ind = [...T.matchAll(/(?<![-\w])(\d{2,3}(?:\/\d{2,3})?) ?([HJKLMNPQRSTUVWYZ])\b(?![+\d])/g)].find((x) => +x[1].split('/')[0] >= 60 && +x[1].split('/')[0] <= 125)
  const rijeci = T.split(' ')
  const brend = rijeci.map((w) => BREND[w]).find(Boolean) || d?.brand?.name || ''
  // Model gume: riječi između brenda i indeksa (TURANZA ALLSEASON 6)
  const iB = rijeci.findIndex((w) => BREND[w])
  const iI = ind ? rijeci.findIndex((w) => w === ind[0].split(' ')[0]) : -1
  const model = iB >= 0 ? rijeci.slice(iB + 1, iI > iB ? iI : undefined).filter((w) => !/^(XL|M\+S|ZIMSKA|ZIMSKE|LJETNA|LJETNE|GUMA|GUME|CJELOGODISNJE|CJELOGODISNJA|FR|RF|SUV)$/.test(w)).join(' ') : ''
  return {
    sir, vis, pr, c: m[4] ? 1 : 0, sez, br: brend, mod: lijepo(model),
    ...(ind ? { li: ind[1], si: ind[2] } : /^[HJKLMNPQRSTUVWYZ] /.test(atr(d, 'indeks-brzine') || '') ? { si: atr(d, 'indeks-brzine')[0] } : {}),
    ...(/\bXL\b/.test(T) ? { xl: 1 } : {}),
    ...(/\bSUV\b|4X4/.test(T) ? { suv: 1 } : {}),
    ...(/RUN ?FLAT|\bRFT\b|\bROF\b|\bSSR\b/.test(T) ? { rf: 1 } : {}),
    ...(atr(d, 'godiste-proizvodnje') ? { god: +atr(d, 'godiste-proizvodnje') } : {}),
  }
}
// ---------- felge ----------
function felga(t, d) {
  const T = bez(t).toUpperCase().replace(/,/g, ' ')
  const inc = +(atr(d, 'velicina-inch') || (T.match(/FELGE?\s+(1[3-9]|2[0-3])\b/) || T.match(/\b(1[4-9]|2[0-2])\b/) || [])[1] || 0)
  const ras = (atr(d, 'raspon-sarafa') || (T.match(/\b(\d)X(1\d{2}(?:\.\d)?)\b/) || [])[0] || '').toLowerCase().replace('x', '×')
  const j = atr(d, 'sirina-jot') || (T.match(/\b(\d(?:\.\d)?)J\b/) || [])[1]
  const et = atr(d, 'et') ?? (T.match(/\bET\s?(\d{2})\b/) || [])[1]
  const cb = atr(d, 'promjer-centralne-rupe') || (T.match(/\b(5\d|6\d|7\d)\.\d{1,2}\b/) || [])[0]
  const boja = atr(d, 'boja') || (/BLACK|CRN/.test(T) ? 'Crna' : '')
  const v = vozilaIz(t)
  // Ostatak naslova bez tehničkih oznaka: dizajn i vozila (VW SEBRING GOLF 6,7,8)
  const za = lijepo(bez(t).toUpperCase().replace(/^(ALU\s+)?FELGE\s+/, '').replace(/,/g, ', ')
    .replace(/\b\d{1,2}(?:\.\d)?J\b|\bET\s?\d{2}\b|\b\dX1\d{2}(?:\.\d)?\b|\b\d{2}\.\d{1,2}\b|\(UZA\/SIRA\)|\bI\b|\bBLACK\b|\bMATT?\b/g, ' ')
    .replace(/^\s*\d{2}\b/, '').replace(/\s+,/g, ',').replace(/,\s*(?=,|$)/g, '').replace(/\s+/g, ' ').replace(/^[ ,]+|[ ,]+$/g, ''))
  return {
    inc, za, ras, ...(j ? { j: String(j) } : {}), ...(et != null ? { et: +et } : {}), ...(cb ? { cb: String(cb) } : {}),
    ...(boja ? { boja } : {}), ...(/UZA\/SIRA|UZA SIRA|I 9\.5J|I 9J|I 10J/.test(T) ? { mix: 1 } : {}),
    ...(v.marke.length ? { v: v.marke } : {}), ...(v.modeli.length ? { mo: v.modeli } : {}),
    mat: atr(d, 'materijal') === 'Čelične' || /CELICN|LIM/.test(T) ? 'celik' : 'alu',
  }
}
// ---------- akumulatori ----------
function akumulator(t, d) {
  const T = bez(t).toUpperCase()
  const ah = +(atr(d, 'jacina-ah') || (T.match(/(\d{1,3})\s?AH\b/) || [])[1] || 0)
  const en = (T.match(/(\d{3,4})\s?EN\b/) || T.match(/\b(\d{3,4})A\b/) || [])[1]
  const rijeci = T.split(' ')
  const brend = rijeci.map((w) => BREND[w]).find(Boolean) || d?.brand?.name || ''
  const tip = /\bAGM\b/.test(T) ? 'AGM' : /\bEFB\b/.test(T) ? 'EFB' : 'Standard'
  const pol = /\bL\+|LIJEV/.test(T) ? 'L+' : /\bD\+|DESN/.test(T) ? 'D+' : ''
  return { ah, ...(en ? { en: +en } : {}), br: brend, tip, ...(pol ? { pol } : {}), ...(/AZIJ/.test(T) ? { az: 1 } : {}) }
}

// ---------- artikli ----------
const artikli = []
const opisi = {}
const logoi = {}
let bezDetalja = 0
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'
for (const x of svi) {
  const o = odjelKat[x.category_id] || 'servis'
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } else bezDetalja++
  if (d?.brand?.name && d.brand.icon_url) logoi[d.brand.name] = d.brand.icon_url
  const g = o === 'gume' ? guma(x.title, d) : null
  const fe = o === 'felge' ? felga(x.title, d) : null
  const ak = o === 'akumulatori' ? akumulator(x.title, d) : null
  const v = o === 'servis' ? vozilaIz(x.title) : null

  let naziv
  if (g) naziv = `${g.br} ${g.mod}`.trim()
  else if (fe) naziv = `${fe.mat === 'celik' ? 'Čelične' : 'Alu'} felge ${fe.inc}" ${fe.ras}`
  else if (ak) naziv = `${ak.br} ${lijepo(bez(x.title).toUpperCase().replace(/^AKUMULATOR\s+/, '').replace(new RegExp('^' + bez(ak.br).toUpperCase() + '\\s*'), '').replace(/\(.*?\)/g, '').replace(/\d{2,3}\s?AH\b.*$/, '').trim())}`.trim()
  else naziv = lijepo(x.title.replace(/,/g, ', ').replace(/\s+/g, ' '))

  let opis = ociscen(tekst(d?.additional?.description || ''))
  if (opis.length < 25) opis = ''
  const slikeOlx = (d?.images || x.images || []).map((u) => u.replace('/sm/', '/lg/'))
  const lokalne = [...LOKALNE].filter((s) => s.startsWith(x.id + '-')).sort()
  const slike = lokalne.length ? lokalne.map((s) => 'slike/' + s) : slikeOlx.map((u) => u.replace(CDN, '~'))
  const a = {
    id: x.id, n: naziv, ot: x.title, o, c: x.price || 0,
    s: slug(x.title) + '-' + x.id,
    ...(g ? { g } : {}), ...(fe ? { f: fe } : {}), ...(ak ? { a: ak } : {}),
    ...(v && v.marke.length ? { v: v.marke } : {}), ...(v?.sva ? { sv: 1 } : {}),
    ...(x.state === 'used' ? { u: 1 } : {}),
    q: d?.quantity ?? null, t: x.date, img: slike[0] || '',
    ...(d?.brand?.name && !g && !ak ? { b: d.brand.name } : {}),
  }
  artikli.push(a)
  ;(opisi[o] ||= {})[x.id] = { sl: slike.slice(0, 6), o: opis.slice(0, 1400), ...(d?.views ? { pr: d.views } : {}) }
}
artikli.sort((a, b) => b.t - a.t)
for (const a of artikli) delete a.t

const broj = (fn) => { const m = {}; for (const a of artikli) { const k = fn(a); if (k != null && k !== '' && k !== 0) m[k] = (m[k] || 0) + 1 }; return m }
const gume = artikli.filter((a) => a.g)
const fasete = {
  sir: broj((a) => a.g?.sir), vis: broj((a) => a.g?.vis), pr: broj((a) => a.g?.pr), sez: broj((a) => a.g?.sez), brG: broj((a) => a.g?.br),
  inc: broj((a) => a.f?.inc), ras: broj((a) => a.f?.ras), mF: (() => { const m = {}; for (const a of artikli) for (const v of a.f?.v || []) m[v] = (m[v] || 0) + 1; return m })(),
  ah: broj((a) => a.a?.ah), brA: broj((a) => a.a?.br), tip: broj((a) => a.a?.tip),
}
const odjeli = ODJELI.map((o) => ({ s: o.s, n: o.n, broj: artikli.filter((a) => a.o === o.s).length }))
const marke = Object.fromEntries(Object.entries(MARKE).map(([s, [n]]) => [s, n]))
writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, odjeli, fasete, marke, logoi, artikli }))
for (const [o, v] of Object.entries(opisi)) writeFileSync(join(VAN, `opis-${o}.json`), JSON.stringify(v))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const red = ['ID', 'Type', 'SKU', 'Name', 'Published', 'Description', 'In stock?', 'Stock', 'Regular price', 'Categories', 'Brands', 'Images', 'Attribute 1 name', 'Attribute 1 value(s)', 'Attribute 2 name', 'Attribute 2 value(s)', 'Attribute 3 name', 'Attribute 3 value(s)']
const linije = [red.join(',')]
const SEZ = { ljetne: 'Ljetne', zimske: 'Zimske', cjelogodisnje: 'Cjelogodišnje' }
for (const a of artikli) {
  const op = opisi[a.o][a.id]
  const slikeUrl = op.sl.map((s) => s.startsWith('slike/') ? 'https://hunar.ba/demo-autobecarevic/' + s : s.replace('~', CDN)).join(', ')
  const at = a.g ? [['Dimenzija', `${a.g.sir}/${a.g.vis} R${a.g.pr}`], ['Sezona', SEZ[a.g.sez]], ['Indeks', a.g.li ? a.g.li + a.g.si : '']]
    : a.f ? [['Veličina', a.f.inc + '"'], ['Raspon šarafa', a.f.ras], ['ET', a.f.et ?? '']]
      : a.a ? [['Kapacitet', a.a.ah + ' Ah'], ['Tip', a.a.tip], ['EN', a.a.en ?? '']] : [['', ''], ['', ''], ['', '']]
  linije.push(['', 'simple', 'olx-' + a.id, a.n + (a.g ? ` ${a.g.sir}/${a.g.vis} R${a.g.pr}` : ''), 1, op.o, 1, a.q ?? '', a.c,
    odjeli.find((o) => o.s === a.o).n, a.g?.br || a.a?.br || a.b || '', slikeUrl, ...at.flat()].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length}, bez detalja ${bezDetalja}`)
for (const o of odjeli) console.log(o.s, o.broj)
console.log('sezone', fasete.sez, 'promjeri', fasete.pr)
console.log('gume bez indeksa', gume.filter((a) => !a.g.li).map((a) => a.ot).slice(0, 8))
console.log('felge', fasete.inc, fasete.ras, fasete.mF)
console.log('akumulatori', fasete.ah, fasete.tip)
