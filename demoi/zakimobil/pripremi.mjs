// Pravi katalog za demo ZakiMobil iz OLX podataka (javni api.olx.ba).
// node demoi/zakimobil/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/zakimobil/olx).
// Piše public/demo-zakimobil/podaci/katalog.json i opis-<grupa>.json,
// a WooCommerce CSV u <izvor>/woocommerce.csv (nije u gitu).
//
// Naslovi na OLX-u su velikim slovima i nabrajaju vozila ("PREDNJI DISK SEAT TOLEDO
// VW CADDY GOLF 3"). Ovdje se rastave na naziv dijela, vozila (marka i model) i ostatak
// (motor, kataloški broj), da web shop može filtrirati po vozilu.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-zakimobil/podaci'
mkdirSync(VAN, { recursive: true })
const LOKALNE = new Set(existsSync('public/demo-zakimobil/slike') ? readdirSync('public/demo-zakimobil/slike') : [])

const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))

// ---------- kategorije: OLX podkategorije složene u odjele web shopa ----------
const GRUPE = [
  { s: 'kocnice', n: 'Kočnice', kat: [1472, 1441, 1487, 972] },
  { s: 'ovjes', n: 'Ovjes i upravljanje', kat: [1618, 1462, 2107, 1435, 1624, 2571, 2321] },
  { s: 'motor', n: 'Motor, remenje i turbo', kat: [1760, 2101, 2320, 1789, 2138, 2128, 1448, 1478, 1477, 2106, 1766, 2141, 1475, 1444, 945] },
  { s: 'filteri', n: 'Filteri i servis', kat: [1455, 1434, 1868, 2607, 942] },
  { s: 'hladjenje', n: 'Hlađenje i klima', kat: [1469, 1524, 1622, 1749, 1480, 2069] },
  { s: 'elektrika', n: 'Elektrika i paljenje', kat: [1768, 1438, 1726, 1442, 1470, 2491, 1450, 1599, 2558, 1451, 1565] },
  { s: 'kvacilo', n: 'Kvačilo i prenos', kat: [1474, 1621, 1433, 1490] },
  { s: 'karoserija', n: 'Karoserija, svjetla i brisači', kat: [2012, 939, 1614, 1440, 2518, 2152, 2094, 1079, 943, 1457, 2459, 1461] },
  { s: 'felge', n: 'Felge i gume', kat: [937, 940] },
  { s: 'ostalo', n: 'Alat i ostalo', kat: [947, 1615] },
]
// Kraća imena podkategorija (OLX dodaje "za automobile").
const IME_KAT = {
  1472: 'Diskovi i pločice', 1441: 'Pakne', 1487: 'Kočioni cilindri', 972: 'Dijelovi za kombije',
  1618: 'Lafete i kugle', 1462: 'Amortizeri i opruge', 2107: 'Krajnice i spone', 1435: 'Ležajevi', 1624: 'Glavčine', 2571: 'Manžetne letve', 2321: 'Stabilizatori',
  1760: 'Servisni setovi remena', 2101: 'Zupčasti remen i pumpa', 1789: 'Dihtunzi', 2138: 'Klipovi i karike', 2128: 'Nosači motora i mjenjača', 1448: 'Pumpe vode i goriva',
  1478: 'Dizne i injektori', 1477: 'EGR i senzori pritiska', 2106: 'Usisna grana', 1766: 'Karteri', 2141: 'Semerinzi', 1475: 'Protokomjeri', 1444: 'Karburatori', 945: 'Auspuh', 2320: 'Crijeva i interkuler',
  1455: 'Mali servis', 1434: 'Filteri', 1868: 'Filteri za kamione', 2607: 'Aditivi i hemija', 942: 'Sprejevi i njega',
  1469: 'Hladnjaci i termostati', 1524: 'Klima i grijanje', 1622: 'Kompresori klime', 1749: 'Hladnjak grijanja', 1480: 'Hladnjaci motora', 2069: 'Termostati',
  1768: 'Alternatori i anlaseri', 1438: 'Anlaseri i bendiksi', 1726: 'Svjećice', 1442: 'Bobine', 1470: 'Senzori i prekidači', 2491: 'Elektronika', 1450: 'Prekidači paljenja',
  1599: 'Kablovi', 2558: 'Svjetla tablice', 1451: 'Instrument table', 1565: 'Radio i multimedija',
  1474: 'Kvačila', 1621: 'Kardani', 1433: 'Mjenjač', 1490: 'Poluosovine',
  2012: 'Metlice brisača', 939: 'Farovi i štopke', 1614: 'Brave', 1440: 'Nosači metlica', 2518: 'Prskalice', 2152: 'Brizgaljke', 2094: 'Podizači stakla',
  1079: 'Maske', 943: 'Retrovizori', 1457: 'Hauba i gepek', 2459: 'Odbojnici', 1461: 'Patosnice',
  937: 'Felge', 940: 'Gume', 947: 'Ostali dijelovi', 1615: 'Alat za radionicu',
}
const grupaKat = {}
for (const g of GRUPE) for (const k of g.kat) grupaKat[k] = g.s

