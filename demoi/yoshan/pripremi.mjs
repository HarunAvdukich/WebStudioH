// Pravi katalog za demo YOSHAN (Cazin) iz OLX podataka (javni api.olx.ba).
// node demoi/yoshan/pripremi.mjs <izvor>
//   <izvor>: folder sa svi.json, agregacije.json i detalji/<id>.json
//   (vlasnikov računar: Documents/Hunar/klijenti/yoshan/olx).
// Piše public/demo-yoshan/podaci/katalog.json (lista) i podaci/artikli/<id>.json (jedan artikal,
// kao WooCommerce REST: opis, karakteristike, specifikacije, slike), a WooCommerce CSV u <izvor>/woocommerce.csv.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const IZVOR = process.argv[2]
if (!IZVOR) throw new Error('Navedi folder sa OLX podacima')
const VAN = 'public/demo-yoshan/podaci'
rmSync(join(VAN, 'artikli'), { recursive: true, force: true })
mkdirSync(join(VAN, 'artikli'), { recursive: true })
const svi = JSON.parse(readFileSync(join(IZVOR, 'svi.json'), 'utf8'))
const UKUPNO_PIK = JSON.parse(readFileSync(join(IZVOR, 'agregacije.json'), 'utf8')).categories.reduce((z, c) => z + c.count, 0)
const CDN = 'https://d4n0y8dshd77z.cloudfront.net/listings/'

