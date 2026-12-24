// Podaci sa emporium-nekretnine.com, 21. 12. 2026.
export const TEL = '+38766900222'
export const TEL_T = '066 900 222'
export const MAIL = 'info@emporium-nekretnine.com'
// Njihov Google profil, link sa njihove stranice Kontakt.
export const GOOGLE = 'https://maps.app.goo.gl/RD3qXxySfkN1qh8x8'
// Bez broja ide na agenciju; uz agenticu na njen broj (tel u AGENTICE).
export const wa = (t, tel = TEL) => `https://wa.me/${tel.replace(/\D/g, '')}?text=${encodeURIComponent(t)}`

// Zvanje sa njihovih stranica oglasa.
export const ZVANJE = 'Savjetnik za nekretnine u prometu'
export const AGENTICE = [
  { k: 'Gorana', koga: 'Goranu', ime: 'Gorana Tanasić', slika: 'gorana', tel: '+38766900222', telT: '066 900 222', mail: 'gorana.tanasic@emporium-nekretnine.com' },
  { k: 'Božana', koga: 'Božanu', ime: 'Božana Mirić', slika: 'bozica', tel: '+38766900222', telT: '066 900 222', mail: 'bozica.miric@emporium-nekretnine.com' },
  { k: 'Ivana', koga: 'Ivanu', ime: 'Ivana Petrović', slika: 'ivanapetrovic', tel: '+38766900485', telT: '066 900 485', mail: 'ivana.petrovic@emporium-nekretnine.com' },
]

// Recenzije sa Googlea (njihov Trustindex na početnoj, 21. 12. 2026), doslovno i cijele, sve sa 5 zvjezdica.
// Samo one na latinici (odluka vlasnika); ukupna ocjena je sa njihovog Google profila (22. 12. 2026).
export const OCJENA = { o: 4.7, n: 103 }
export const RECENZIJE = [
  { i: 'Draginja Radulovic', t: 'Sa ovom agencijom za nekretnine sarađujem već duži period i moje iskustvo je izuzetno pozitivno. Od samog početka odnos je bio korektan, profesionalan i pun razumijevanja za moje želje.\n\nPosebno bih istakla njihovu dostupnost, strpljenje i spremnost da u svakom trenutku pruže jasne i tačne informacije. Cijeli proces je bio transparentan, bez neprijatnih iznenađenja, što mi je ulilo veliko povjerenje.\n\nOsjeća se da posao rade s puno posvećenosti, odgovornosti i poštovanja prema klijentima. Zahvaljujući njihovom znanju i iskustvu, saradnja je protekla glatko i bez stresa.\n\nIskreno ih preporučujem svima koji traže pouzdanu, ozbiljnu i profesionalnu agenciju za nekretnine. Moje mišljenje o njima je izuzetno lijepo i sa sigurnošću bih im se ponovo obratila.' },
  { i: 'Ljubica Seslic', t: 'Samo riječi hvale za zaposlene i njihovu profesjonalnost. Saradjujemo dugi niz godina, od iznajmljivanja, kupovine-prodaje. Jako profesjonalni. Preporuka 10/10' },
  { i: 'Dejan Misic', t: 'Sve pohvale za emporium nekretine. Jako ljubazno osoblje,pomazu i izlaze u susret za sve sto je potrebno. Svima bih preporucio saradnju sa njima.' },
  { i: 'Nebojsa Kokorus', t: 'Odlična agencija! Profesionalni, brzi i posvećeni.Preporuka 10/10!' },
  { i: 'Zorica Blazic', t: 'Zaista jako profesionalno i odgovorno ,sve pohvale za agenciju i agente 🍀' },
  { i: 'Marija Antic', t: 'Veoma iskusan i angazovan tim, sve preporuke :)' },
]

// Pitanje, kratak odgovor koji se vidi krupno i ostatak. Sve je sa njihovog sajta.
export const PITANJA = [
  ['Koliko košta usluga za kupce?', 'Ništa.', 'Za kupce je posredovanje besplatno. Organizujemo obilazak i pomažemo oko dokumentacije i kupoprodajnog ugovora.'],
  ['Je li cijena nekretnine fiksna?', 'Uglavnom nije.', 'U većini slučajeva se o cijeni može razgovarati. Javite nam koliko nudite.'],
  ['Mogu li zakazati poseban termin za obilazak?', 'Možete.', 'Prilagodimo se Vašem rasporedu. Ako trebate promijeniti termin, samo nam javite na vrijeme.'],
  ['Jesu li papiri uredni?', 'Jesu.', 'Nekretnine za koje posredujemo imaju urednu vlasničku dokumentaciju, i dobijete je prije bilo kakvog koraka prema kupovini.'],
  ['Već prodajem preko drugih. Možete li i Vi?', 'Možemo.', 'Naš ugovor o posredovanju ne traži ekskluzivnost, samo cijena ne smije biti niža od one koju ste postavili kod nas.'],
]

// Radno vrijeme: pon do pet 09 do 17, sub 09 do 14. Vraća stanje u ovom trenutku u Brčkom.
const RADNO = { 1: [9, 17], 2: [9, 17], 3: [9, 17], 4: [9, 17], 5: [9, 17], 6: [9, 14] }
// Dani kad agencija radi, od sutra: za prijedlog termina obilaska. Subotom rade do 14 h, pa poslijepodneva nema.
export function termini(sad = new Date(), koliko = 6) {
  const [g, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Sarajevo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(sad).split('-').map(Number), l = []
  for (let i = 1; l.length < koliko; i++) {
    const t = new Date(Date.UTC(g, m - 1, d + i)), n = t.getUTCDay()
    if (RADNO[n]) l.push({ kratko: DANI[n].slice(2, 5), dan: DANI[n], datum: `${t.getUTCDate()}. ${t.getUTCMonth() + 1}.`, popodne: RADNO[n][1] > 14 })
  }
  return l
}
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