const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)
const bezKvacica = (t) => t.replace(/Đ/g, 'DJ').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '')

// ---------- vozila ----------
// Marka: [ime, aliasi], modeli: token (bez kvačica, velika slova) -> ime modela.
const M = (lista) => Object.fromEntries(lista.map((x) => (Array.isArray(x) ? x : [x.toUpperCase().replace(/\s+/g, ' '), x])))
const MARKE = {
  vw: { n: 'VW', a: ['VW', 'VOLKSWAGEN', 'VOLKSWAGON'], m: M(['Golf', 'Passat', 'Polo', 'Caddy', 'Touran', 'Transporter', 'Bora', 'Jetta', 'Sharan', 'Tiguan', 'Touareg', ['TOURAG', 'Touareg'], ['TOURAGE', 'Touareg'], 'Vento', ['PASAT', 'Passat'], ['T-4', 'Transporter'], 'LT', 'Crafter', 'Up', 'Fox', 'Lupo', 'Scirocco', 'CC', 'Amarok', 'Arteon', 'Beetle', 'Multivan', 'Caravelle', 'Eos', 'Phaeton', ['T4', 'Transporter'], ['T5', 'Transporter'], ['T6', 'Transporter']]) },
  audi: { n: 'Audi', a: ['AUDI'], m: M(['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'TT', '80', '100', 'Allroad']) },
  skoda: { n: 'Škoda', a: ['SKODA'], m: M(['Octavia', 'Fabia', 'Superb', 'Rapid', 'Roomster', 'Yeti', 'Kodiaq', 'Karoq', 'Felicia', 'Favorit', 'Scala', 'Kamiq', 'Citigo']) },
  seat: { n: 'Seat', a: ['SEAT'], m: M(['Ibiza', 'Leon', 'Toledo', 'Altea', 'Alhambra', 'Cordoba', 'Arosa', 'Ateca', 'Arona', 'Tarraco', 'Exeo', 'Inca']) },
  cupra: { n: 'Cupra', a: ['CUPRA'], m: M(['Formentor', 'Born']) },
  opel: { n: 'Opel', a: ['OPEL'], m: M(['Astra', 'Corsa', 'Vectra', 'Zafira', 'Insignia', 'Meriva', 'Omega', 'Kadett', 'Ascona', 'Vivaro', 'Movano', 'Combo', 'Mokka', 'Agila', 'Frontera', 'Tigra', 'Signum', 'Antara', 'Calibra']) },
  peugeot: { n: 'Peugeot', a: ['PEUGEOT', 'PEZO'], m: M(['106', '107', '108', '205', '206', '207', '208', '2008', '306', '307', '308', '3008', '405', '406', '407', '508', '5008', '605', '607', '806', '807', 'Partner', 'Expert', 'Boxer', 'Bipper', 'Rifter']) },
  citroen: { n: 'Citroën', a: ['CITROEN'], m: M(['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C8', 'Berlingo', 'Xsara', 'Xantia', 'Saxo', 'Jumper', 'Jumpy', 'Nemo', 'Picasso', 'C15', 'ZX', 'BX', 'DS3', 'DS4', 'DS5']) },
  renault: { n: 'Renault', a: ['RENAULT', 'RENO'], m: M(['Clio', 'Megane', ['MEGAN', 'Megane'], 'Scenic', 'Laguna', 'Kangoo', ['KANGO', 'Kangoo'], 'Twingo', 'Master', ['MASTE', 'Master'], 'Trafic', 'Espace', 'Captur', 'Kadjar', 'Talisman', 'Modus', 'Thalia', 'Safrane', 'Fluence', 'Koleos', '19', '21']) },
  dacia: { n: 'Dacia', a: ['DACIA'], m: M(['Logan', 'Sandero', 'Duster', 'Supernova', 'Solenza', 'Lodgy', 'Dokker']) },
  fiat: { n: 'Fiat', a: ['FIAT'], m: M(['Punto', 'Panda', 'Doblo', 'Ducato', 'Stilo', 'Bravo', 'Brava', 'Marea', 'Palio', 'Siena', '500', 'Tipo', 'Uno', 'Croma', 'Idea', 'Multipla', 'Seicento', 'Cinquecento', 'Ulysse', 'Qubo', 'Fiorino', 'Scudo', 'Linea', 'Sedici', 'Albea']) },
  lancia: { n: 'Lancia', a: ['LANCIA'], m: M(['Lybra', 'Ypsilon', 'Delta', 'Musa', 'Thesis', 'Kappa']) },
  alfa: { n: 'Alfa Romeo', a: ['ALFA'], m: M(['147', '156', '159', '166', 'Giulietta', 'Mito', '145', '146']) },
  ford: { n: 'Ford', a: ['FORD'], m: M(['Focus', 'Fiesta', 'Mondeo', 'Transit', 'Ka', 'Escort', 'Scorpio', 'Cougar', 'Fusion', 'Galaxy', 'S-Max', 'C-Max', 'Kuga', 'Tourneo', 'Puma', 'Sierra', 'Orion', 'Connect', 'Ranger', 'B-Max']) },
  mazda: { n: 'Mazda', a: ['MAZDA'], m: M(['2', '3', '5', '6', '121', '323', '626', 'CX3', ['CX-3', 'CX3'], 'CX5', ['CX-5', 'CX5'], 'CX7', ['CX-7', 'CX7'], 'CX9', ['CX-9', 'CX9'], 'MX5', 'Premacy', 'Tribute']) },
  toyota: { n: 'Toyota', a: ['TOYOTA'], m: M(['Corolla', 'Auris', 'Avensis', 'Yaris', 'RAV4', 'Verso', 'Hiace', 'Hilux', 'Land Cruiser', 'Liteace', 'Camry', 'Carina', 'Celica', 'Prius', 'Aygo', 'Previa', 'Starlet', 'Proace']) },
  lexus: { n: 'Lexus', a: ['LEXUS'], m: M(['LS', 'IS', 'GS', 'RX']) },
  nissan: { n: 'Nissan', a: ['NISSAN'], m: M(['Micra', 'Almera', 'Primera', 'Qashqai', 'X-Trail', 'Note', 'Juke', 'Navara', 'Primastar', 'Patrol', 'Terrano', 'Sunny', 'Interstar', 'Kubistar', 'Pathfinder', 'Tiida']) },
  honda: { n: 'Honda', a: ['HONDA'], m: M(['Civic', 'Accord', 'Jazz', 'CR-V', ['CRV', 'CR-V'], 'HR-V']) },
  hyundai: { n: 'Hyundai', a: ['HYUNDAI'], m: M(['i10', 'i20', 'i30', 'i40', 'ix35', 'Tucson', 'Santa Fe', 'Accent', 'Getz', 'Elantra', 'Atos', 'Matrix', 'H1', 'Sonata']) },
  kia: { n: 'Kia', a: ['KIA'], m: M(['Ceed', 'Rio', 'Sportage', 'Picanto', 'Sorento', 'Carens', 'Venga', 'Soul', 'Cerato', 'Optima']) },
  mercedes: { n: 'Mercedes-Benz', a: ['MERCEDES', 'MERCEDES-BENZ', 'MB'], m: M([['A', 'A klasa'], ['B', 'B klasa'], ['C', 'C klasa'], ['E', 'E klasa'], ['S', 'S klasa'], 'Vito', 'Sprinter', 'Viano', 'CLA', 'CLK', 'ML', 'GLA', 'GLC', 'GLK', 'Atego', ['W168', 'A klasa'], ['W169', 'A klasa'], ['W176', 'A klasa'], ['W245', 'B klasa'], ['W202', 'C klasa'], ['W203', 'C klasa'], ['W204', 'C klasa'], ['W205', 'C klasa'], ['W124', 'E klasa'], ['W210', 'E klasa'], ['W211', 'E klasa'], ['W212', 'E klasa'], ['W220', 'S klasa'], ['W221', 'S klasa'], ['W163', 'ML'], ['W164', 'ML'], ['W639', 'Vito'], ['W118', 'CLA'], ['W117', 'CLA']]) },
  bmw: { n: 'BMW', a: ['BMW'], m: M([['1', 'Serija 1'], ['3', 'Serija 3'], ['5', 'Serija 5'], ['7', 'Serija 7'], 'X1', 'X3', 'X5', 'X6', 'Z3', 'Z4', ['E30', 'Serija 3'], ['E36', 'Serija 3'], ['E46', 'Serija 3'], ['E90', 'Serija 3'], ['F30', 'Serija 3'], ['E39', 'Serija 5'], ['E60', 'Serija 5'], ['F10', 'Serija 5'], ['E87', 'Serija 1'], ['F20', 'Serija 1'], ['E38', 'Serija 7']]) },
  mini: { n: 'Mini', a: ['MINI'], m: M(['Cooper', 'One', 'Countryman']) },
  volvo: { n: 'Volvo', a: ['VOLVO'], m: M(['S40', 'S60', 'S80', 'V40', 'V50', 'V70', 'XC60', 'XC70', 'XC90', 'C30']) },
  suzuki: { n: 'Suzuki', a: ['SUZUKI'], m: M(['Samurai', 'Vitara', 'Swift', 'Jimny', 'Ignis', 'SX4', 'Baleno', 'Alto', 'Liana', ['WAGON', 'Wagon R']]) },
  mitsubishi: { n: 'Mitsubishi', a: ['MITSUBISHI'], m: M(['L200', 'L300', 'Pajero', 'Lancer', 'Colt', 'Carisma', 'Outlander', 'Galant', 'ASX']) },
  subaru: { n: 'Subaru', a: ['SUBARU'], m: M(['Forester', 'Impreza', 'Legacy', 'Outback']) },
  chevrolet: { n: 'Chevrolet', a: ['CHEVROLET', 'DAEWOO'], m: M(['Aveo', 'Lacetti', 'Kalos', 'Matiz', 'Spark', 'Cruze', 'Captiva', 'Nubira', 'Lanos', 'Nexia', 'Tacuma', 'Epica']) },
  porsche: { n: 'Porsche', a: ['PORSCHE'], m: M(['Cayenne', 'Macan', 'Panamera']) },
  landrover: { n: 'Land Rover', a: ['LAND', 'ROVER'], m: M(['Freelander', 'Discovery', 'Defender']) },
  jeep: { n: 'Jeep', a: ['JEEP'], m: M(['Cherokee', 'Wrangler', 'Compass', 'Renegade']) },
  iveco: { n: 'Iveco', a: ['IVECO'], m: M(['Daily', 'Eurocargo', ['EURO-CARGO', 'Eurocargo']]) },
  isuzu: { n: 'Isuzu', a: ['ISUZU'], m: M(['Trooper', 'D-Max']) },
  smart: { n: 'Smart', a: ['SMART'], m: M(['Fortwo']) },
}
const ALIAS = {}
for (const [s, mk] of Object.entries(MARKE)) for (const a of mk.a) ALIAS[a] = s
// Modeli koji sami jasno kažu marku (GOLF -> VW). Brojevi i slova samo uz izričitu marku.
const MODEL_SAM = {}
const visestruki = new Set()
for (const [s, mk] of Object.entries(MARKE)) {
  for (const [tok, ime] of Object.entries(mk.m)) {
    if (/^\d+$/.test(tok) || tok.length < 2 || ['LS', 'IS', 'GS', 'RX', 'ONE', 'UP', 'KA', 'CC', 'ML', 'LT', 'RIO', 'NOTE', 'IDEA', 'TIPO', 'UNO', 'SOUL', 'PUMA', 'DELTA', 'MATRIX', 'H1', 'COOPER', 'FOX', 'BRAVA', 'MASTE', 'WAGON'].includes(tok)) continue
    if (MODEL_SAM[tok] && MODEL_SAM[tok][0] !== s) visestruki.add(tok)
    MODEL_SAM[tok] = [s, ime]
  }
}
for (const t of visestruki) delete MODEL_SAM[t]
// A3, Q7, W202, E46... prepoznaju se i bez marke.
for (const [s, mk] of Object.entries(MARKE)) for (const [tok, ime] of Object.entries(mk.m)) {
  if ((s === 'audi' && /^[AQ]\d$/.test(tok)) || (s === 'mercedes' && /^W\d{3}$/.test(tok)) || (s === 'bmw' && /^[EF]\d{2}$/.test(tok))) MODEL_SAM[tok] = [s, ime]
}
const VISERIJEC = { 'LAND CRUISER': 'LAND CRUISER', 'SANTA FE': 'SANTA FE', 'ALFA ROMEO': 'ALFA', 'LAND ROVER': 'LAND', 'RAV 4': 'RAV4', 'A KLASA': 'A', 'B KLASA': 'B', 'C KLASA': 'C', 'E KLASA': 'E', 'S KLASA': 'S', 'MERCEDES BENZ': 'MERCEDES', 'CR V': 'CRV', 'X TRAIL': 'X-TRAIL', 'C MAX': 'C-MAX', 'S MAX': 'S-MAX' }

function tokeni(naslov) {
  let t = ' ' + bezKvacica(naslov).toUpperCase().replace(/\b([AQ]\d)\/([AQ]\d)\b/g, '$1 $2').replace(/[,;()]/g, ' ').replace(/\s+/g, ' ') + ' '
  for (const [a, b] of Object.entries(VISERIJEC)) t = t.replaceAll(' ' + a + ' ', ' ' + b + ' ')
  return t.trim().split(' ')
}

// Vraća { naziv (originalne riječi prije prvog vozila), vozila: [[marka, model|null]], ostatak, sva }
function vozila(naslov) {
  const orig = naslov.replace(/[,;]/g, ' ').replace(/\s+/g, ' ').trim()
  const tk = tokeni(naslov)
  const sva = /\bZA SVA\b|\bZA SVE\b|SVA VOZILA|SVE VRSTE VOZILA/.test(tk.join(' '))
  const nadjeno = []
  let marka = null, prvi = -1
  const ostatak = []
  for (let i = 0; i < tk.length; i++) {
    const w = tk[i]
    if (ALIAS[w] && !(w === 'MINI' && i > 0 && tk[i - 1] === 'MALI')) {
      if (w === 'ROVER' && marka === 'landrover') continue
      marka = ALIAS[w]; if (prvi < 0) prvi = i
      nadjeno.push([marka, null]); continue
    }
    const model = marka && MARKE[marka].m[w] ? [marka, MARKE[marka].m[w]] : MODEL_SAM[w] || null
    if (model) {
      // samo broj (3, 406, 2008) prihvatamo odmah iza marke ili drugog modela iste marke
      if (/^\d+$/.test(w) && !(marka && model[0] === marka)) { if (prvi >= 0) ostatak.push(w); continue }
      if (model[0] !== marka) { marka = model[0] }
      if (prvi < 0) prvi = i
      const zadnji = nadjeno.at(-1)
      if (zadnji && zadnji[0] === model[0] && zadnji[1] === null) zadnji[1] = model[1]
      else if (!nadjeno.some((x) => x[0] === model[0] && x[1] === model[1])) nadjeno.push([model[0], model[1]])
      continue
    }
    if (prvi >= 0) ostatak.push(w)
  }
  const rijeci = orig.split(' ')
  const naziv = (prvi < 0 ? rijeci : rijeci.slice(0, prvi)).join(' ')
  // marka bez modela, a ista marka ima i model: izbaci praznu
  const v = nadjeno.filter((x, i) => x[1] || !nadjeno.some((y, j) => j !== i && y[0] === x[0] && y[1]))
  return { naziv, vozila: v, ostatak: ostatak.filter((w) => !/^(ZA|I|SA|S|-|\/|PR\.?|ORG|ORIGINAL)$/.test(w)), sva }
}

// ---------- tekst ----------
const VELIKA = new Set(['ABS', 'EGR', 'TDI', 'HDI', 'SDI', 'PD', 'LED', 'PK', 'VW', 'BMW', 'MB', 'UV', 'ET', 'CB', 'OBD', 'DPF', 'XL', 'AC', 'DC', 'GTI', 'TT', 'II', 'III', 'IV', 'VII', 'MF', 'OB', 'ST', 'XR', 'RUB', 'MAN', 'BHP', 'SKF', 'FAG', 'INA', 'LUK', 'SNR', 'TRW', 'NGK', 'KYB', 'ATE', 'GSP', 'MSG', 'VDO', 'SWAG', 'LPR', 'ABRO', 'SDI', 'TD', 'CDI', 'JTD', 'DCI', 'TSI', 'TFSI', 'FSI', 'GDI', 'CRDI', 'MPI', 'D', 'E', 'A', 'B', 'C', 'S'])
const BRENDOVI_DIJELA = ['Bosch', 'Valeo', 'Mahle', 'Mann', 'Brembo', 'Textar', 'Sachs', 'Bilstein', 'Lemförder', 'Febi', 'Denso', 'Hella', 'Continental', 'Gates', 'Dayco', 'Comline', 'Nissens', 'Delphi', 'Magneti Marelli', 'Sailun', 'Filtron', 'Liqui Moly', 'Castrol', 'Ruville', 'Vemo', 'Topran', 'Sidem', 'Facet', 'Hepu', 'Meyle', 'Moog', 'Corteco', 'Elring', 'Victor Reinz', 'Ajusa', 'Goetze', 'Kolbenschmidt', 'Monroe', 'Kayaba', 'Cargo', 'Hoffer', 'Metzger', 'Wahler', 'Pierburg']
const brendRijec = Object.fromEntries(BRENDOVI_DIJELA.map((b) => [bezKvacica(b).toUpperCase(), b]))

function lijepo(t) {
  // VELIKA SLOVA -> rečenica; šifre, mjere i skraćenice ostaju.
  const r = t.split(' ').filter(Boolean).map((w, i) => {
    const bez = bezKvacica(w).toUpperCase().replace(/[.,]/g, '')
    if (brendRijec[bez]) return brendRijec[bez]
    if (/\d/.test(w) || (VELIKA.has(bez) && bez.length > 1) || (/^[A-Z]-?$/.test(w) && i > 0 && !/^[IUSAOK]$/.test(w))) return w
    if (ALIAS[bez]) return MARKE[ALIAS[bez]].n
    const m = w.toLowerCase()
    return i === 0 ? m[0].toUpperCase() + m.slice(1) : m
  })
  return r.join(' ').replace(/\s+/g, ' ').trim()
}

function tekst(html) {
  return (html || '').replace(/<\/p>|<br\s*\/?>|<\/li>/gi, '\n').replace(/<li>/gi, '• ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim()
}
// Telefone iz opisa ne prenosimo (demo je javan), ni OLX upute.
const bezTelefona = (t) => t.replace(/[^\n]*\b0\d{2}[\s/-]?\d{3}[\s/-]?\d{3,4}\b[^\n]*/g, '').replace(/[^\n]*(OLX poruke|putem OLX)[^\n]*/gi, '')
  .replace(/[📩📞🚗✅👉📦🔧]/gu, '').replace(/\n\s*\n+/g, '\n').trim()

// Kataloški brojevi: mješavina cifara i slova ili duži brojevi sa crticom.
function brojevi(ost) {
  return ost.filter((w) => /\d/.test(w) && w.length >= 5 && !/^\d+[.,]\d+$/.test(w) && !/^\d{1,3}X\d/.test(w) && !/^(19|20)\d\d-?$/.test(w) && !/^\d+\/\d+R\d+/.test(w))
}
// Mjere felgi i guma iz naslova
function mjere(t) {
  const out = []
  const T = t.toUpperCase()
  let m
  if ((m = T.match(/\b(\d)X(1\d{2}(?:[.,]\d)?)\b/))) out.push(['Raspon rupa', `${m[1]}×${m[2]}`])
  if ((m = T.match(/\b(1[4-9]|2[0-2])X(\d(?:[.,]\d)?)\b/))) out.push(['Dimenzija', `${m[1]}×${m[2]}"`])
  if ((m = T.match(/\bET\s?(\d{2})\b/))) out.push(['ET', m[1]])
  if ((m = T.match(/\bCB\s?(\d{2}[.,]\d)\b/))) out.push(['Centralni provrt', m[1] + ' mm'])
  if ((m = T.match(/\b(\d{3}\/\d{2}R\d{2})\s*(\d{2,3}[A-Z])?/))) { out.push(['Dimenzija gume', m[1]]); if (m[2]) out.push(['Indeks nosivosti i brzine', m[2]]) }
  if (/LJETN/.test(T)) out.push(['Sezona', 'Ljetna'])
  if (/ZIMSK/.test(T)) out.push(['Sezona', 'Zimska'])
  return out
}

// ---------- artikli ----------
const artikli = []
const opisi = {}
const brojMarki = {}
let bezDetalja = 0
for (const x of svi) {
  const g = grupaKat[x.category_id] || 'ostalo'
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } else bezDetalja++
  const v = vozila(x.title)
  let naziv = lijepo(v.naziv || x.title)
  if (v.sva) naziv = lijepo(x.title.replace(/\bZA\s+(SVA|SVE)\b.*$/i, '').trim())
  const brendDijela = d?.brand?.name && !ALIAS[bezKvacica(d.brand.name).toUpperCase()] ? d.brand.name : ''
  const br = brojevi(v.ostatak)
  const motor = v.ostatak.filter((w) => /^[0-4][.,]\d$/.test(w) || /^(TDI|HDI|SDI|CDI|DCI|JTD|TSI|TFSI|FSI|D|TD|GTI)$/.test(w))
  const upit = !x.price
  let opis = bezTelefona(tekst(d?.additional?.description || ''))
  if (bezKvacica(opis).toUpperCase().startsWith(bezKvacica(x.title).toUpperCase())) opis = opis.slice(x.title.length).trim()
  const slikeOlx = (d?.images || x.images || []).map((u) => u.replace('/sm/', '/lg/'))
  const lokalne = [...LOKALNE].filter((s) => s.startsWith(x.id + '-')).sort()
  const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'
  const slike = lokalne.length ? lokalne.map((s) => 'slike/' + s) : slikeOlx.map((u) => u.replace(CDN, '~'))
  // Opis koji je samo broj je šifra u radnji; opis velikim slovima se prepiše u rečenicu.
  let sifra = ''
  if (/^[\d\s.,/-]{2,}$/.test(opis)) { sifra = opis.trim(); opis = '' }
  else if (opis && opis === opis.toUpperCase() && /[A-ZČĆŠŽĐ]{3}/.test(opis)) opis = opis.split('\n').map((r) => lijepo(r)).join('\n')
  const sp = [
    ...(brendDijela ? [['Proizvođač', brendDijela]] : []),
    ...(sifra ? [['Šifra u radnji', sifra]] : []),
    ...(br.length ? [['Kataloški broj', br.join(', ')]] : []),
    ...(motor.length ? [['Motor', motor.join(' ')]] : []),
    ...mjere(x.title),
    ['Stanje', x.state === 'used' ? 'Polovno' : 'Novo'],
  ]
  for (const [m] of v.vozila) brojMarki[m] = (brojMarki[m] || 0) + 1
  const a = {
    id: x.id, n: naziv, s: slug(naziv + ' ' + v.vozila.slice(0, 3).map(([m, mo]) => MARKE[m].n + ' ' + (mo || '')).join(' ')) + '-' + x.id,
    c: x.price || 0, k: x.category_id, g,
    ...(brendDijela ? { b: brendDijela } : {}),
    ...(v.vozila.length ? { v: v.vozila.map(([m, mo]) => (mo ? m + ':' + mo : m)) } : {}),
    ...(v.sva ? { sv: 1 } : {}),
    ...(br.length ? { br: br[0] } : {}),
    ...(motor.length ? { mo: motor.join(' ') } : {}),
    ...(x.state === 'used' ? { u: 1 } : {}),
    ...(upit ? { up: 1 } : {}),
    q: d?.quantity ?? null, t: x.date, img: slike[0] || '', ot: x.title,
  }
  artikli.push(a)
  ;(opisi[g] ||= {})[x.id] = { sl: slike.slice(0, 6), sp, o: opis.slice(0, 1600) }
}

// Na upit (servisni setovi sa banerima) prvo, pa najnovije.
artikli.sort((a, b) => (b.up || 0) - (a.up || 0) || b.t - a.t)
for (const a of artikli) delete a.t

const kategorije = GRUPE.map((g) => ({
  s: g.s, n: g.n,
  pod: g.kat.map((k) => ({ id: k, n: IME_KAT[k], broj: artikli.filter((a) => a.k === k).length })).filter((p) => p.broj),
  broj: artikli.filter((a) => a.g === g.s).length,
}))
// Marke vozila sa modelima (samo one koje se pojavljuju)
const marke = Object.entries(MARKE).map(([s, mk]) => {
  const mod = {}
  for (const a of artikli) for (const v of a.v || []) { const [m, mo] = v.split(':'); if (m === s && mo) mod[mo] = (mod[mo] || 0) + 1 }
  return { s, n: mk.n, broj: brojMarki[s] || 0, modeli: Object.entries(mod).sort((x, y) => x[0].localeCompare(y[0], 'bs', { numeric: true })).map(([n, b]) => ({ n, b })) }
}).filter((m) => m.broj).sort((x, y) => y.broj - x.broj)

writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, kategorije, marke, artikli }))
for (const [g, o] of Object.entries(opisi)) writeFileSync(join(VAN, `opis-${g}.json`), JSON.stringify(o))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const red = ['ID', 'Type', 'SKU', 'Name', 'Published', 'Short description', 'Description', 'In stock?', 'Stock', 'Regular price', 'Categories', 'Brands', 'Tags', 'Images', 'Attribute 1 name', 'Attribute 1 value(s)']
const linije = [red.join(',')]
for (const a of artikli) {
  const o = opisi[a.g][a.id]
  const kat = `${kategorije.find((k) => k.s === a.g)?.n || 'Ostalo'} > ${IME_KAT[a.k] || ''}`
  const slikeUrl = o.sl.map((s) => s.startsWith('slike/') ? 'https://hunar.ba/demo-zakimobil/' + s : s.replace('~', 'https://d4n0y8dshd77z.cloudfront.net/listings/')).join(', ')
  const voz = (a.v || []).map((v) => { const [m, mo] = v.split(':'); return MARKE[m].n + (mo ? ' ' + mo : '') })
  linije.push(['', 'simple', a.br ? a.br : 'olx-' + a.id, a.n, 1, voz.length ? 'Odgovara za: ' + voz.join(', ') : '', o.o, 1, a.q ?? '', a.up ? '' : a.c, kat, a.b || '', a.sv ? 'Za sva vozila' : '', slikeUrl, 'Vozilo', a.sv ? 'Sva vozila' : voz.join(' | ')].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length}, bez detalja ${bezDetalja}, sa vozilom ${artikli.filter((a) => a.v).length}, za sva vozila ${artikli.filter((a) => a.sv).length}, na upit ${artikli.filter((a) => a.up).length}`)
for (const k of kategorije) console.log(k.s, k.broj)
console.log(marke.slice(0, 12).map((m) => `${m.n} ${m.broj} (${m.modeli.length} modela)`).join(', '))
