// Pravi katalog za demo AUTODOM iz OLX podataka (javni api.olx.ba).
// node demoi/autodom/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/autodom/olx).
// Piše public/demo-autodom/podaci/katalog.json i opis-<odjel>.json,
// a WooCommerce CSV u <izvor>/woocommerce.csv (nije u gitu).
//
// Radnja prodaje uglavnom karoseriju i rasvjetu, pa se iz naslova čita
// za koje je vozilo dio: marka, model, godište, strana i pozicija.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-autodom/podaci'
mkdirSync(VAN, { recursive: true })
const LOKALNE = new Set(existsSync('public/demo-autodom/slike') ? readdirSync('public/demo-autodom/slike') : [])
const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))
const UKUPNO_PIK = (() => {
  const a = JSON.parse(readFileSync(join(IZVOR, 'agregacije.json'), 'utf8'))
  return a.categories.reduce((z, c) => z + c.count, 0)
})()

// ---------- odjeli i vrste dijelova ----------
const ODJELI = [
  { s: 'rasvjeta', n: 'Rasvjeta' },
  { s: 'branici', n: 'Branici i maske' },
  { s: 'limarija', n: 'Limarija' },
  { s: 'retrovizori', n: 'Retrovizori' },
  { s: 'tockovi', n: 'Gume i felge' },
  { s: 'unutrasnjost', n: 'Patosnice i ručke' },
  { s: 'servis', n: 'Motor i servis' },
]
// vrsta: [oznaka, ime množine, ime jednine, odjel]
const VRSTE = {
  far: ['Farovi', 'Far', 'rasvjeta'],
  stop: ['Štop lampe', 'Štop lampa', 'rasvjeta'],
  maglenka: ['Maglenke', 'Maglenka', 'rasvjeta'],
  zmigavac: ['Žmigavci', 'Žmigavac', 'rasvjeta'],
  branik: ['Branici', 'Branik', 'branici'],
  greda: ['Grede i nosači', 'Greda ili nosač', 'branici'],
  maska: ['Maske i rešetke', 'Maska ili rešetka', 'branici'],
  blatobran: ['Blatobrani', 'Blatobran', 'limarija'],
  hauba: ['Haube', 'Hauba', 'limarija'],
  veznilim: ['Vezni limovi', 'Vezni lim', 'limarija'],
  izolacija: ['Izolacije haube', 'Izolacija haube', 'limarija'],
  zastita: ['Zaštite motora', 'Zaštita motora', 'limarija'],
  lajsna: ['Lajsne i pragovi', 'Lajsna ili prag', 'limarija'],
  retrovizor: ['Retrovizori', 'Retrovizor', 'retrovizori'],
  staklo: ['Stakla retrovizora', 'Staklo retrovizora', 'retrovizori'],
  gume: ['Gume', 'Guma', 'tockovi'],
  felge: ['Felge', 'Felge', 'tockovi'],
  ratkape: ['Ratkape', 'Ratkape', 'tockovi'],
  patosnice: ['Patosnice', 'Patosnice', 'unutrasnjost'],
  rucke: ['Ručke i brave', 'Ručka ili brava', 'unutrasnjost'],
  kvacilo: ['Setovi kvačila', 'Set kvačila', 'servis'],
  remen: ['Zupčasti remeni', 'Set remena', 'servis'],
  filter: ['Filteri', 'Filter', 'servis'],
  ostalo: ['Ulja i oprema', 'Oprema', 'servis'],
}
const PO_KATEGORIJI = {
  939: 'rasvjeta', 964: 'rasvjeta', 2015: 'maglenka', 1541: 'zmigavac', 944: 'branik', 2459: 'greda', 2488: 'greda', 1439: 'maska',
  1456: 'blatobran', 1457: 'hauba', 1079: 'veznilim', 1751: 'izolacija', 2456: 'zastita', 1522: 'lajsna', 943: 'retrovizor',
  940: 'gume', 937: 'felge', 1454: 'ratkape', 1461: 'patosnice', 1614: 'rucke', 2062: 'rucke', 1474: 'kvacilo', 1760: 'remen', 1434: 'filter',
}
function vrstaOd(x) {
  const T = bez(x.title).toUpperCase()
  const v = PO_KATEGORIJI[x.category_id] || 'ostalo'
  if (v === 'rasvjeta') {
    if (/MAGLENK/.test(T)) return 'maglenka'
    if (/ZMIG/.test(T)) return 'zmigavac'
    return /STOP|STOPK|POZICIJA ZAD/.test(T) ? 'stop' : 'far'
  }
  if (v === 'retrovizor' && /^STAKLO/.test(T)) return 'staklo'
  if (v === 'branik' && /RESETK|MASK/.test(T)) return 'maska'
  return v
}

