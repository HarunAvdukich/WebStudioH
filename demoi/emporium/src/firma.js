// Podaci sa emporium-nekretnine.com, 21. 12. 2026.
export const TEL = '+38766900222'
export const TEL_T = '066 900 222'
export const MAIL = 'info@emporium-nekretnine.com'
// Njihov Google profil, link sa njihove stranice Kontakt.
export const GOOGLE = 'https://maps.app.goo.gl/RD3qXxySfkN1qh8x8'
export const wa = (t) => `https://wa.me/38766900222?text=${encodeURIComponent(t)}`

// Zvanje sa njihovih stranica oglasa.
export const ZVANJE = 'Savjetnik za nekretnine u prometu'
export const AGENTICE = [
  { k: 'Gorana', koga: 'Goranu', ime: 'Gorana Tanasić', slika: 'gorana', tel: '+38766900222', telT: '066 900 222', mail: 'gorana.tanasic@emporium-nekretnine.com' },
  { k: 'Božana', koga: 'Božanu', ime: 'Božana Mirić', slika: 'bozica', tel: '+38766900222', telT: '066 900 222', mail: 'bozica.miric@emporium-nekretnine.com' },
  { k: 'Ivana', koga: 'Ivanu', ime: 'Ivana Petrović', slika: 'ivanapetrovic', tel: '+38766900485', telT: '066 900 485', mail: 'ivana.petrovic@emporium-nekretnine.com' },
]

// Recenzije su sa Googlea i navode se doslovno.
export const GLAVNA_RECENZIJA = {
  t: 'Posebno bih istakla njihovu dostupnost, strpljenje i spremnost da u svakom trenutku pruže jasne i tačne informacije. Cijeli proces je bio transparentan, bez neprijatnih iznenađenja, što mi je ulilo veliko povjerenje.',
  i: 'Draginja Radulovic',
}
export const RECENZIJE = [
  { t: 'Презадовољан, увијек доступни, културни, писмени, љубазни. Све похвале за овакву агенцију.', i: 'Borisz', l: 'sr-Cyrl' },
  { t: 'Jako ljubazno osoblje,pomazu i izlaze u susret za sve sto je potrebno.', i: 'Dejan Misic' },
  { t: 'Нећете погријешити ако их изаберете!', i: 'Владана Черњајев', l: 'sr-Cyrl' },
  { t: 'Veoma iskusan i angazovan tim', i: 'Marija Antic' },
]

export const PITANJA = [
  ['Koliko košta usluga za kupce?', 'Ništa. Za kupce je posredovanje besplatno. Organizujemo obilazak i pomažemo oko dokumentacije i kupoprodajnog ugovora.'],
  ['Kolika je provizija za prodavce?', '3% od postignute cijene, ili 2% uz ekskluzivno zastupanje. Plaća se pri potpisivanju prvog pisanog akta ili ugovora.'],
  ['Mogu li zakazati poseban termin za obilazak?', 'Da, prilagodimo se Vašem rasporedu. Ako trebate promijeniti termin, samo nam javite na vrijeme.'],
  ['Jesu li papiri uredni?', 'Da. Nekretnine za koje posredujemo imaju urednu vlasničku dokumentaciju, i dobijete je prije bilo kakvog koraka prema kupovini.'],
  ['Je li cijena fiksna?', 'U većini slučajeva nije, može se razgovarati. Javite nam koliko nudite.'],
  ['Moja nekretnina je već kod druge agencije. Možete li je oglasiti i Vi?', 'Možemo. Naš ugovor o posredovanju ne traži ekskluzivnost, samo cijena ne smije biti niža od one koju ste postavili kod nas.'],
]

// Radno vrijeme: pon do pet 09 do 17, sub 09 do 14. Vraća stanje u ovom trenutku u Brčkom.
const RADNO = { 1: [9, 17], 2: [9, 17], 3: [9, 17], 4: [9, 17], 5: [9, 17], 6: [9, 14] }
const DANI = ['u nedjelju', 'u ponedjeljak', 'u utorak', 'u srijedu', 'u četvrtak', 'u petak', 'u subotu']
export function radi(sad = new Date()) {
  const d = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Sarajevo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(sad).map((x) => [x.type, x.value]))
  const dan = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday)
  const h = +d.hour + +d.minute / 60
  const r = RADNO[dan]
  if (r && h >= r[0] && h < r[1]) return { otvoreno: true, t: `Otvoreno do ${r[1]}\u00a0h` }
  if (r && h < r[0]) return { otvoreno: false, t: 'Otvaramo danas u 9\u00a0h' }
  let n = 1
  while (!RADNO[(dan + n) % 7]) n++
  return { otvoreno: false, t: `Otvaramo ${n === 1 ? 'sutra' : DANI[(dan + n) % 7]} u 9\u00a0h` }
}