// ---------- odjeli i vrste ----------
const ODJELI = [
  { s: 'nadzor', n: 'Video nadzor' },
  { s: 'pristup', n: 'Pristup i interfoni' },
  { s: 'alarmi', n: 'Alarmi i ozvučenje' },
  { s: 'mobiteli', n: 'Mobiteli i satovi' },
  { s: 'racunari', n: 'Računari i gaming' },
  { s: 'tv', n: 'TV i zvuk' },
  { s: 'dom', n: 'Dom i kuhinja' },
  { s: 'vozila', n: 'Romobili i ljepota' },
]
// vrsta: [množina, jednina, odjel]
const VRSTE = {
  kamere: ['Kamere', 'Kamera', 'nadzor'],
  snimaci: ['Snimači', 'Snimač', 'nadzor'],
  hdd: ['Diskovi za snimanje', 'Disk za snimanje', 'nadzor'],
  nosaci: ['Nosači i kućišta', 'Nosač ili kućište', 'nadzor'],
  mreza: ['Kablovi i mreža', 'Kabl ili mrežni dio', 'nadzor'],
  displeji: ['Monitori i displeji', 'Monitor', 'nadzor'],
  pristup: ['Kontrola pristupa', 'Kontrola pristupa', 'pristup'],
  interfoni: ['Interfoni', 'Interfon', 'pristup'],
  rampe: ['Rampe i kapije', 'Rampa ili kapija', 'pristup'],
  alarmi: ['Alarmi i detektori', 'Alarm ili detektor', 'alarmi'],
  ozvucenje: ['Ozvučenje', 'Ozvučenje', 'alarmi'],
  mobiteli: ['Mobiteli i telefoni', 'Mobitel', 'mobiteli'],
  satovi: ['Pametni satovi', 'Pametni sat', 'mobiteli'],
  tableti: ['Tableti', 'Tablet', 'mobiteli'],
  oprema: ['Oprema za mobitele', 'Oprema za mobitel', 'mobiteli'],
  rmonitori: ['Monitori', 'Monitor', 'racunari'],
  periferija: ['Tastature, miševi, slušalice', 'Periferija', 'racunari'],
  laptopi: ['Laptopi i torbe', 'Laptop', 'racunari'],
  printeri: ['Printeri', 'Printer', 'racunari'],
  mrezna: ['Mrežna oprema', 'Mrežna oprema', 'racunari'],
  gaming: ['Gaming', 'Gaming', 'racunari'],
  tvovi: ['Televizori', 'Televizor', 'tv'],
  tvoprema: ['Oprema za TV', 'Oprema za TV', 'tv'],
  zvucnici: ['Zvučnici i slušalice', 'Zvučnik', 'tv'],
  kuhinja: ['Kuhinjski aparati', 'Kuhinjski aparat', 'dom'],
  ciscenje: ['Usisivači i pegle', 'Usisivač ili pegla', 'dom'],
  klima: ['Klime i grijalice', 'Klima ili grijalica', 'dom'],
  ostalodom: ['Ostalo za dom', 'Ostalo za dom', 'dom'],
  romobili: ['Električni romobili', 'Električni romobil', 'vozila'],
  ljepota: ['Ljepota i njega', 'Ljepota i njega', 'vozila'],
  ostalo: ['Ostala oprema', 'Ostala oprema', 'dom'],
}
const PO_KATEGORIJI = {
  31: 'mobiteli', 2076: 'satovi', 1495: 'tableti', 1044: 'oprema', 254: 'oprema', 34: 'oprema', 271: 'oprema', 1045: 'oprema', 1092: 'oprema', 2575: 'oprema',
  163: 'rmonitori', 170: 'periferija', 1521: 'periferija', 1499: 'periferija', 2148: 'periferija', 39: 'laptopi', 1493: 'laptopi', 166: 'printeri',
  152: 'mrezna', 194: 'mrezna', 196: 'mrezna', 2114: 'mrezna', 197: 'mrezna', 151: 'mrezna', 156: 'mrezna', 1500: 'mrezna', 427: 'mrezna', 895: 'periferija',
  290: 'gaming', 292: 'gaming', 2051: 'gaming',
  1748: 'tvovi', 2574: 'tvoprema', 1764: 'tvoprema', 2073: 'tvoprema', 2068: 'tvoprema', 1608: 'tvoprema', 2392: 'zvucnici', 1230: 'zvucnici', 1235: 'zvucnici', 2409: 'zvucnici',
  834: 'kuhinja', 833: 'kuhinja', 838: 'kuhinja', 1886: 'kuhinja', 831: 'kuhinja', 832: 'kuhinja', 800: 'kuhinja', 1277: 'kuhinja', 2667: 'kuhinja', 1174: 'kuhinja', 1887: 'ciscenje',
  1226: 'ciscenje', 1744: 'ciscenje', 782: 'klima', 775: 'klima', 777: 'klima', 792: 'ostalodom', 1979: 'ostalodom', 1220: 'ostalodom', 1225: 'ostalodom',
  2529: 'romobili', 1268: 'romobili', 1403: 'ljepota', 1401: 'ljepota', 1377: 'ljepota', 1400: 'ljepota', 1407: 'ljepota', 2669: 'ljepota', 282: 'ljepota', 1387: 'ljepota',
  2115: 'ostalo', 1242: 'ostalo', 976: 'romobili', 1186: 'rampe', 2698: 'rampe', 813: 'pristup', 2349: 'interfoni', 817: 'alarmi', 812: 'alarmi', 819: 'alarmi',
}
const bez = (t) => String(t).replace(/Đ/g, 'DJ').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '')
const slug = (t) => bez(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

// Oprema za sigurnost se često vodi pod "Ostalo"; vrsta se čita iz naslova.
const PRAVILA = [
  ['nosaci', /NOSA[CČ]|KU[CĆ]I[SŠ]T|KONZOL|KUTIJA ZA (NADZBUK|MONTA)|NADBUKN|NADZBUKN|STUB ZA|DS-1\d{3}Z|DS-1280|DS-1260|DS-1273|ADAPTER ZA MONTA|ZIDNI NOSA|SUNCOBRAN|PLO[CČ]A ZA MONTA/i],
  ['snimaci', /SNIMA[CČ]|\bNVR\b|\bDVR\b|\bXVR\b|DS-7\d{3}|DS-96\d{2}|DS-77\d{2}|DS-86/i],
  ['hdd', /\bHDD\b|HARD DISK|DISK ZA VIDEO|PURPLE|SURVEILLANCE|MICRO ?SD|MEMORIJSKA KARTICA ZA/i],
  ['rampe', /RAMP[AEU]|KLIZN|KAPIJ|DS-TMG|BG30|MOTOR ZA|BRUSHLESS|SEMAFOR|SIGNALNA LAMPA|FOTO ?[CĆ]ELIJ|RADAR ZA RAMP|STUBI?C?E? ZA/i],
  ['interfoni', /INTERFON|DS-KD|DS-KH|DS-KV|\bVI-K|MODUL ZA IMENA|STANAR|VIDEO ?VRATA/i],
  ['pristup', /PRISTUP|[CČ]ITA[CČ]|MIFARE|TERMINAL|BIOMETR|DS-K[1-9]|BRAVA|BRAVE|TASTER|EMERGENCY|ELEKTROMAGNET|RFID|KARTIC|TURNIKET|DS-PDMV|PRSTOM|LICA|PREPOZNAVANJ/i],
  ['alarmi', /ALARM|AJAX|DETEKTOR|SENZOR|SIRENA|CENTRALA|\bPIR\b|MAGNETNI KONTAKT|DS-PD|DS-PS|DS-PWA|SOLO|ZCO|\bFC4|ADRESABIL|VATRO|DIM[AU]?\b|PLIN|\bCO\b|HYBRID PRO|HS2|DS-UV|PANIK|BATERIJA ZA ALARM|AKUMULATOR/i],
  ['ozvucenje', /ZVU[CČ]NIK|POJA[CČ]ALO|MIKROFON|SPK\d|PAMPC|AUDIO|\bVC\d|HORNA|OZVU[CČ]|MIKSER|MIXER|KOMPRESOR ZA ZVUK/i],
  ['mreza', /SWITCH|RJ45|CAT\.?\s?[5-7]|UTP|FTP|PATCH|KABL|SPOJNICA|KONEKTOR|\bBNC\b|\bRG-?\d|OPTI[CČ]|VLAKN|RACK|ORMAR|\bPOE\b|MRE[ZŽ]NI|EXTENDER|ROUTER|ACCESS POINT|NAPAJANJE|ADAPTER|\bUPS\b|STRUJNI|MEDIA KONVERTOR|SFP|PIGTAIL|RAZVODNA|DISTRIBUTER|LED TRAKA|LED SIGNAL|TRAFO|IZVOR NAPAJ|DC /i],
  ['displeji', /MONITOR|TOTEM|DISPLEJ|VIDEO ?ZID|DS-D\d|DS-D5/i],
  // kamere zadnje: riječ "kamera" se pojavljuje i uz nosače i kućišta
  ['kamere', /KAMER|CAMERA|DS-2C[DE]|DS-2DE|DS-2SE|DS-2XE|DS-2TD|DS-2TP|EZVIZ|TAPO C|IMOU|IP KAM|TERMALN|CAM\b|FISHEYE|CCTV/i],
]
// Generičke kategorije (Ostalo) miješaju sigurnosnu opremu i robu za kuću; prvo se prepoznaje roba.
const GENERICKE = new Set([868, 369, 250, 198, 1050, 1077, 774, 366, 725, 816])
const POTROSACKI = [
  ['alarmi', /\bFC\d{3}|FIRECLASS|\bFCP|FCLINK|FCFOM|JAVLJA[CČ]|ADRESABIL|PROTIVPO[ZŽ]AR|\bPC\d{3,4}\w*\b.*KU[CĆ]I|\bHS2|\bPC1864|SCO SENZOR|DETEKTOR|LANTERNA|PODNO[ZŽ]J|DUCT PROBE|STROBE|\bSIMTK|KONVENCIONALN|DPK\d/i],
  ['kamere', /TAPO C|EZVIZ|SOLARNA 4G/i],
  ['zvucnici', /SLU[SŠ]ALIC|BUDS|\bTWS\b|HEADPHONES|AIRPODS|LINKBUDS|POWERBEATS|(BLUETOOTH|BE[ZŽ]I[CČ]N\w*) (ZVU[CČ]NIK|SPEAKER)|BLUETOOTH SPEAKER|ZVU[CČ]NIK GO|SOUND OUTDOOR/i],
  ['tableti', /TABLET/i],
  ['mobiteli', /REDMI|GALAXY A|NOKIA|MEANIT|MOBITEL|IPHONE|TELEFON/i],
  ['oprema', /NAO[CČ]ALE|POWER ?BANK|PUNJA[CČ]|LED LAMPA|PRIVJESAK|SJCAM|AKCIJSK|LAVALIER|MIKROFON BOROFONE|BE[ZŽ]I[CČ]NI MIKROFON/i],
  ['romobili', /ROMOBIL/i],
  ['laptopi', /LENOVO|\bHP \d|LAPTOP|IDEAPAD|GAMING CHAIR/i],
  ['printeri', /PRINTER|XEROX|PAPIR/i],
  ['rmonitori', /GAMING MONITOR/i],
  ['tvoprema', /TV STICK|TV BOX|ANTENA|PROJEKTOR/i],
  ['tvovi', /SMART TV|TELEVIZOR|CRYSTAL UHD/i],
  ['ljepota', /BRIJANJE|EPILATOR|FEN ZA KOSU|PEGLA ZA KOSU|UVIJA[CČ]|[CČ]ETKA ZA KOSU|MASA[ZŽ]ER|IRIGATOR|TRIMER/i],
  ['kuhinja', /MIKSER|MLJEVENJ|VAGA|BOKAL|KAFU|KAFE|GRILL|RE[SŠ]O|FRITEZ|INDUKCIJ|KOKICE|VAKUUM|PE[CĆ]NIC|PLO[CČ]A|ZLN|FLORIA/i],
  ['mrezna', /DOCK|DOKING|MERCUSYS/i],
  ['ostalo', /[SŠ]TIPALJK|PARICA|TESTER KABLOVA|ALAT ZA/i],
]
function vrstaOd(x) {
  const T = x.title
  const k = PO_KATEGORIJI[x.category_id]
  if (GENERICKE.has(x.category_id) || !k) {
    if (x.category_id !== 816) for (const [v, re] of POTROSACKI) if (re.test(T)) return v
    for (const [v, re] of PRAVILA) if (re.test(T)) return v
    return x.category_id === 816 || x.category_id === 369 ? 'mreza' : 'ostalo'
  }
  if (['ostalo', 'ostalodom'].includes(k)) for (const [v, re] of PRAVILA) if (re.test(T)) return v
  return k
}

// ---------- brendovi ----------
const BREND = ['Hikvision', 'Ajax', 'Ezviz', 'Tapo', 'TP-Link', 'Xiaomi', 'Redmi', 'Samsung', 'Apple', 'Canyon', 'Mercusys', 'HP', 'Zilan', 'XO', 'Home', 'Blackview', 'Vivax', 'Philips',
  'Rowenta', 'Panasonic', 'Tefal', 'SEB', 'Aeno', 'Sony', 'Segway', 'Tesla', 'Gembird', 'Gorenje', 'Lenovo', 'Hoco', 'Borofone', 'Ansec', 'Floria', 'Amiko', 'ZED', 'Meanit', 'Solo',
  'Esperanza', 'Aukey', 'Novastar', 'Rampage', 'Horna', 'Imou', 'Dahua', 'Honor', 'Huawei', 'Motorola', 'Realme', 'Oppo', 'Tecno', 'Logitech', 'JBL', 'Anker', 'Baseus', 'Nintendo', 'Sjcam',
  'Xtrike', 'Genesis', 'Havit', 'Bosch', 'Beko', 'Vox', 'Ariston', 'Midea', 'Remington', 'Babyliss', 'Braun', 'Wahl', 'Yoshan', 'Superior', 'Ubiquiti', 'Tenda', 'D-Link', 'Cudy', 'Brother', 'Epson',
  'Canon', 'Asus', 'Acer', 'Dell', 'Msi', 'Lg', 'Hisense', 'Tcl', 'Sencor', 'Taurus', 'Black+Decker', 'Karcher', 'Dyson', 'Roborock', 'Dreame', 'Playstation', 'Xbox', 'Aqara', 'Sonoff', 'Eufy']
const BREND_RE = BREND.map((b) => [b, new RegExp(`(^|[^A-Z0-9])${b.toUpperCase().replace(/[+]/g, '\\+')}([^A-Z0-9]|$)`)])
function brendOd(naslov) {
  const T = bez(naslov).toUpperCase()
  if (/\bIPHONE\b/.test(T)) return 'Apple'
  const nadjen = BREND_RE.find(([, re]) => re.test(T))
  if (nadjen) return nadjen[0] === 'Playstation' ? 'Sony' : nadjen[0]
  if (/\bDS-[0-9A-Z]/.test(T)) return 'Hikvision'
  return null
}

// ---------- uredan naziv ----------
const RIJECI = {
  mrezni: 'mrežni', snimac: 'snimač', nosac: 'nosač', kuciste: 'kućište', zvucnik: 'zvučnik', citac: 'čitač', pojacalo: 'pojačalo', predpojacalo: 'predpojačalo', montazu: 'montažu', montaza: 'montaža',
  uredjaj: 'uređaj', kartica: 'kartica', kartice: 'kartice', kartica_: '', zidni: 'zidni', stupcasti: 'stupčasti', stupčasti: 'stupčasti', vanjski: 'vanjski', unutrasnja: 'unutrašnja', unutrasnji: 'unutrašnji',
  sigurnosna: 'sigurnosna', sigurnosni: 'sigurnosni', bezicni: 'bežični', bezicna: 'bežična', bezicno: 'bežično', samostojeci: 'samostojeći', zastitno: 'zaštitno', zastita: 'zaštita', kamera: 'kamera',
  racunar: 'računar', racunari: 'računari', ucitavac: 'učitavač', senzor: 'senzor', cvrsti: 'čvrsti', mikrofonom: 'mikrofonom', pamcenje: 'pamćenje', jacina: 'jačina', stampac: 'štampač', ekran: 'ekran',
  upravljac: 'upravljač', upravljivi: 'upravljivi', sacuvati: 'sačuvati', napajanje: 'napajanje', nazidni: 'nazidni', plafonski: 'plafonski', visecÍ: 'viseći', viseci: 'viseći', cetkica: 'četkica',
  masinica: 'mašinica', masina: 'mašina', sisanje: 'šišanje', pegla: 'pegla', usisivac: 'usisivač', stapni: 'štapni', bezicni_: '', konektor: 'konektor', spojnica: 'spojnica', djecija: 'dječija', djecije: 'dječije',
  odvlazivac: 'odvlaživač', isusivac: 'isušivač', ormar: 'ormar', ulaz: 'ulaz', izlaz: 'izlaz', pristup: 'pristup', kontrola: 'kontrola', kontroler: 'kontroler', razvodna: 'razvodna', digitalni: 'digitalni',
  termalni: 'termalni', beskontaktna: 'beskontaktna', biometrijski: 'biometrijski', aluminijska: 'aluminijska', aluminijski: 'aluminijski', ozvucenje: 'ozvučenje', komplet: 'komplet', set: 'set',
  tipkovnica: 'tipkovnica', misa: 'miša', tastatura: 'tastatura', tastature: 'tastature', slusalice: 'slušalice', punjac: 'punjač', grijalica: 'grijalica', cajnik: 'čajnik', kuhalo: 'kuhalo',
}
const VELIKA = new Set(['HDD', 'NVR', 'DVR', 'XVR', 'LED', 'LCD', 'USB', 'HDMI', 'WI-FI', 'WIFI', 'GB', 'TB', 'RAM', 'UHD', 'FHD', 'HD', '4K', '8K', 'PTZ', 'POE', 'POE+', 'UPS', 'TV', 'PC', 'SSD', 'RJ45', 'IP', 'DC', 'AC', 'LAN',
  'SIM', 'GPS', 'LTE', 'NFC', 'OLED', 'QLED', 'RGB', 'BNC', 'CCTV', 'SPK', 'MP', 'ACC', 'RFID', 'LCD', 'DVB-T2', 'ATX', 'SMD', 'IR', 'VGA', 'PS5', 'PS4', 'PS3', 'PC', 'UTP', 'FTP', 'SFP', 'RG6', 'RG-6', 'RG11', 'WH', 'BL', 'II', 'III',
  'IV', 'VI', 'AI', 'RC', 'CO', 'NO2', 'USB-C', 'RMS', 'DSB', 'SW', 'LK', 'XXL', 'XL', 'MIFARE', 'DTV', 'FM', 'AM', 'GT', 'PRO', 'PPC', 'MS', 'XO', 'HP', 'ZED', 'SEB', 'JBL', 'LG', 'TCL', 'MSI', 'GTA'])
const MALA = new Set(['ZA', 'NA', 'SA', 'U', 'I', 'S', 'OD', 'DO', 'PO', 'ILI', 'ZA', 'KOD', 'UZ', 'BEZ', 'IZ', 'PRI', 'A', 'IN', 'AND', 'WITH', 'FOR', 'ZAJEDNO', 'ILI', 'ZVUK'])
const BREND_MAP = new Map(BREND.map((b) => [bez(b).toUpperCase(), b]))
function dijakritici(w) { const k = bez(w).toLowerCase(); return RIJECI[k] ?? null }
function lijepo(naslov) {
  const slova = naslov.replace(/[^\p{L}]/gu, '')
  const velika = slova.replace(/[^\p{Lu}]/gu, '').length
  let t = naslov.replace(/\s+/g, ' ').replace(/\s*[–—]\s*/g, ' - ').trim()
  if (velika / Math.max(1, slova.length) > 0.6) {
    t = t.split(' ').map((w, i) => {
      const cist = w.replace(/^[("]+|[,.:;!)"]+$/g, '')
      const k = bez(cist).toUpperCase()
      if (BREND_MAP.has(k)) return w.replace(cist, BREND_MAP.get(k))
      if (VELIKA.has(k)) return w.replace(cist, k)
      if (/\d/.test(cist) || cist === '-') return w
      if (MALA.has(k)) return i ? w.toLowerCase() : w[0] + w.slice(1).toLowerCase()
      const d = dijakritici(cist)
      const mala = w.toLowerCase()
      const r = d !== null ? w.toLowerCase().replace(cist.toLowerCase(), d) : mala
      return i === 0 ? r[0].toUpperCase() + r.slice(1) : r
    }).join(' ')
  } else {
    t = t.replace(/\bMREZNI\b/gi, 'Mrežni')
  }
  return t
}

// ---------- opis ----------
const KRAJ = /^(FISKALN|KUPOVIN|POSJETITE|LOKACIJA|GARANCIJ|KONTAKT|DOSTAVA|NARU[CČ]I|PRODAJNI|RADNO VRIJEME|PLA[CĆ]ANJE|USLOVI|POPUST|SERVIS I PODR)/
const emoji = /[\p{Extended_Pictographic}️‍]/gu
const tekstOd = (h) => h.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(emoji, '').replace(/\s*[–—]\s*/g, ' - ').replace(/\s+/g, ' ').trim()
function opisOd(html) {
  const out = { in: [], sk: [], sp: [] }
  if (!html) return out
  let rez = html.replace(/\r/g, '')
  if (!/<(p|ul|ol|li)\b/i.test(rez)) rez = rez.split(/\n+/).map((p) => `<p>${p}</p>`).join('')
  let nacin = 'intro', naslovSek = null
  let prviStrong = true
  for (const m of rez.matchAll(/<(p|ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const [, tag, unutra] = m
    if (tag.toLowerCase() === 'p') {
      const t = tekstOd(unutra)
      if (!t) continue
      const cisto = bez(t).toUpperCase()
      if (/^(KONTAKT|EMAIL|E-MAIL|TELEFON|Y O S H A N|YOSHAN|PIK|DOSTAVA|NARU[CČ]I)/.test(cisto) || /Y O S H A N|INFO\.YOSHAN/.test(cisto)) { nacin = 'kraj'; continue }
      if (nacin === 'kraj') continue
      if (KRAJ.test(cisto) && t.length < 90) { nacin = 'kraj'; continue }
      if (/^<strong>/i.test(unutra.trim().replace(emoji, '').trim()) || /^[A-ZŠĐČĆŽ0-9 ,:/+–&.()-]{4,60}:?$/.test(t)) {
        // naslov odjeljka
        if (prviStrong && nacin === 'intro' && !out.in.length) { prviStrong = false; continue } // naslov proizvoda
        prviStrong = false
        if (/TEHNI[CČ]KE|SPECIFIKACIJ|KARAKTERISTIKE PROIZVODA/.test(cisto)) { nacin = 'spec'; continue }
        if (t.length < 70) { nacin = 'sek'; naslovSek = t.replace(/:$/, '').toLowerCase().replace(/^./, (c) => c.toUpperCase()); continue }
      }
      prviStrong = false
      if (nacin === 'intro' || nacin === 'sek') {
        if (nacin === 'sek') out.sk.push({ h: naslovSek, i: [t] }); else out.in.push(t)
      }
      if (nacin === 'spec') { const kv = t.split(/:\s+/); if (kv.length >= 2) out.sp.push([kv[0], kv.slice(1).join(': ')]) }
    } else {
      const stavke = [...unutra.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((l) => l[1])
      if (nacin === 'kraj') continue
      if (nacin === 'spec') {
        for (const s of stavke) {
          const kv = tekstOd(s).match(/^([^:]{2,60}):\s*(.+)$/)
          if (kv) out.sp.push([kv[1].trim(), kv[2].trim()])
          else { const t = tekstOd(s); if (t) (out.sk.at(-1)?.h === 'Još' ? out.sk.at(-1) : out.sk[out.sk.push({ h: 'Još', i: [] }) - 1]).i.push(t) }
        }
      } else {
        const lista = stavke.map(tekstOd).filter(Boolean)
        if (lista.length) out.sk.push({ h: naslovSek || 'Karakteristike', i: lista })
      }
    }
  }
  // spoji odjeljke istog naslova
  const spojeni = []
  for (const s of out.sk) { const p = spojeni.find((x) => x.h === s.h); if (p) p.i.push(...s.i); else spojeni.push({ ...s, i: [...s.i] }) }
  // Stavke oblika "Ključ: vrijednost" u listi karakteristika idu u tabelu specifikacija.
  for (const s of spojeni) {
    const kv = s.i.map((t) => t.match(/^([^:]{2,40}):\s+(.{1,120})$/))
    if (kv.filter(Boolean).length >= 2) {
      out.sp.push(...kv.filter(Boolean).map((m) => [m[1].trim(), m[2].trim()]))
      s.i = s.i.filter((_, n) => !kv[n])
    }
  }
  out.sk = spojeni.filter((s) => s.i.length)
  out.in = out.in.filter((p) => p.length > 15).slice(0, 3)
  const cist = (t) => !/\b0\d\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b|@|Mala Lisa|Viber/i.test(t)
  out.in = out.in.filter(cist)
  for (const s of out.sk) s.i = s.i.filter(cist)
  out.sk = out.sk.filter((s) => s.i.length)
  out.sp = out.sp.filter(([k, v]) => cist(k + ' ' + v))
  return out
}

// ---------- obrada ----------
const atr = (d, ime) => (d?.attributes || []).find((a) => a.name === ime || a.attr_code === ime)?.value
function oznake(x, o, d) {
  const T = bez(`${x.title} ${o.in.join(' ')}`).toUpperCase()
  const tg = []
  if (/WI-?FI|WIRELESS|BEZICN\w+ KAMER/.test(T)) tg.push('wifi')
  if (/\bPTZ\b|ROTIRAJ|OKRETN/.test(T)) tg.push('ptz')
  if (/\bPOE\b/.test(T)) tg.push('poe')
  if (/VANJSK|OUTDOOR|IP6[5-8]|DS-2CE1[6-9]|DS-2CE7[0-9]|DS-2CD[12]\d{2}3|IP66/.test(T)) tg.push('vani')
  if (/UNUTRASNJ|INDOOR|BEBI|DJECIJ|BABY/.test(T)) tg.push('unutra')
  if (/\b4G\b|\bSIM\b|LTE/.test(T)) tg.push('4g')
  if (/KUPOL|DOME|TURRET|DS-2CE5|DS-2CE7[56]|DS-2CD[12]\d4/.test(T)) tg.push('kupola')
  if (/BULLET|CILINDR|DS-2CE1[6-9]|DS-2CD[12]\d2/.test(T)) tg.push('bullet')
  return tg
}
const artikli = []
let bezDetalja = 0
for (const x of svi) {
  const f = join(IZVOR, 'detalji', `${x.id}.json`)
  let d = null
  if (existsSync(f)) { try { const j = JSON.parse(readFileSync(f, 'utf8')); d = j.data || j } catch { bezDetalja++ } } else bezDetalja++
  const vr = vrstaOd(x)
  const o = opisOd(d?.additional?.description)
  // Prvi red opisa često ponavlja naslov.
  const nt = bez(x.title).toLowerCase().replace(/[^a-z0-9]/g, '')
  o.in = o.in.filter((p) => { const np = bez(p).toLowerCase().replace(/[^a-z0-9]/g, ''); return !(np.length < nt.length + 30 && (np.startsWith(nt.slice(0, 24)) || nt.startsWith(np.slice(0, 24)))) })
  // Naslov iz opisa (sa dijakriticima) ako je ista stvar kao OLX naslov.
  const prvi = tekstOd((d?.additional?.description || '').match(/<strong>([\s\S]*?)<\/strong>/)?.[1] || '')
  const norm = (t) => bez(t).toLowerCase().replace(/[^a-z0-9]/g, '')
  const sirovi = prvi && norm(prvi).startsWith(norm(x.title)) ? prvi : x.title
  const n = lijepo(sirovi)
  const slikeOlx = (d?.images?.length ? d.images : x.images || []).map((u) => u.replace('/sm/', '/lg/'))
  const mala = (x.image || x.images?.[0] || '').replace(CDN, '~')
  const cijena = x.price ? Math.round(x.price * 100) / 100 : 0
  const staro = x.has_discount && x.original_price ? Math.round(x.original_price * 100) / 100 : 0
  const br = brendOd(x.title)
  const mp = (bez(x.title) + ' ' + o.sp.map((p) => p.join(' ')).join(' ')).match(/(\d{1,2}(?:[.,]\d)?)\s?MP\b/i)?.[1]?.replace(',', '.')
  const snim = vr === 'snimaci' ? (x.title.match(/DS-?(?:\w+-)?7[0-9]?(\d{2})/i) || x.title.match(/DS-?\w*?7[0-9](\d{2})/i)) : null
  const kanala = snim ? +snim[1] : (x.title.match(/(\d{1,2})\s?(?:KANALA|CH\b|KANAL)/i) || [])[1]
  const tg = ['kamere', 'snimaci'].includes(vr) ? oznake(x, o, d) : []
  const a = {
    id: x.id, s: slug(n) + '-' + x.id, n, vr, c: cijena,
    ...(staro ? { o: staro } : {}), img: mala, ...(br ? { br } : {}), ...(tg.length ? { tg } : {}),
    ...(mp && vr === 'kamere' ? { mp: +mp } : {}), ...(kanala && vr === 'snimaci' && +kanala <= 64 ? { ch: +kanala } : {}),
    ...(x.state === 'used' ? { u: 1 } : {}), t: x.date,
  }
  artikli.push(a)
  const sirovo = tekstOd(d?.additional?.description || '')
  const gar = (sirovo.match(/(\d+)\s+godin\w*\s+garancij/i) || sirovo.match(/garancij\w*:?\s+(\d+)\s+godin/i))?.[1]
  const rate = sirovo.match(/rate do (\d+)\s+mjesec/i)?.[1]
  const sp = [...o.sp]
  for (const at of d?.attributes || []) {
    if (['Vrsta oglasa', 'Stanje', 'Šifra'].includes(at.name) || at.value === 'Ostalo' || at.value == null || typeof at.value === 'object') continue
    if (!sp.some(([k]) => bez(k).toLowerCase() === bez(at.name).toLowerCase())) sp.push([at.name, String(at.value)])
  }
  writeFileSync(join(VAN, 'artikli', `${x.id}.json`), JSON.stringify({
    id: x.id, sl: slikeOlx.slice(0, 6).map((u) => u.replace(CDN, '~')), ...(o.in.length ? { in: o.in } : {}), ...(o.sk.length ? { sk: o.sk } : {}), ...(sp.length ? { sp } : {}),
    ...(d?.sku_number ? { sku: d.sku_number } : {}),
    ...(gar ? { gar: +gar } : {}), ...(rate ? { rate: +rate } : {}), ...(/fiskaln/i.test(sirovo) ? { fis: 1 } : {}),
  }))
}
artikli.sort((p, q) => q.t - p.t)
for (const a of artikli) delete a.t
const poVrsti = (v) => artikli.filter((a) => a.vr === v).length
const odjeli = ODJELI.map((o) => ({ ...o, broj: artikli.filter((a) => VRSTE[a.vr][2] === o.s).length }))
const vrste = Object.fromEntries(Object.entries(VRSTE).map(([s, [n, j, odjel]]) => [s, { n, j, o: odjel, broj: poVrsti(s) }]).filter(([, v]) => v.broj))
const brojBr = {}
for (const a of artikli) if (a.br) brojBr[a.br] = (brojBr[a.br] || 0) + 1
const brendovi = Object.entries(brojBr).sort((p, q) => q[1] - p[1]).map(([n, b]) => ({ n, s: slug(n), b }))
writeFileSync(join(VAN, 'katalog.json'), JSON.stringify({ ukupno: artikli.length, naPiku: UKUPNO_PIK, sCijenom: artikli.filter((a) => a.c).length, odjeli, vrste, brendovi, artikli }))

// ---------- WooCommerce CSV (za kasniji prenos, van gita) ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
const linije = [['ID', 'Type', 'SKU', 'Name', 'Published', 'Regular price', 'Categories', 'Brands', 'Images'].join(',')]
for (const a of artikli) {
  const j = JSON.parse(readFileSync(join(VAN, 'artikli', `${a.id}.json`), 'utf8'))
  linije.push(['', 'simple', 'olx-' + a.id, a.n, 1, a.c || '', `${odjeli.find((o) => o.s === VRSTE[a.vr][2]).n} > ${VRSTE[a.vr][0]}`, a.br || '', j.sl.map((u) => u.replace('~', CDN)).join(', ')].map(csv).join(','))
}
writeFileSync(join(IZVOR, 'woocommerce.csv'), '﻿' + linije.join('\n'))

console.log(`artikala ${artikli.length} (na PIK-u ${UKUPNO_PIK}), sa cijenom ${artikli.filter((a) => a.c).length}, bez detalja ${bezDetalja}`)
for (const o of odjeli) console.log(o.s, o.broj)
for (const [s, v] of Object.entries(vrste)) console.log('  ', s, v.broj)
console.log('brendovi', brendovi.slice(0, 40).map((b) => `${b.n}:${b.b}`).join(' '))
console.log('bez brenda', artikli.filter((a) => !a.br).length)
if (process.argv[3] === '--primjeri') {
  const f = (v) => artikli.filter((a) => a.vr === v).slice(0, 14).map((a) => `  ${a.n}${a.ch ? ' [' + a.ch + 'ch]' : ''}${a.mp ? ' [' + a.mp + 'MP]' : ''}${a.tg ? ' ' + a.tg : ''}`).join('\n')
  for (const v of ['ostalo', 'mreza', 'kamere', 'snimaci', 'oprema']) console.log(v + '\n' + f(v))
}