// ---------- vozila ----------
function bez(t) { return String(t).replace(/Đ/g, 'DJ').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '') }
const slug = (t) => bez(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

// slug marke: [ime, kako se piše u naslovima, modeli]
const MARKE = {
  vw: ['VW', ['VW', 'VOLKSWAGEN'], ['GOLF', 'PASSAT', 'POLO', 'CADDY', 'TIGUAN', 'TOURAN', 'TOUAREG', 'JETTA', 'T4', 'T5', 'T6', 'T7', 'CRAFTER', 'SHARAN', 'ARTEON', 'FOX', 'UP', 'BORA', 'LUPO', 'SCIROCCO', 'TAIGO', 'T-ROC', 'T-CROSS', 'AMAROK', 'CC']],
  audi: ['Audi', ['AUDI'], ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'TT']],
  bmw: ['BMW', ['BMW'], ['X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7']],
  mercedes: ['Mercedes-Benz', ['MERCEDES-BENZ', 'MERCEDES', 'MERC', 'MB'], ['ML', 'GL', 'GLA', 'GLB', 'GLC', 'GLE', 'GLK', 'CLA', 'CLS', 'CLK', 'VITO', 'SPRINTER', 'VIANO']],
  skoda: ['Škoda', ['SKODA'], ['OCTAVIA', 'FABIA', 'SUPERB', 'RAPID', 'ROOMSTER', 'YETI', 'KODIAQ', 'KAROQ', 'KAMIQ', 'SCALA', 'CITIGO']],
  opel: ['Opel', ['OPEL'], ['ASTRA', 'CORSA', 'INSIGNIA', 'VECTRA', 'ZAFIRA', 'MERIVA', 'MOKKA', 'VIVARO', 'MOVANO', 'COMBO', 'ANTARA', 'CROSSLAND', 'GRANDLAND', 'AGILA', 'ADAM', 'OMEGA']],
  renault: ['Renault', ['RENAULT', 'REN'], ['CLIO', 'MEGANE', 'SCENIC', 'LAGUNA', 'CAPTUR', 'KADJAR', 'KANGOO', 'TRAFIC', 'MASTER', 'TWINGO', 'TALISMAN', 'KOLEOS', 'FLUENCE', 'MODUS', 'ESPACE', 'THALIA']],
  peugeot: ['Peugeot', ['PEUGEOT', 'PEUG'], ['PARTNER', 'EXPERT', 'BOXER', 'RIFTER', 'BIPPER']],
  citroen: ['Citroën', ['CITROEN'], ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C8', 'BERLINGO', 'JUMPY', 'JUMPER', 'XSARA', 'NEMO', 'DS3', 'DS4']],
  ford: ['Ford', ['FORD'], ['FOCUS', 'FIESTA', 'MONDEO', 'KUGA', 'C-MAX', 'S-MAX', 'B-MAX', 'COURIER', 'MAVERICK', 'GALAXY', 'TRANSIT', 'CONNECT', 'FUSION', 'KA', 'PUMA', 'ECOSPORT', 'RANGER']],
  fiat: ['Fiat', ['FIAT'], ['PUNTO', 'PANDA', 'BRAVO', 'STILO', '500', 'DOBLO', 'DUCATO', 'TIPO', 'LINEA', 'FREEMONT', 'FIORINO']],
  toyota: ['Toyota', ['TOYOTA'], ['YARIS', 'COROLLA', 'AURIS', 'AVENSIS', 'RAV4', 'AYGO', 'HILUX', 'C-HR', 'VERSO']],
  hyundai: ['Hyundai', ['HYUNDAI'], ['I10', 'I20', 'I30', 'I40', 'IX20', 'IX35', 'TUCSON', 'ACCENT', 'ATOS', 'GETZ', 'KONA']],
  kia: ['Kia', ['KIA'], ['CEED', 'SPORTAGE', 'RIO', 'PICANTO', 'SORENTO', 'VENGA', 'CARENS', 'STONIC']],
  mazda: ['Mazda', ['MAZDA'], ['CX-3', 'CX-5']],
  nissan: ['Nissan', ['NISSAN'], ['QASHQAI', 'JUKE', 'X-TRAIL', 'MICRA', 'NOTE', 'NAVARA', 'PATHFINDER', 'ALMERA', 'PRIMERA', 'TERRANO']],
  dacia: ['Dacia', ['DACIA'], ['LOGAN', 'SANDERO', 'DUSTER', 'DOKKER', 'LODGY', 'JOGGER']],
  seat: ['Seat', ['SEAT'], ['IBIZA', 'LEON', 'ALTEA', 'TOLEDO', 'ALHAMBRA', 'ATECA', 'ARONA', 'CORDOBA']],
  honda: ['Honda', ['HONDA'], ['CIVIC', 'CR-V', 'ACCORD', 'JAZZ']],
  jeep: ['Jeep', ['JEEP'], ['CHEROKEE', 'COMPASS', 'RENEGADE', 'WRANGLER']],
  volvo: ['Volvo', ['VOLVO'], ['XC40', 'XC60', 'XC90', 'V40', 'V50', 'V60', 'V70', 'S40', 'S60', 'S80']],
  suzuki: ['Suzuki', ['SUZUKI'], ['SWIFT', 'VITARA', 'SX4']],
  mitsubishi: ['Mitsubishi', ['MITSUBISHI'], ['PAJERO', 'OUTLANDER', 'ASX', 'L200', 'COLT', 'LANCER']],
  landrover: ['Land Rover', ['LAND ROVER', 'RANGE ROVER'], ['DISCOVERY', 'FREELANDER', 'EVOQUE']],
  alfa: ['Alfa Romeo', ['ALFA ROMEO', 'ALFA'], ['147', '156', '159', 'GIULIETTA']],
  chevrolet: ['Chevrolet', ['CHEVROLET'], ['SPARK', 'AVEO', 'CRUZE', 'CAPTIVA']],
  iveco: ['Iveco', ['IVECO'], ['DAILY']],
  lancia: ['Lancia', ['LANCIA'], ['YPSILON']],
  mini: ['Mini', ['MINI COOPER', 'MINI'], []],
  smart: ['Smart', ['SMART'], []],
  porsche: ['Porsche', ['PORSCHE'], ['CAYENNE', 'MACAN']],
}
const MODEL_IME = {
  GOLF: 'Golf', PASSAT: 'Passat', POLO: 'Polo', CADDY: 'Caddy', TIGUAN: 'Tiguan', TOURAN: 'Touran', TOUAREG: 'Touareg', JETTA: 'Jetta', CRAFTER: 'Crafter', SHARAN: 'Sharan', ARTEON: 'Arteon', FOX: 'Fox', UP: 'Up', BORA: 'Bora', LUPO: 'Lupo', SCIROCCO: 'Scirocco', TAIGO: 'Taigo', 'T-ROC': 'T-Roc', 'T-CROSS': 'T-Cross', AMAROK: 'Amarok', CC: 'CC',
  VITO: 'Vito', SPRINTER: 'Sprinter', VIANO: 'Viano', 'C-MAX': 'C-Max', 'S-MAX': 'S-Max', 'B-MAX': 'B-Max', ECOSPORT: 'EcoSport', 'X-TRAIL': 'X-Trail', 'CR-V': 'CR-V', 'CX-3': 'CX-3', 'CX-5': 'CX-5', 'C-HR': 'C-HR',
  I10: 'i10', I20: 'i20', I30: 'i30', I40: 'i40', IX20: 'ix20', IX35: 'ix35',
}
const modelIme = (m) => MODEL_IME[m] || (/\d/.test(m) || m.length <= 3 && !['RIO', 'KA'].includes(m) ? m : m[0] + m.slice(1).toLowerCase())
const RIMSKI = { II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8 }

// "mer.e-class" -> "Mercedes E klasa"
const prosiri = (t) => t.replace(/\bmer\.\s?/gi, 'Mercedes ').replace(/\bmer\b/gi, 'Mercedes').replace(/\bpg\b/gi, 'Peugeot').replace(/\bopl\b-?/gi, 'Opel ')
  .replace(/\bbmw-(\d)/gi, 'BMW $1').replace(/\b([abcemsg])[- ]class\b/gi, (_, k) => k.toUpperCase() + ' klasa')

function priprema(naslov) {
  return ' ' + bez(prosiri(naslov)).toUpperCase().replace(/[,;/()+_"]|\.(?!\d)/g, ' ').replace(/\s+/g, ' ') + ' '
}

function vozilaIz(naslov) {
  const T = priprema(naslov)
  const marke = new Set()
  const modeli = []
  const dodaj = (marka, model) => { marke.add(marka); if (model && !modeli.some((m) => m[0] === marka && m[1] === model)) modeli.push([marka, model]) }
  for (const [s, [, al]] of Object.entries(MARKE)) if (al.some((a) => T.includes(' ' + a + ' '))) marke.add(s)
  for (const [s, [, , lista]] of Object.entries(MARKE)) {
    for (const m of lista) {
      if (!T.includes(' ' + m + ' ')) continue
      // Kratke ili brojčane oznake važe samo uz svoju marku (A3, 500, UP, KA, CC, C4)
      if ((m.length <= 3 || /^\d+$/.test(m)) && !marke.has(s)) continue
      dodaj(s, modelIme(m))
    }
  }
  // Golf 7 VII -> "Golf 7"
  const golf = T.match(/ GOLF (?:PLUS )?(\d|II|III|IV|V|VI|VII|VIII)(?= )/)
  if (golf) {
    const g = RIMSKI[golf[1]] || +golf[1]
    if (g >= 2 && g <= 8) {
      const i = modeli.findIndex((m) => m[1] === 'Golf')
      if (i >= 0) modeli[i] = ['vw', `Golf ${g}`]
      else dodaj('vw', `Golf ${g}`)
    }
  }
  if (marke.has('peugeot')) for (const m of T.match(/ (10[678]|20[678]|30[1678]|40[67]|508|607|2008|3008|5008)(?= )/g) || []) {
    // "2008-2012" je godište, ne model
    if (!new RegExp(m.trim() + ' ?-').test(T)) dodaj('peugeot', m.trim())
  }
  if (marke.has('bmw')) {
    const s = T.match(/ (?:BMW|SERIJA) ([1-7])(?= )/)
    const kod = T.match(/ (E36|E46|E8[17]|E9[0-3]|E39|E6[0135]|F[123]\d|G[1234]\d)(?= )/)
    const KOD = { E36: 3, E46: 3, E81: 1, E87: 1, E90: 3, E91: 3, E92: 3, E93: 3, E39: 5, E60: 5, E61: 5, E63: 6, E65: 7 }
    const F = { F10: 5, F11: 5, F20: 1, F21: 1, F30: 3, F31: 3, F32: 4, F34: 3, F36: 4, F22: 2, F25: null, G20: 3, G21: 3, G30: 5, G31: 5, G11: 7 }
    const n = s ? +s[1] : kod ? KOD[kod[1]] ?? F[kod[1]] : null
    if (n) dodaj('bmw', `Serija ${n}`)
  }
  if (marke.has('mercedes')) {
    const kl = T.match(/ (A|B|C|E|S|G|V) (?:KLASA|CLASS|CLASSE)(?= )/) || T.match(/ (?:BENZ|MERCEDES|MB) (A|B|C|E|S) (?=W\d{3})/)
    const w = T.match(/ [WSC]\s?(16[89]|17[67]|24[567]|20[2-6]|21[0-4]|22[0-3])(?= )/)
    const n = w ? +w[1] : 0
    const poKodu = !n ? null : [168, 169, 176, 177].includes(n) ? 'A' : [245, 246, 247].includes(n) ? 'B' : n >= 202 && n <= 206 ? 'C' : n >= 210 && n <= 214 ? 'E' : n >= 220 ? 'S' : null
    const k = kl?.[1] || poKodu
    if (k) dodaj('mercedes', `${k} klasa`)
  }
  if (marke.has('mazda')) { const m = T.match(/ MAZDA ([2356])(?= )/); if (m) dodaj('mazda', `Mazda ${m[1]}`) }
  if (T.includes(' GRAND VITARA ')) dodaj('suzuki', 'Grand Vitara')
  if (T.includes(' GRAND CHEROKEE ')) { const i = modeli.findIndex((m) => m[1] === 'Cherokee'); if (i >= 0) modeli.splice(i, 1); dodaj('jeep', 'Grand Cherokee') }
  if (T.includes(' RANGE ROVER ')) dodaj('landrover', 'Range Rover')
  return { marke: [...marke], modeli, sva: /ZA SVE |ZA SVA |SVE TIPOVE|SVE VRSTE|SVE MODELE/.test(T) }
}

// "2012-2016", "2009-", "011-14", "06-013", "98-01"
function godineIz(naslov) {
  const m = naslov.match(/(?<![\d.W-])((?:19|20)\d\d|0\d\d|\d\d)\.?\s?-\s?((?:19|20)\d\d|0\d\d|\d\d)?(?![\dWw])/)
  if (!m) return null
  const god = (s) => (s == null ? null : s.length === 4 ? +s : s.length === 3 ? 2000 + +s : +s > 40 ? 1900 + +s : 2000 + +s)
  const od = god(m[1]), dok = god(m[2])
  if (od < 1975 || od > 2026 || (dok != null && (dok < od || dok > 2027))) return null
  return dok == null ? [od] : [od, dok]
}

function stranaIz(naslov) {
  const T = priprema(naslov)
  const l = / (LIJEV[AIOE]?|LJEV[AI]|LIJ|LX|SX) /.test(T), d = / (DESN[AIOE]?|DES|DX) /.test(T)
  if (/ D ?L | L ?D |LIJEV\w* I DESN/.test(T)) return null
  return l && !d ? 'L' : d && !l ? 'D' : null
}
function pozicijaIz(naslov) {
  const T = priprema(naslov)
  const p = / (PREDNJ\w*|PRED|PR) /.test(T), z = / (ZADNJ\w*|ZAD) /.test(T)
  return p && !z ? 'prednji' : z && !p ? 'zadnji' : null
}

// ---------- proizvođači dijelova ----------
const BREND = {
  GLEDRING: 'Gledring', RIGUM: 'Rigum', FROGUM: 'Frogum', DEPO: 'Depo', MARELLI: 'Marelli', VALEO: 'Valeo', HELLA: 'Hella', TYC: 'TYC',
  SACHS: 'Sachs', LUK: 'LuK', CONTINENTAL: 'Continental', MANN: 'Mann-Filter', CASTROL: 'Castrol', MOBILTECH: 'Mobiltech', BOSCH: 'Bosch',
  SAVA: 'Sava', LEAO: 'Leao', NEXEN: 'Nexen', HANKOOK: 'Hankook', MICHELIN: 'Michelin', PIRELLI: 'Pirelli', BRIDGESTONE: 'Bridgestone', GOODYEAR: 'Goodyear',
  MATADOR: 'Matador', KUMHO: 'Kumho', FULDA: 'Fulda', DUNLOP: 'Dunlop', BARUM: 'Barum', TIGAR: 'Tigar', FIRESTONE: 'Firestone', PETLAS: 'Petlas', SEMPERIT: 'Semperit', LINGLONG: 'Linglong', AUSTONE: 'Austone', SAILUN: 'Sailun',
}

// ---------- uredan naziv iz naslova ----------
const SKRACENICE = [
  [/\bretr\.?(?=\s|$)/gi, 'retrovizora'], [/\bret\.?(?=\s|$)/gi, 'retrovizora'], [/\bžmig\./gi, 'žmigavac '], [/\bzmig\./gi, 'žmigavac '],
  [/\bzad\.?\s?br\./gi, 'zadnjeg branika '], [/\bpr\.\s?br\./gi, 'prednjeg branika '], [/\bpr\.?(?=\s|$)/gi, 'prednji'], [/\bzad\.?(?=\s|$)/gi, 'zadnji'],
  [/\bren\.?(?=\s|$)/gi, 'Renault'], [/\bdx\b/gi, 'desni'], [/\b(lx|sx)\b/gi, 'lijevi'], [/(\d)vr\./gi, '$1 vrata'], [/\bbr\.(?=\s)/gi, 'branika'],
  [/\s*-?\s*AUTODOM\b/gi, ''], [/\bAKCIJA\b\s*!*/gi, ''], [/!+/g, ''],
]
const VELIKA = new Set(['LED', 'XENON', 'GTI', 'GTD', 'TDI', 'TSI', 'TFSI', 'FSI', 'CDI', 'HDI', 'CRDI', 'AMG', 'RS', 'GT', 'ST', 'FR', 'XL', 'SUV', 'PVC', 'ABS', 'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'DRL', 'PDC', 'LL', 'HP', 'HP2', 'PK', 'NF', 'N-F', 'LK', 'DSG', 'MPV', 'SW', 'EU', 'UK'])
const ZAMJENA = {
  stoplampa: 'štop lampa', štoplampa: 'štop lampa', stopka: '', zastita: 'zaštita', resetka: 'rešetka', zupcatrog: 'zupčastog', zupčatrog: 'zupčastog', zupcasti: 'zupčasti', zupcastog: 'zupčastog', kvacila: 'kvačila', rucka: 'ručka', nosac: 'nosač', zmigavac: 'žmigavac', podmetac: 'podmetač', podmetaci: 'podmetači', crna: 'crna', krom: 'krom', srebrena: 'srebrna', feluge: '', felge: 'felge', treci: 'treći', prostiraci: 'prostirači',
}
function lijepo(naslov) {
  let t = prosiri(naslov).replace(/^(retr|ret)\b\.?/i, 'Retrovizor')
  for (const [r, z] of SKRACENICE) t = t.replace(r, z)
  const imena = new Map()
  for (const [, [n, al, modeli]] of Object.entries(MARKE)) {
    for (const a of al) if (!a.includes(' ')) imena.set(a, a === 'MB' ? 'MB' : n)
    for (const m of modeli) imena.set(m, modelIme(m))
  }
  for (const [k, v] of Object.entries(BREND)) imena.set(k, v)
  for (const v of ['VITARA', 'CHEROKEE', 'RANGE', 'ROVER', 'LAND', 'PLUS', 'GRAND', 'PICASSO', 'SPORTBACK', 'AIRCROSS', 'MULTIVAN', 'TRANSPORTER', 'ALFA', 'ROMEO', 'CUPRA', 'BENZ', 'TITANIUM', 'EDGE', 'CASTROL', 'ESKIMO', 'WINGUARD', 'ACRO']) if (!imena.has(v)) imena.set(v, v[0] + v.slice(1).toLowerCase())
  const rijeci = t.replace(/,/g, ', ').replace(/\s+/g, ' ').trim().split(' ')
  const out = rijeci.map((w, i) => {
    if (/^[abcesg]$/i.test(w) && /^(mercedes|benz)/i.test(bez(rijeci[i - 1] || ''))) return w.toUpperCase()
    const cist = w.replace(/[^\p{L}\p{N}+/.-]/gu, '')
    const k = bez(cist).toUpperCase()
    if (imena.has(k)) return w.replace(cist, imena.get(k))
    if (VELIKA.has(k) || k === 'V') return w.toUpperCase()
    if (/\d/.test(w)) return /^i\d|^ix\d/i.test(w) ? w.toLowerCase() : /^\d+-/.test(w) ? w : w.toUpperCase()
    if (k === 'KLASA' || k === 'KARAVAN') return w.toLowerCase()
    const m = w.toLowerCase()
    return ZAMJENA[m] ?? m
  }).filter(Boolean).join(' ').replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').replace(/[\s,–-]+$/, (z) => (z.trim() === '-' ? '-' : '')).trim()
  return out ? out[0].toUpperCase() + out.slice(1) : naslov
}

// ---------- gume i felge ----------
function guma(t) {
  const m = bez(t).toUpperCase().match(/(\d{3})\/(\d{2}) ?Z?R ?(\d{2})/)
  if (!m) return null
  const T = bez(t).toUpperCase()
  return { dim: `${m[1]}/${m[2]} R${m[3]}`, pr: +m[3], sez: /ZIMSK|WINTER|ESKIMO|WINGUARD|SNOW/.test(T) ? 'Zimska' : /ALL ?SEASON|4S|CJELOGODI/.test(T) ? 'Cjelogodišnja' : 'Ljetna' }
}
function felga(t) {
  const T = bez(t).toUpperCase()
  const ras = (T.match(/\b(\d)X(1\d{2}(?:\.\d)?)\b/) || [])
  const inc = (T.match(/\b(1[4-9]|2[0-3])\s?(?:"|''|COL)/) || T.match(/\b\dX1\d{2}(?:\.\d)? (1[4-9]|2[0-3])\b/) || T.match(/\b(1[4-9]|2[0-2])\b/) || [])[1]
  return { ...(inc ? { pr: +inc } : {}), ...(ras[0] ? { ras: `${ras[1]}×${ras[2]}` } : {}) }
}

const atr = (d, kod) => (d?.attributes || []).find((a) => a.attr_code === kod)?.value

// ---------- artikli ----------
const artikli = []
const opisi = {}
let bezDetalja = 0
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'
for (const x of svi) {
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } else bezDetalja++
  const vr = vrstaOd(x)
  const o = VRSTE[vr][2]
  const v = vozilaIz(x.title)
  const g = godineIz(x.title)
  const strana = stranaIz(x.title)
  const poz = ['branik', 'greda', 'lajsna', 'maglenka', 'rucke', 'patosnice'].includes(vr) ? pozicijaIz(x.title) : null
  const T = priprema(x.title)
  const br = Object.entries(BREND).find(([k]) => T.includes(' ' + k + ' '))?.[1]
  const gu = vr === 'gume' ? guma(x.title) : null
  const fe = vr === 'felge' ? felga(x.title) : null

  const slikeOlx = (d?.images?.length ? d.images : x.images || []).map((u) => u.replace('/sm/', '/lg/'))
  const lokalne = [...LOKALNE].filter((s) => s.startsWith(x.id + '-')).sort()
  const slike = lokalne.length ? lokalne.map((s) => 'slike/' + s) : slikeOlx.map((u) => u.replace(CDN, '~'))
  // Mala slika za kartice: lokalna ako postoji, inače OLX "sm"
  const mala = lokalne.length ? slike[0] : (x.image || (d?.images?.[0] || x.images?.[0] || '').replace('/lg/', '/sm/')).replace(CDN, '~')

  const sij = atr(d, 'sijalica')
  const a = {
    id: x.id, s: slug(x.title) + '-' + x.id, n: lijepo(x.title), ot: x.title, vr, c: x.price ? Math.round(x.price * 100) / 100 : 0,
    img: mala,
    ...(v.marke.length ? { m: v.marke } : {}),
    ...(v.modeli.length ? { mo: v.modeli.map(([marka, ime]) => `${marka}:${ime}`) } : {}),
    ...(g ? { g } : {}), ...(strana ? { st: strana } : {}), ...(poz ? { pz: poz } : {}),
    ...(br ? { br } : {}), ...(v.sva || !x.price ? { sv: 1 } : {}),
    ...(gu ? { gu } : {}), ...(fe ? { fe } : {}),
    ...(x.state === 'used' ? { u: 1 } : {}),
    t: x.date,
  }
  artikli.push(a)
  ;(opisi[o] ||= {})[x.id] = {
    sl: slike.slice(0, 5),
    ...(sij && sij !== 'Obična' ? { sij } : {}),
  }
}
artikli.sort((a, b) => b.t - a.t)
for (const a of artikli) delete a.t

const odjeli = ODJELI.map((o) => ({ ...o, broj: artikli.filter((a) => VRSTE[a.vr][2] === o.s).length }))
const vrste = Object.fromEntries(Object.entries(VRSTE).map(([s, [n, j, odjel]]) => [s, { n, j, o: odjel, broj: artikli.filter((a) => a.vr === s).length }]))
const marke = Object.fromEntries(Object.entries(MARKE).map(([s, [n]]) => [s, n]))
writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, naPiku: UKUPNO_PIK, odjeli, vrste, marke, artikli }))
for (const [o, v] of Object.entries(opisi)) writeFileSync(join(VAN, `opis-${o}.json`), JSON.stringify(v))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const linije = [['ID', 'Type', 'SKU', 'Name', 'Published', 'Regular price', 'Categories', 'Brands', 'Images', 'Attribute 1 name', 'Attribute 1 value(s)', 'Attribute 2 name', 'Attribute 2 value(s)', 'Attribute 3 name', 'Attribute 3 value(s)'].join(',')]
for (const a of artikli) {
  const op = opisi[VRSTE[a.vr][2]][a.id]
  const slikeUrl = op.sl.map((s) => (s.startsWith('slike/') ? 'https://hunar.ba/demo-autodom/' + s : s.replace('~', CDN))).join(', ')
  linije.push(['', 'simple', 'olx-' + a.id, a.n, 1, a.c || '', `${odjeli.find((o) => o.s === VRSTE[a.vr][2]).n} > ${VRSTE[a.vr][0]}`, a.br || '', slikeUrl,
    'Marka vozila', (a.m || []).map((m) => marke[m]).join(', '), 'Model', (a.mo || []).map((m) => m.split(':')[1]).join(', '),
    'Godište', a.g ? a.g.join('-') : ''].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length} (na PIK-u ${UKUPNO_PIK}), bez detalja ${bezDetalja}`)
for (const o of odjeli) console.log(o.s, o.broj)
const bezMarke = artikli.filter((a) => !a.m && !a.sv && !['gume', 'ratkape', 'ostalo'].includes(a.vr))
console.log('bez marke', bezMarke.length, bezMarke.slice(0, 12).map((a) => a.ot))
console.log('bez modela', artikli.filter((a) => a.m && !a.mo).length, artikli.filter((a) => a.m && !a.mo).slice(0, 14).map((a) => a.ot))
console.log('bez godista', artikli.filter((a) => !a.g).length)
console.log(artikli.filter((_, i) => i % 40 === 0).map((a) => `${a.ot}  =>  ${a.n} | ${a.mo || ''} | ${a.g || ''} ${a.st || ''} ${a.pz || ''}`).join('\n'))
