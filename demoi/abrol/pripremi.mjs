// Pravi katalog za demo ABROL (autodijelovi, Mostar) iz PIK (OLX) podataka (javni api.olx.ba).
// node demoi/abrol/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/abrol/olx).
// Piše public/demo-abrol/podaci/katalog.json i opis-<grupa>.json,
// a WooCommerce CSV u <izvor>/woocommerce.csv (nije u gitu).
//
// Naslovi nabrajaju dio i vozilo ('Golf 5 zadnje svjetlo far stoplampa stopa NOVO').
// Ovdje se rastave na vozila (marka i model) i čist naziv dijela, da shop filtrira po vozilu.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-abrol/podaci'
mkdirSync(VAN, { recursive: true })
const LOKALNE = new Set(existsSync('public/demo-abrol/slike') ? readdirSync('public/demo-abrol/slike') : [])

const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))

// ---------- kategorije: OLX podkategorije složene u odjele web shopa ----------
const GRUPE = [
  { s: 'svjetla', n: 'Farovi i svjetla', kat: [939, 964, 2320, 2015, 1541, 952, 1453, 2558] },
  { s: 'ovjes', n: 'Amortizeri i ovjes', kat: [1462, 2107, 1618, 1435, 2321, 2062, 2439, 2571, 1769] },
  { s: 'kvacilo', n: 'Kvačilo i prenos', kat: [1474, 1621, 1490, 2105] },
  { s: 'kocnice', n: 'Kočnice', kat: [1472, 1487, 1441, 2144, 949] },
  { s: 'karoserija', n: 'Karoserija i retrovizori', kat: [943, 944, 1439, 2094, 1450, 1456, 1457, 1459, 1614, 1079, 1522, 1658, 968, 969, 1454, 937, 1461, 2152, 1440, 2012] },
  { s: 'motor', n: 'Motor, remenje i hlađenje', kat: [1760, 2101, 2128, 1811, 1469, 2069, 1766, 1448, 1789, 1470, 1438, 1749, 1856, 2138, 2141, 2459, 945, 936, 1478, 1668] },
  { s: 'servis', n: 'Filteri, ulja i servis', kat: [1434, 1455, 1646, 2607, 996, 1868] },
  { s: 'kamioni', n: 'Kamioni i kombiji', kat: [972, 1873, 1925, 1872, 970, 1008, 986] },
  { s: 'vozila', n: 'Dijelovi po modelu vozila', kat: [1523, 1452, 1471, 2576] },
  { s: 'ostalo', n: 'Ostalo', kat: [947, 940, 1615, 1542, 1666, 960, 1696] },
]
const IME_KAT = {
  939: 'Farovi i štopke', 964: 'Svjetla za kamione', 2320: 'Svjetla za maglu', 2015: 'Svjetla za maglu', 1541: 'Žmigavci', 952: 'Štopke', 1453: 'Svjetla tablice', 2558: 'LED rasvjeta',
  1462: 'Amortizeri i opruge', 2107: 'Krajnice i spone', 1618: 'Lafete i kugle', 1435: 'Ležajevi', 2321: 'Stabilizatori', 2062: 'Kugle', 2439: 'Gumice stabilizatora', 2571: 'Manžetne', 1769: 'Ovjes kamiona',
  1474: 'Kvačila', 1621: 'Kardani', 1490: 'Poluosovine', 2105: 'Zglobovi poluosovine',
  1472: 'Diskovi i pločice', 1487: 'Kočiona kliješta', 1441: 'Pakne', 2144: 'Sajle ručne kočnice', 949: 'Kočnice za prikolice',
  943: 'Retrovizori', 944: 'Branici', 1439: 'Maske', 2094: 'Podizači stakla', 1450: 'Prekidači', 1456: 'Blatobrani', 1457: 'Hauba i gepek', 1459: 'Limarija', 1614: 'Brave i ručke', 1079: 'Lim', 1522: 'Branici', 1658: 'Zaštita motora', 968: 'Retrovizori', 969: 'Branici', 1454: 'Ratkape', 937: 'Ratkape i felge', 1461: 'Patosnice', 2152: 'Posude za vodu', 1440: 'Brisači', 2012: 'Metlice brisača',
  1760: 'Remenje i setovi', 2101: 'Veliki servis', 2128: 'Nosači motora', 1811: 'Bregaste osovine', 1469: 'Hladnjaci', 2069: 'Termostati', 1766: 'Karteri', 1448: 'Pumpe vode', 1789: 'Semerinzi', 1470: 'Senzori', 1438: 'Anlaseri', 1749: 'Grijači', 1856: 'Alternatori', 2138: 'Klipovi i karike', 2141: 'Ležajevi radilice', 2459: 'Nosači motora', 945: 'Auspuh', 936: 'Klapne gasa', 1478: 'Dijelovi motora', 1668: 'Remenje',
  1434: 'Filteri i mali servis', 1455: 'Motorna ulja', 1646: 'Filteri', 2607: 'Aditivi', 996: 'Filteri za mašine', 1868: 'Filteri za kamione',
  972: 'Dijelovi za kamione', 1873: 'Ovjes kamiona', 1925: 'Dijelovi za kamione', 1872: 'Brisači za kamione', 970: 'Crijeva', 1008: 'Remenje za autobuse', 986: 'Dijelovi za traktore',
  1523: 'Automobili', 1452: 'Ostala vozila', 1471: 'Ostala vozila', 2576: 'Ostala vozila',
  947: 'Ostali dijelovi', 940: 'Gume', 1615: 'Alat', 1542: 'Za motocikle', 1666: 'Za motocikle', 960: 'Za motocikle', 1696: 'Za motocikle',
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
  peugeot: { n: 'Peugeot', a: ['PEUGEOT', 'PEZO', 'PEZEO'], m: M(['106', '107', '108', '205', '206', '207', '208', '2008', '306', '307', '308', '3008', '405', '406', '407', '508', '5008', '605', '607', '806', '807', 'Partner', 'Expert', 'Boxer', 'Bipper', 'Rifter']) },
  citroen: { n: 'Citroën', a: ['CITROEN', 'CITRPEN'], m: M(['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C8', 'Berlingo', 'Xsara', 'Xantia', 'Saxo', 'Jumper', 'Jumpy', 'Nemo', 'Picasso', 'C15', 'ZX', 'BX', 'DS3', 'DS4', 'DS5']) },
  renault: { n: 'Renault', a: ['RENAULT', 'RENO'], m: M(['Clio', 'Megane', ['MEGAN', 'Megane'], 'Scenic', 'Laguna', 'Kangoo', ['KANGO', 'Kangoo'], 'Twingo', 'Master', ['MASTE', 'Master'], 'Trafic', 'Espace', 'Captur', 'Kadjar', 'Talisman', 'Modus', 'Thalia', 'Safrane', 'Fluence', 'Koleos', '19', '21']) },
  dacia: { n: 'Dacia', a: ['DACIA'], m: M(['Logan', 'Sandero', 'Duster', 'Supernova', 'Solenza', 'Lodgy', 'Dokker']) },
  fiat: { n: 'Fiat', a: ['FIAT'], m: M(['Punto', 'Panda', 'Doblo', 'Ducato', 'Stilo', 'Bravo', 'Brava', 'Marea', 'Palio', 'Siena', '500', 'Tipo', 'Uno', 'Croma', 'Idea', 'Multipla', 'Seicento', 'Cinquecento', 'Ulysse', 'Qubo', 'Fiorino', 'Scudo', 'Linea', 'Sedici', 'Albea']) },
  lancia: { n: 'Lancia', a: ['LANCIA'], m: M(['Lybra', 'Ypsilon', 'Delta', 'Musa', 'Thesis', 'Kappa']) },
  alfa: { n: 'Alfa Romeo', a: ['ALFA'], m: M(['147', '156', '159', '166', 'Giulietta', 'Mito', '145', '146']) },
  ford: { n: 'Ford', a: ['FORD'], m: M(['Focus', 'Fiesta', 'Mondeo', 'Transit', 'Ka', 'Escort', 'Scorpio', 'Cougar', 'Fusion', 'Galaxy', 'S-Max', 'C-Max', 'Kuga', 'Tourneo', 'Puma', 'Sierra', 'Orion', 'Connect', 'Ranger', 'B-Max']) },
  mazda: { n: 'Mazda', a: ['MAZDA'], m: M(['2', '3', '5', '6', '121', '323', '626', 'CX3', ['CX-3', 'CX3'], 'CX5', ['CX-5', 'CX5'], 'CX7', ['CX-7', 'CX7'], 'CX9', ['CX-9', 'CX9'], 'MX5', 'Premacy', 'Tribute']) },
  toyota: { n: 'Toyota', a: ['TOYOTA'], m: M(['Corolla', 'Auris', 'Avensis', 'Yaris', 'RAV4', 'Verso', 'Hiace', 'Hilux', 'Land Cruiser', 'Liteace', 'Camry', 'Carina', 'Celica', 'Prius', 'Aygo', 'Previa', 'Starlet', 'Proace']) },
  lexus: { n: 'Lexus', a: ['LEXUS'], m: M(['LS', 'IS', 'GS', 'RX']) },
  nissan: { n: 'Nissan', a: ['NISSAN', 'NISAN', 'NESSAN'], m: M(['Micra', 'Almera', 'Primera', 'Qashqai', 'X-Trail', 'Note', 'Juke', 'Navara', 'Primastar', 'Patrol', 'Terrano', ['TERANO', 'Terrano'], ['Y60', 'Patrol'], ['Y61', 'Patrol'], 'Sunny', 'Interstar', 'Kubistar', 'Pathfinder', 'Tiida']) },
  honda: { n: 'Honda', a: ['HONDA'], m: M(['Civic', 'Accord', 'Jazz', 'CR-V', ['CRV', 'CR-V'], 'HR-V']) },
  hyundai: { n: 'Hyundai', a: ['HYUNDAI'], m: M(['i10', 'i20', 'i30', 'i40', 'ix35', 'Tucson', 'Santa Fe', 'Accent', 'Getz', 'Elantra', 'Atos', 'Matrix', 'H1', 'Sonata']) },
  kia: { n: 'Kia', a: ['KIA'], m: M(['Ceed', 'Rio', 'Sportage', 'Picanto', 'Sorento', 'Carens', 'Venga', 'Soul', 'Cerato', 'Optima']) },
  mercedes: { n: 'Mercedes-Benz', a: ['MERCEDES', 'MERCEDES-BENZ', 'MB'], m: M([['A', 'A klasa'], ['B', 'B klasa'], ['C', 'C klasa'], ['E', 'E klasa'], ['S', 'S klasa'], 'Vito', 'Sprinter', 'Actros', 'Atego', 'Viano', 'CLA', 'CLK', 'ML', 'GLA', 'GLC', 'GLK', ['W168', 'A klasa'], ['W169', 'A klasa'], ['W176', 'A klasa'], ['W245', 'B klasa'], ['W202', 'C klasa'], ['W203', 'C klasa'], ['W204', 'C klasa'], ['W205', 'C klasa'], ['W124', 'E klasa'], ['W210', 'E klasa'], ['W211', 'E klasa'], ['W212', 'E klasa'], ['W220', 'S klasa'], ['W221', 'S klasa'], ['W163', 'ML'], ['W164', 'ML'], ['W639', 'Vito'], ['W118', 'CLA'], ['W117', 'CLA']]) },
  bmw: { n: 'BMW', a: ['BMW'], m: M([['1', 'Serija 1'], ['3', 'Serija 3'], ['5', 'Serija 5'], ['7', 'Serija 7'], 'X1', 'X3', 'X5', 'X6', 'Z3', 'Z4', ['E30', 'Serija 3'], ['E36', 'Serija 3'], ['E46', 'Serija 3'], ['E90', 'Serija 3'], ['F30', 'Serija 3'], ['E39', 'Serija 5'], ['E60', 'Serija 5'], ['F10', 'Serija 5'], ['E87', 'Serija 1'], ['F20', 'Serija 1'], ['E38', 'Serija 7']]) },
  mini: { n: 'Mini', a: ['MINI'], m: M(['Cooper', 'One', 'Countryman']) },
  volvo: { n: 'Volvo', a: ['VOLVO'], m: M(['S40', 'S60', 'S80', 'V40', 'V50', 'V70', 'XC60', 'XC70', 'XC90', 'C30']) },
  suzuki: { n: 'Suzuki', a: ['SUZUKI'], m: M(['Samurai', 'Vitara', 'Swift', 'Jimny', 'Ignis', 'SX4', 'Baleno', 'Alto', 'Liana', ['WAGON', 'Wagon R']]) },
  mitsubishi: { n: 'Mitsubishi', a: ['MITSUBISHI'], m: M(['L200', 'L300', 'Pajero', 'Lancer', 'Colt', 'Carisma', 'Outlander', 'Galant', 'ASX']) },
  subaru: { n: 'Subaru', a: ['SUBARU'], m: M(['Forester', 'Impreza', 'Legacy', 'Outback']) },
  chevrolet: { n: 'Chevrolet', a: ['CHEVROLET', 'DAEWOO'], m: M(['Aveo', 'Lacetti', 'Kalos', 'Matiz', 'Spark', 'Cruze', 'Captiva', 'Nubira', 'Lanos', 'Nexia', 'Tacuma', 'Epica']) },
  porsche: { n: 'Porsche', a: ['PORSCHE'], m: M(['Cayenne', 'Macan', 'Panamera']) },
  landrover: { n: 'Land Rover', a: ['LAND', 'ROVER'], m: M(['Freelander', 'Discovery', 'Defender']) },
  jeep: { n: 'Jeep', a: ['JEEP'], m: M(['Cherokee', 'Wrangler', 'Compass', 'Renegade', 'Patriot']) },
  iveco: { n: 'Iveco', a: ['IVECO'], m: M(['Daily', 'Eurocargo', ['EURO-CARGO', 'Eurocargo']]) },
  isuzu: { n: 'Isuzu', a: ['ISUZU'], m: M(['Trooper', 'D-Max']) },
  smart: { n: 'Smart', a: ['SMART'], m: M(['Fortwo']) },
  man: { n: 'MAN', a: ['MAN'], m: M(['TGA', 'TGX', 'TGL', 'TGS', 'TGM']) },
  scania: { n: 'Scania', a: ['SCANIA'], m: M([]) },
  daf: { n: 'DAF', a: ['DAF'], m: M(['XF', 'CF', 'LF']) },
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

// ---------- naziv dijela ----------
// Naslovi gomilaju riječi za pretragu ("zadnje svjetlo far stoplampa stopa"); ovdje se iz njih
// izvuče jedan čist naziv. Šta se ne prepozna, ostaje naslov bez vozila i riječi NOVO/POVOLJNO.
const NAZIVI = [
  [/ZADNJ\w* (SVJETL|SVIJETL|FAR)|SV(I)?JETL\w* ZADNJ|STO LAMP|STOP ?LAMP|STOPLAM|\bSTOP[AEK]?\b|STOPK/, 'Zadnje svjetlo (štop lampa)'],
  [/SELEN|SILEN/, 'Selen blok'],
  [/MAGL/, 'Svjetlo za maglu'],
  [/ZMIGAV/, 'Žmigavac'],
  [/SV(I)?JETL\w* (TABLIC|REGISTR)/, 'Svjetlo registarske tablice'],
  [/\bFAR\w*\b|PREDNJ\w* SV(I)?JETL/, 'Prednji far'],
  [/(POKLOPAC|KAPA|KAPICA) RETROV/, 'Poklopac retrovizora'],
  [/STAKLO RETROV/, 'Staklo retrovizora'],
  [/RETROV/, 'Retrovizor'],
  [/SOLJ\w* AMORT|ULEZENJE AMORT/, 'Uležištenje amortizera'],
  [/AMORTIZ/, (T) => (/PREDNJ/.test(T) && /ZADNJ/.test(T) ? 'Amortizeri, prednji i zadnji' : /PREDNJ/.test(T) ? 'Prednji amortizeri' : /ZADNJ/.test(T) ? 'Zadnji amortizeri' : 'Amortizeri')],
  [/LIST\w* OPRUG|GIBANJ/, 'Lisnate opruge'],
  [/OPRUG/, 'Opruge'],
  [/KVAC\w*/, (T) => (/ZAMAJ/.test(T) ? 'Set kvačila sa zamajcem' : 'Set kvačila')],
  [/ZAMAJ/, 'Zamajac'],
  [/DISK\w*.*PLOC|PLOC\w*.*DISK/, 'Kočioni diskovi i pločice'],
  [/PLOC/, 'Kočione pločice'],
  [/KOCION\w* DISK|\bDISKOV|\bDISK\b/, 'Kočioni diskovi'],
  [/PAKN/, 'Kočione pakne'],
  [/KLJEST|CELJUST/, 'Kočiona kliješta'],
  [/SAJL\w* RUCN/, 'Sajla ručne kočnice'],
  [/VELIKI SERVIS|ZUPCAST/, 'Set za veliki servis'],
  [/MALI ?SERVIS/, 'Set za mali servis'],
  [/FILTER/, (T) => (/GORIV/.test(T) ? 'Filter goriva' : /ULJ/.test(T) && !/VAZD|ZRAK|KABIN/.test(T) ? 'Filter ulja' : 'Filteri')],
  [/\b\d{1,2}W-?\d{2}\b/, ''],
  [/\b(PK|MIKRO|KLINAST)\w* REMEN|REMENJE|KAIS/, 'Remenje'],
  [/REMENIC|ROLA|ROLNIC/, 'Remenica (rola)'],
  [/NOSAC\w* (MOTOR|MJENJ)/, 'Nosač motora'],
  [/BREGAST/, 'Bregasta osovina'],
  [/LEZAJ/, (T) => (/TOCK/.test(T) ? 'Ležaj točka' : 'Ležaj')],
  [/LAFET|SPON|KUGL|KRAJNIC|STABILIZ/, (T) => {
    const d = [['LAFET', 'lafete'], ['SPON', 'spone'], ['KUGL', 'kugle'], ['KRAJNIC', 'krajnice'], ['STABILIZ', 'stabilizatori']].filter(([r]) => T.includes(r)).map(([, n]) => n)
    const t = d.length > 1 ? d.slice(0, -1).join(', ') + ' i ' + d.at(-1) : d[0]
    return t[0].toUpperCase() + t.slice(1)
  }],
  [/BRANI[KC]|BOJNIK/, (T) => (/PREDNJ/.test(T) && /ZADNJ/.test(T) ? 'Branik, prednji ili zadnji' : /PREDNJ/.test(T) ? 'Prednji branik' : /ZADNJ/.test(T) ? 'Zadnji branik' : 'Branik')],
  [/MASKA/, 'Maska'],
  [/BLATOBRAN/, 'Blatobran'],
  [/HAUBA/, 'Hauba'],
  [/PREK[IO]DAC/, 'Prekidač podizača stakla'],
  [/PODIZAC/, 'Podizač stakla'],
  [/BRISAC|METLIC/, 'Metlice brisača'],
  [/RADKAP|RATKAP|POKLOPCI ZA TO/, 'Ratkape'],
  [/HLADNJAK GRIJ|GRIJAC/, 'Grijač kabine'],
  [/HLADNJAK|RADIJATOR/, 'Hladnjak motora'],
  [/TERMOSTAT/, 'Termostat'],
  [/PUMPA VODE|VODENA PUMPA/, 'Pumpa vode'],
  [/KARTER|KERTER/, 'Karter'],
  [/KARDAN|KINETI|POGONSK|POLUOSOV/, 'Pogonsko vratilo i zglob'],
  [/SEMERING/, 'Semering'],
  [/PATOSNIC/, 'Patosnice'],
  [/KLAPN/, 'Klapna gasa'],
  [/ANLASER|ALNASER/, 'Anlaser'],
  [/ALTERNATOR/, 'Alternator'],
  [/ZAPTIV|DIHTUN/, 'Zaptivka'],
  [/SENZOR/, 'Senzor'],
  [/\bGUME\b/, ''],
]
const SMECE = /^(NOVO|NOV[AI]?|POVOLJNO|DIJELOVI|DIJELOV|ORIGINAL|ORGINAL|ORG|NA|STANJU|I|ZA|SA|S|-|\/|\d{4}-\d{4}|\d{4}|VOZILA|VOZILO|MARKE|SVE|SVA|RAZNE|VRSTE|TIPOVE)$/
const VOZILA_U_DIJELOVIMA = [1523, 1452, 1471, 2576]
function nazivDijela(naslov, kat) {
  const T = ' ' + bezKvacica(naslov).toUpperCase() + ' '
  if (VOZILA_U_DIJELOVIMA.includes(kat) && /DIJELOV/.test(T)) return 'Dijelovi po modelu'
  for (const [r, n] of NAZIVI) if (r.test(T)) return typeof n === 'function' ? n(T) : n
  return ''
}
// Naslov bez vozila i riječi za pretragu (ulja i ostalo što pravila ne prepoznaju).
function ocisti(naslov, v) {
  const tk = naslov.replace(/[,;()]/g, ' ').split(/\s+/).filter(Boolean)
  const voz = new Set(Object.keys(MODEL_SAM))
  for (const [m, mo] of v.vozila) { for (const a of MARKE[m].a) voz.add(a); if (mo) voz.add(bezKvacica(mo).toUpperCase()); for (const t of Object.keys(MARKE[m].m)) voz.add(t) }
  const ost = tk.filter((w) => { const W = bezKvacica(w).toUpperCase(); return !voz.has(W) && !ALIAS[W] && !SMECE.test(W) && !/^[A-Z]?\d{1,2}$/.test(W) })
  const t = lijepo(ost.join(' '))
  return t.length > 2 ? t : ''
}

// ---------- artikli ----------
// PIK ima po dvije kategorije istog imena (po vrsti vozila); ovdje se spajaju.
const SPOJI = { 2015: 2320, 968: 943, 969: 944, 1522: 944, 2459: 2128, 1925: 972, 1471: 1452, 2576: 1452, 1666: 1542, 960: 1542, 1696: 1542 }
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
  let naziv = nazivDijela(x.title, x.category_id) || ocisti(x.title, v) || 'Razni dijelovi'
  // Oglasi "Škoda Yeti dijelovi" su ulaz po modelu, ne jedan dio.
  const poModelu = naziv === 'Dijelovi po modelu' && v.vozila.length > 0
  if (poModelu) { const [m, mo] = v.vozila[0]; naziv = 'Dijelovi za ' + MARKE[m].n + (mo ? ' ' + mo : '') }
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
    id: x.id, n: naziv, s: slug(poModelu ? naziv : naziv + ' ' + v.vozila.slice(0, 3).map(([m, mo]) => MARKE[m].n + ' ' + (mo || '')).join(' ')) + '-' + x.id,
    c: x.price || 0, k: SPOJI[x.category_id] || x.category_id, g,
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

// Sa cijenom i slikom prvo, pa najnovije.
artikli.sort((a, b) => (a.up || 0) - (b.up || 0) || !a.img - !b.img || b.t - a.t)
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
  const slikeUrl = o.sl.map((s) => s.startsWith('slike/') ? 'https://hunar.ba/demo-abrol/' + s : s.replace('~', 'https://d4n0y8dshd77z.cloudfront.net/listings/')).join(', ')
  const voz = (a.v || []).map((v) => { const [m, mo] = v.split(':'); return MARKE[m].n + (mo ? ' ' + mo : '') })
  linije.push(['', 'simple', a.br ? a.br : 'olx-' + a.id, a.n, 1, voz.length ? 'Odgovara za: ' + voz.join(', ') : '', o.o, 1, a.q ?? '', a.up ? '' : a.c, kat, a.b || '', a.sv ? 'Za sva vozila' : '', slikeUrl, 'Vozilo', a.sv ? 'Sva vozila' : voz.join(' | ')].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length}, bez detalja ${bezDetalja}, sa vozilom ${artikli.filter((a) => a.v).length}, za sva vozila ${artikli.filter((a) => a.sv).length}, na upit ${artikli.filter((a) => a.up).length}`)
for (const k of kategorije) console.log(k.s, k.broj)
console.log(marke.slice(0, 12).map((m) => `${m.n} ${m.broj} (${m.modeli.length} modela)`).join(', '))
