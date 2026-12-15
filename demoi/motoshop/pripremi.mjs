// Pravi katalog za demo MOTO SHOP MS (Banja Luka) iz OLX/PIK podataka (javni api.olx.ba).
// node demoi/motoshop/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json, izbor.json, kategorije.json, agregacije.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/motoshop-ms/olx).
// Piše public/demo-motoshop/podaci/katalog.json (lista) i podaci/artikli/<id>.json (jedan artikal,
// kao WooCommerce REST: opis, specifikacije, slike), a WooCommerce CSV u <izvor>/woocommerce.csv.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-motoshop/podaci'
rmSync(join(VAN, 'artikli'), { recursive: true, force: true })
mkdirSync(join(VAN, 'artikli'), { recursive: true })
const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))
const izbor = new Set(JSON.parse(readFileSync(join(IZVOR, 'izbor.json'), 'utf8')))
const KAT = JSON.parse(readFileSync(join(IZVOR, 'kategorije.json'), 'utf8'))
const UKUPNO_PIK = JSON.parse(readFileSync(join(IZVOR, 'agregacije.json'), 'utf8')).categories.reduce((z, c) => z + c.count, 0)
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

const bez = (t) => String(t).replace(/Đ/g, 'DJ').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '')
const slug = (t) => bez(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

// ---------- sistemi (odjeli) i vrste ----------
const ODJELI = [
  { s: 'pogon', n: 'Pogon i prenos' },
  { s: 'motor', n: 'Motor' },
  { s: 'gorivo', n: 'Gorivo i zrak' },
  { s: 'elektrika', n: 'Elektrika i paljenje' },
  { s: 'podvozje', n: 'Kočnice i podvozje' },
  { s: 'oprema', n: 'Koferi, vizir, retrovizori' },
  { s: 'ostalo', n: 'Ulja i ostalo' },
]
// vrsta: [množina, jednina, odjel, OLX kategorije]
const VRSTE = {
  variomati: ['Variomati i rolnice', 'Variomat ili rolnice', 'pogon', [1692, 1699]],
  remenovi: ['Remenovi', 'Remen', 'pogon', [1668]],
  kvacila: ['Kvačila i mjenjači', 'Kvačilo ili mjenjač', 'pogon', [1675]],
  lancanici: ['Lančanici i lanci', 'Lančanik ili lanac', 'pogon', [1847, 1649]],
  prenos: ['Prenos i zupčanici', 'Zupčanik', 'pogon', [1700]],
  cilindri: ['Cilindri i glave', 'Cilindar', 'motor', [1664, 1654]],
  klipovi: ['Klipovi i karike', 'Klip', 'motor', [1655]],
  radilice: ['Radilice i blokovi', 'Radilica', 'motor', [1652]],
  dihtung: ['Dihtunzi i dekla', 'Dihtung', 'motor', [1701, 1672]],
  ladjenje: ['Hlađenje i ležajevi', 'Hlađenje ili ležaj', 'motor', [1671, 2153]],
  karburatori: ['Karburatori', 'Karburator', 'gorivo', [1666]],
  filteri: ['Filteri', 'Filter', 'gorivo', [1646]],
  pumpe: ['Pumpe', 'Pumpa', 'gorivo', [1669]],
  izduvni: ['Auspusi', 'Auspuh', 'gorivo', [958]],
  elektronika: ['Elektronika i regleri', 'Elektronika', 'elektrika', [1082, 1674]],
  akumulatori: ['Akumulatori', 'Akumulator', 'elektrika', [1651]],
  paljenje: ['Paljenje, bobine, svjećice', 'Paljenje', 'elektrika', [1698, 1849, 1690, 1693]],
  anlaseri: ['Anlaseri', 'Anlaser', 'elektrika', [1670]],
  svjetla: ['Svjetla i žmigavci', 'Svjetlo', 'elektrika', [1663, 952]],
  kocnice: ['Diskovi, pločice, kliješta', 'Kočioni dio', 'podvozje', [1657, 1696, 1487]],
  sajle: ['Sajle', 'Sajla', 'podvozje', [1650]],
  gume: ['Gume', 'Guma', 'podvozje', [953]],
  vilice: ['Vilice i amortizeri', 'Amortizer', 'podvozje', [1508, 1653, 1638]],
  koferi: ['Koferi i torbe', 'Kofer', 'oprema', [1609]],
  viziri: ['Viziri', 'Vizir', 'oprema', [1662]],
  retrovizori: ['Retrovizori', 'Retrovizor', 'oprema', [956]],
  plastika: ['Plastika, sjedala, ručke', 'Plastika', 'oprema', [1081, 954, 1505, 1509, 1647, 1658, 1610]],
  ulja: ['Ulja i maziva', 'Ulje', 'ostalo', [1695]],
  ostalo: ['Ostali dijelovi', 'Ostali dio', 'ostalo', [960, 947, 936, 1697, 1691, 961, 1846, 1926, 1512]],
}
const PO_KAT = {}
for (const [v, d] of Object.entries(VRSTE)) for (const k of d[3]) PO_KAT[k] = v
// Auto kategorije koje su zalutale: gledaju se po naslovu
const PRAVILA = [
  ['cilindri', /CILINDAR|CILINDR|GLAVA CILIND/i],
  ['klipovi', /\bKLIP\b|KLIPOVI|KARIKE/i],
  ['kocnice', /PLO[CČ]ICE|DISK|KO[CČ]ION|KLI[JŠ]TA|PAKNE|PAKNI/i],
  ['sajle', /SAJLA|SAJLE/i],
  ['svjetla', /FAR\b|FAROVI|[ZŽ]MIGAVC|STOP LAMPA|STOPKA|SIJALIC/i],
  ['retrovizori', /RETROVIZOR/i],
  ['plastika', /MASKA|PLASTIK|BO[CČ]NE ZA[SŠ]TIT|BLATOBRAN|SJEDI[SŠ]TE|RU[CČ]KA|RU[CČ]KE|STAKLO/i],
  ['izduvni', /AUSPUH|IZDUV/i],
  ['elektronika', /CDI|REGLER|ELEKTRON|PREKIDA[CČ]/i],
  ['paljenje', /BOBIN|SV[JJ]E[CĆ]IC|NAMOTAJ|MAGNET/i],
  ['filteri', /FILTER/i],
  ['gume', /\bGUMA\b|\bGUME\b|PNEUM/i],
  ['ulja', /\bULJE\b|MOTUL|MAZIVO/i],
]
function vrstaOd(x) {
  const k = PO_KAT[x.category_id]
  if (!k || k === 'ostalo') for (const [v, re] of PRAVILA) if (re.test(x.title)) return v
  return k || 'ostalo'
}

// ---------- vozila: marke i modeli iz naslova ----------
// [slug, naziv, regex marke, [[slug modela, naziv, regex]...]]
const VOZILA = [
  ['tomos', 'Tomos', /TOMOS/, [['apn', 'APN', /\bAPN\s?\d?\b|\bAPN\d/], ['a3', 'A3 / A35', /\bA3\b|\bA35\b/], ['a5', 'A5', /\bA5\b/], ['bt50', 'BT50', /\bBT ?50\b/], ['ctx80', 'CTX80', /\bCTX ?80\b/], ['atx50', 'ATX50', /\bATX ?50\b/], ['alpino', 'Alpino', /ALPINO/], ['colibri', 'Colibri', /COLIBRI/]]],
  ['piaggio', 'Piaggio', /PIAGGIO/, [['liberty', 'Liberty', /LIBERTY/], ['beverly', 'Beverly', /BEVERLY/], ['typhoon', 'Typhoon', /TYPHOON/], ['nrg', 'NRG', /\bNRG\b/], ['free', 'Free', /\bFREE\b/], ['hexagon', 'Hexagon', /HEXAGON/], ['x9', 'X9', /\bX9\b/], ['fly', 'Fly', /\bFLY\b/], ['zip', 'Zip', /\bZIP\b/], ['mp3', 'MP3', /\bMP3\b/]]],
  ['vespa', 'Vespa', /VESPA/, [['px', 'PX', /\bPX\b/], ['et', 'ET3 / ET4', /\bET[34]\b/], ['pk', 'PK', /\bPK\b/], ['ciao', 'Ciao', /CIAO/], ['primavera', 'Primavera', /PRIMAVERA/]]],
  ['yamaha', 'Yamaha', /YAMAHA|\bMBK\b/, [['aerox', 'Aerox', /AEROX/], ['tmax', 'T-Max', /T-?MAX/], ['xmax', 'X-Max', /\bX-? ?MAX\b/], ['nmax', 'N-Max', /\bN-? ?MAX\b/], ['majesty', 'Majesty', /MAJESTY/], ['neos', 'Neos', /\bNEOS\b/], ['jog', 'Jog', /\bJOG\b/], ['booster', 'Booster', /BOOSTER/]]],
  ['honda', 'Honda', /HONDA/, [['sh', 'SH', /\bSH ?\d{2,3}/], ['pcx', 'PCX', /\bPCX\b/], ['dio', 'Dio', /\bDIO\b/], ['forza', 'Forza', /FORZA/], ['silverwing', 'Silver Wing', /SILVER ?WING/], ['crf', 'CRF', /\bCRF\b/]]],
  ['kymco', 'Kymco', /KYMCO/, [['agility', 'Agility', /AGILL?ITY/], ['people', 'People', /PEOPLE/], ['downtown', 'Downtown', /DOWNTOWN/], ['dink', 'Dink', /\bDINK\b/], ['kxr', 'KXR', /\bKXR\b/]]],
  ['aprilia', 'Aprilia', /APRILIA/, [['leonardo', 'Leonardo', /LEONARDO/], ['scarabeo', 'Scarabeo', /SCARABEO/], ['atlantic', 'Atlantic', /ATLANTIC/], ['sr', 'SR', /\bSR\b/], ['amico', 'Amico', /AMICO/], ['af1', 'AF1', /\bAF1\b/]]],
  ['peugeot', 'Peugeot', /PEUGEOT/, [['speedfight', 'Speedfight', /SPEEDFIGHT/], ['vivacity', 'Vivacity', /VIVACITY/], ['kisbee', 'Kisbee', /KISBEE/], ['ludix', 'Ludix', /LUDIX/], ['buxy', 'Buxy', /\bBUXY\b/]]],
  ['gilera', 'Gilera', /GILERA/, [['nexus', 'Nexus', /NEXUS/], ['runner', 'Runner', /RUNNER/], ['typhoon', 'Typhoon', /TYPHOON/]]],
  ['suzuki', 'Suzuki', /SUZUKI/, [['burgman', 'Burgman', /BURGMAN/], ['katana', 'Katana', /KATANA/], ['address', 'Address', /ADDRESS/]]],
  ['sym', 'SYM', /\bSYM\b/, [['symphony', 'Symphony', /SYMPHONY/], ['joyride', 'Joyride', /JOYRIDE/], ['simply', 'Simply', /SIMPLY/]]],
  ['keeway', 'Keeway', /KEEWAY/, [['matrix', 'Matrix', /MATRIX/], ['hurricane', 'Hurricane', /HURI?CANE/], ['focus', 'Focus', /FOCUS/], ['outlook', 'Outlook', /OUTLOOK/]]],
  ['malaguti', 'Malaguti', /MALAGUTI/, [['f10', 'F10', /\bF-? ?10\b/], ['f12', 'F12', /\bF-? ?12\b/], ['f15', 'F15', /\bF-? ?15\b/]]],
  ['cfmoto', 'CF Moto', /CF ?MOTO/, [['cforce', 'C Force', /C ?FORCE/], ['zforce', 'Z Force', /Z ?FORCE/], ['uforce', 'U Force', /U ?FORCE/]]],
  ['kineski', 'Kineski skuter (GY6)', /KINESK|\bKINEZ|\bGY6\b|\bCPI\b|CHINA/, []],
  ['quad', 'Quad / ATV', /\bATV\b|\bQUAD|POLARIS|CROSS\b/, []],
  ['ostali', 'Ostale marke', /BMW|KTM|KAWASAKI|DERBI|DUCATI|HUSQVARNA|ITALJET|BENELLI|BETA|CAGIVA|RIEJU|CPI/, []],
]
// Modeli dovoljno prepoznatljivi da se marka zna i kad nije napisana ("Vodena pumpa Beverly 300cc").
const SAMO_MODEL = new Set(['tomos-apn', 'tomos-a3', 'tomos-ctx80', 'tomos-atx50', 'tomos-bt50', 'piaggio-beverly', 'piaggio-liberty', 'piaggio-nrg', 'piaggio-hexagon', 'piaggio-x9', 'yamaha-aerox', 'yamaha-tmax', 'yamaha-xmax', 'yamaha-nmax', 'yamaha-majesty', 'honda-pcx', 'honda-forza', 'kymco-agility', 'kymco-people', 'kymco-downtown', 'aprilia-scarabeo', 'aprilia-leonardo', 'aprilia-atlantic', 'peugeot-speedfight', 'peugeot-vivacity', 'peugeot-kisbee', 'peugeot-ludix', 'suzuki-burgman', 'keeway-hurricane', 'keeway-matrix', 'cfmoto-cforce'])
function vozilaOd(naslov) {
  const T = bez(naslov).toUpperCase()
  const vm = []
  const mo = []
  for (const [s, , re, modeli] of VOZILA) {
    const marka = re.test(T)
    for (const [m, , mre] of modeli) if (mre.test(T) && (marka || SAMO_MODEL.has(`${s}-${m}`))) mo.push(`${s}-${m}`)
    // "Yamaha" u naslovu dijela za drugu marku ("Aprilia ... Yamaha 50cc") je takođe vozilo na koje paše
    if (marka || mo.some((m) => m.startsWith(s + '-'))) vm.push(s)
  }
  return { vm, mo }
}

// ---------- proizvođači dijelova ----------
const BREND = ['RMS', 'Givi', 'Kappa', 'Malossi', 'Vicma', 'HiFlo', 'Athena', 'TNT', 'Nypso', 'Kyoto', 'Dayco', 'Mitsuboshi', 'Laser', 'OMG', 'Champion', 'Motul', 'Bosch', 'NGK', 'Esjot', 'Polini', 'Naraku', 'Top Racing', 'All Balls', 'GP Kompozit', 'Yuasa', 'Ferodo', 'Brembo', 'Shad', 'Tudeks', 'Meteor', 'Michelin', 'Bridgestone', 'Pirelli', 'Dunlop', 'Mitas', 'Kenda', 'Vee Rubber', 'Sunstar', 'SKF', 'DID', 'Regina', 'Tucano', 'LS2', 'Nolan', 'Bs Battery']
const BREND_MAP = new Map(BREND.map((b) => [bez(b).toUpperCase(), b]))
const BREND_RE = BREND.map((b) => [b, new RegExp(`(^|[^A-Z0-9])${bez(b).toUpperCase().replace(/ /g, ' ?')}([^A-Z0-9]|$)`)])
function brendOd(naslov) {
  const T = bez(naslov).toUpperCase()
  return BREND_RE.find(([, re]) => re.test(T))?.[0] || null
}

// ---------- uredan naziv ----------
const VELIKA = new Set(['RMS', 'TNT', 'OMG', 'DID', 'CDI', 'LED', 'USB', 'GY6', 'ATV', 'UTV', 'GP', 'SYM', 'MBK', 'BMW', 'KTM', 'CF', 'NRG', 'KPL', 'ABS', 'DS', 'SKF', 'NGK', 'CPI', 'LS2', 'XT', 'PX', 'ET3', 'ET4', 'PK', 'SH', 'PCX', 'CRF', 'SR', 'AF1', 'APN', 'BT50', 'CTX80', 'ATX50', 'MT07', 'XL', 'HF', 'AC', 'DC', 'II', 'III', 'IV'])
const MALA = new Set(['ZA', 'NA', 'SA', 'U', 'I', 'S', 'OD', 'DO', 'PO', 'ILI', 'KOD', 'UZ', 'BEZ', 'IZ', 'PRI', 'A', 'SET', 'KOMPLET'])
const MARKE_PRIKAZ = new Map([...VOZILA.map(([, n]) => [bez(n).toUpperCase(), n]), ['T-MAX', 'T-Max'], ['X-MAX', 'X-Max'], ['N-MAX', 'N-Max'], ['VIVACITY', 'Vivacity'], ['SPEEDFIGHT', 'Speedfight'], ['BEVERLY', 'Beverly'], ['LIBERTY', 'Liberty'], ['AGILITY', 'Agility'], ['PEOPLE', 'People'], ['DOWNTOWN', 'Downtown'], ['BURGMAN', 'Burgman'], ['MAJESTY', 'Majesty'], ['AEROX', 'Aerox'], ['LEONARDO', 'Leonardo'], ['SCARABEO', 'Scarabeo'], ['NEXUS', 'Nexus'], ['RUNNER', 'Runner'], ['TYPHOON', 'Typhoon'], ['VESPA', 'Vespa'], ['TOMOS', 'Tomos'], ['KINESKI', 'Kineski'], ['SKUTER', 'skuter'], ['SKUTERE', 'skutere'], ['GIVI', 'Givi'], ['KAPPA', 'Kappa'], ['HIFLO', 'HiFlo'], ['ATHENA', 'Athena'], ['MALOSSI', 'Malossi'], ['VICMA', 'Vicma'], ['MOTUL', 'Motul']])
function lijepo(naslov) {
  const slova = naslov.replace(/[^\p{L}]/gu, '')
  const velika = slova.replace(/[^\p{Lu}]/gu, '').length
  let t = naslov.replace(/\s+/g, ' ').replace(/\s*[–—]\s*/g, ' - ').replace(/^AKCIJ?A+!*\s*/i, '').trim()
  if (velika / Math.max(1, slova.length) > 0.6) {
    t = t.split(' ').map((w, i) => {
      const cist = w.replace(/^[("]+|[,.:;!)"]+$/g, '')
      const k = bez(cist).toUpperCase()
      if (BREND_MAP.has(k)) return w.replace(cist, BREND_MAP.get(k))
      if (MARKE_PRIKAZ.has(k)) return w.replace(cist, MARKE_PRIKAZ.get(k))
      if (VELIKA.has(k)) return w.replace(cist, k)
      if (/\d/.test(cist) || cist === '-') return /[a-z]/.test(w) ? w : w.replace(/[A-ZŠĐČĆŽ]+/g, (m) => (m.length > 2 && /^\d*[A-ZŠĐČĆŽ]{3,}/.test(m) && !/\d/.test(m) ? m[0] + m.slice(1).toLowerCase() : m))
      if (MALA.has(k)) return i ? w.toLowerCase() : w[0] + w.slice(1).toLowerCase()
      const r = w.toLowerCase()
      return i === 0 ? r[0].toUpperCase() + r.slice(1) : r
    }).join(' ')
  }
  return t[0].toUpperCase() + t.slice(1)
}

// ---------- opis ----------
const emoji = /[\p{Extended_Pictographic}️‍​]/gu
const tekstOd = (h) => h.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(emoji, '').replace(/\s*[–—]\s*/g, ' - ').replace(/\s+/g, ' ').trim()
// Njihov uobičajeni uvod (MOTO SHOP MS ... Napomena) se vodi kao podaci o firmi, ne kao opis artikla.
function opisOd(html, naslov) {
  if (!html) return []
  const linije = html.replace(/\r/g, '').split(/<br\s*\/?>|<\/p>|<\/h\d>|<\/li>/i).map(tekstOd).filter(Boolean)
  // Uvod počinje sa "MOTO SHOP MS" (ponekad slijepljen sa naslovom) i završava napomenom o naručivanju.
  let tekst = linije.join('\n').replace(/MOTO ?SHOP ?MS[\s\S]*?(?:Napomena:[^\n]*po dogovoru\.?|$)/i, '\n')
  const nn = bez(naslov).toLowerCase().replace(/[^a-z0-9]/g, '')
  const cist = (t) => !/\b0\d\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b|\+387|viber|whatsapp|bavimo se prodajom|^keeway,yamaha,honda|zvati od|po[sš]aljite|^(ime|prezime|grad|adresu|broj telefona)$/i.test(t)
  return tekst.split('\n').map((l) => l.trim()).filter((l) => l.length > 3 && cist(l))
    .filter((l) => { const nl = bez(l).toLowerCase().replace(/[^a-z0-9]/g, ''); return !(nl.length < nn.length + 12 && (nn.startsWith(nl.slice(0, 20)) || nl.startsWith(nn.slice(0, 20)))) })
    .slice(0, 12)
}

// ---------- obrada ----------
const artikli = []
let bezDetalja = 0
for (const x of svi) {
  if (!izbor.has(x.id)) continue
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { try { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } catch { bezDetalja++ } } else { bezDetalja++; continue }
  const vr = vrstaOd(x)
  const n = lijepo(x.title)
  const { vm, mo } = vozilaOd(x.title)
  const br = brendOd(x.title)
  const slikeOlx = (d?.images?.length ? d.images : x.images || []).map((u) => u.replace('/sm/', '/lg/'))
  const mala = (x.image || x.images?.[0] || '').replace(CDN, '~')
  const cijena = x.price ? Math.round(x.price * 100) / 100 : 0
  const staro = x.has_discount && x.original_price && x.original_price > cijena ? Math.round(x.original_price * 100) / 100 : 0
  const a = {
    id: x.id, s: slug(n) + '-' + x.id, n, vr, c: cijena,
    ...(staro ? { o: staro } : {}), img: mala, ...(vm.length ? { vm } : {}), ...(mo.length ? { mo } : {}), ...(br ? { br } : {}),
    ...(x.state === 'used' ? { u: 1 } : {}), t: x.date,
  }
  artikli.push(a)
  const sp = []
  for (const at of d?.attributes || []) {
    if (['Vrsta oglasa', 'Stanje'].includes(at.name) || at.value == null || typeof at.value === 'object' || at.value === 'Ostalo') continue
    sp.push([at.name, String(at.value)])
  }
  const opis = opisOd(d?.additional?.description, x.title)
  writeFileSync(join(VAN, 'artikli', `${x.id}.json`), JSON.stringify({
    id: x.id, sl: slikeOlx.slice(0, 6).map((u) => u.replace(CDN, '~')), ...(opis.length ? { in: opis } : {}), ...(sp.length ? { sp } : {}),
    ...(d?.quantity > 1 ? { kol: d.quantity } : {}),
  }))
}
artikli.sort((p, q) => q.t - p.t)
for (const a of artikli) delete a.t
const poVrsti = (v) => artikli.filter((a) => a.vr === v).length
const odjeli = ODJELI.map((o) => ({ ...o, broj: artikli.filter((a) => VRSTE[a.vr][2] === o.s).length }))
const vrste = Object.fromEntries(Object.entries(VRSTE).map(([s, [n, j, odjel]]) => [s, { n, j, o: odjel, broj: poVrsti(s) }]).filter(([, v]) => v.broj))
const vozila = VOZILA.map(([s, n, , modeli]) => ({
  s, n, b: artikli.filter((a) => a.vm?.includes(s)).length,
  m: modeli.map(([m, mn]) => ({ s: `${s}-${m}`, n: mn, b: artikli.filter((a) => a.mo?.includes(`${s}-${m}`)).length })).filter((m) => m.b),
})).filter((v) => v.b)
const brojBr = {}
for (const a of artikli) if (a.br) brojBr[a.br] = (brojBr[a.br] || 0) + 1
const brendovi = Object.entries(brojBr).sort((p, q) => q[1] - p[1]).map(([n, b]) => ({ n, s: slug(n), b }))
writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, naPiku: UKUPNO_PIK, odjeli, vrste, vozila, brendovi, artikli }))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const linije = [['ID', 'Type', 'SKU', 'Name', 'Published', 'Regular price', 'Sale price', 'Categories', 'Brands', 'Images'].join(',')]
for (const a of artikli) {
  const j = JSON.parse(readFileSync(join(VAN, 'artikli', `${a.id}.json`), 'utf8'))
  linije.push(['', 'simple', 'olx-' + a.id, a.n, 1, a.o || a.c || '', a.o ? a.c : '', `${odjeli.find((o) => o.s === VRSTE[a.vr][2]).n} > ${VRSTE[a.vr][0]}`, a.br || '', j.sl.map((u) => u.replace('~', CDN)).join(', ')].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length} (izbor ${izbor.size}, na PIK-u ${UKUPNO_PIK}), bez detalja ${bezDetalja}`)
for (const o of odjeli) console.log(o.s, o.broj)
console.log('vozila', vozila.map((v) => `${v.n}:${v.b}[${v.m.map((m) => m.n + ':' + m.b).join(',')}]`).join(' '))
console.log('brendovi', brendovi.slice(0, 30).map((b) => `${b.n}:${b.b}`).join(' '))
console.log('bez vozila', artikli.filter((a) => !a.vm).length, 'bez brenda', artikli.filter((a) => !a.br).length)
if (process.argv[3] === '--primjeri') for (const a of artikli.slice(0, 60)) console.log(`${a.vr.padEnd(11)} ${(a.vm || []).join('+').padEnd(16)} ${a.n}`)
