// Podaci ambulante. Izvor: Google Maps profil i zakazivanje.ba (4. 12. 2026),
// izlog ambulante (dežurni telefoni). Usluge, raspored i pet shop su primjer
// za skicu dok ih ambulanta ne potvrdi.

export const AMBULANTA = {
  ime: 'Vetanova',
  puno: 'Veterinarska ambulanta Vetanova',
  adresa: 'Vojvode Radomira Putnika 56',
  mjesto: '71123 Lukavica, Istočno Novo Sarajevo',
  telefon: '065 435 843',
  telefonTel: '+38765435843',
  dezurni: ['065 435 843', '065 475 255'],
  whatsapp: '38765435843',
  ocjena: '4,8',
  recenzija: 165,
  maps: 'https://maps.google.com/?cid=840697118897970244',
  mapaUgradi: 'https://www.google.com/maps?q=Veterinarska+ambulanta+Vetanova,+Vojvode+Radomira+Putnika+56,+Lukavica&output=embed',
}

// 0 = nedjelja. [od, do] u minutama od ponoći.
export const RADNO = {
  0: null,
  1: [8 * 60, 16 * 60],
  2: [8 * 60, 16 * 60],
  3: [8 * 60, 16 * 60],
  4: [8 * 60, 16 * 60],
  5: [8 * 60, 16 * 60],
  6: [8 * 60, 14 * 60],
}
export const PRIMJERI_TERMINA = [
  { min: 8 * 60, ljubimac: 'Luna', vrsta: 'macka', razlog: 'Vakcinacija', vlasnik: 'Jelena P.' },
  { min: 8 * 60 + 40, ljubimac: 'Max', vrsta: 'pas', razlog: 'Kontrola', vlasnik: 'Dragan M.' },
  { min: 9 * 60 + 20, ljubimac: 'Žuća', vrsta: 'pas', razlog: 'Pregled', vlasnik: 'Nikola S.', napomena: 'šepa na zadnju lijevu' },
  { min: 10 * 60 + 40, ljubimac: 'Tom', vrsta: 'macka', razlog: 'Sterilizacija', vlasnik: 'Milica J.' },
  { min: 13 * 60, ljubimac: 'Aron', vrsta: 'pas', razlog: 'Nalazi krvi', vlasnik: 'Saša K.' },
  { min: 14 * 60 + 20, ljubimac: 'Bela', vrsta: 'pas', razlog: 'Čip i pasoš', vlasnik: 'Ivana R.' },
]

export const DANI = ['Nedjelja', 'Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota']
export const DANI_KRATKO = ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub']
export const MJESECI = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'augusta', 'septembra', 'oktobra', 'novembra', 'decembra']

export const USLUGE = [
  { id: 'pregled', naziv: 'Pregled i dijagnostika', opis: 'Kad ljubimac ne jede, šepa ili jednostavno nije svoj. Prvo pregled, pa terapija prema nalazu.', trajanje: 20, ikona: 'stetoskop' },
  { id: 'vakcinacija', naziv: 'Vakcinacija i pasoš', opis: 'Vakcine za štence, mačiće i odrasle, bjesnoća, čipovanje i pasoš za put.', trajanje: 20, ikona: 'spric' },
  { id: 'sterilizacija', naziv: 'Sterilizacija i kastracija', opis: 'Za pse i mačke. Termin dogovaramo unaprijed, a dan prije dobijete upute.', trajanje: 60, ikona: 'zastita' },
  { id: 'laboratorija', naziv: 'Laboratorija i nalazi', opis: 'Krvna slika i biohemija, da terapija ne ide napamet nego po nalazu.', trajanje: 20, ikona: 'epruveta' },
  { id: 'rendgen', naziv: 'Rendgen', opis: 'Kad je zaista potreban, a ne rutinski. Najprije pregled, pa odluka.', trajanje: 30, ikona: 'kost' },
  { id: 'infuzija', naziv: 'Infuzija i liječenje', opis: 'Infuzija, previjanje i liječenje rana i apscesa, uz kontrole dok ne ozdravi.', trajanje: 40, ikona: 'kap' },
]

export const RAZLOZI = [
  { id: 'pregled', naziv: 'Pregled', opis: 'Nešto nije u redu' },
  { id: 'vakcinacija', naziv: 'Vakcinacija', opis: 'Redovna ili prva vakcina' },
  { id: 'kontrola', naziv: 'Kontrola', opis: 'Poslije terapije ili operacije' },
  { id: 'laboratorija', naziv: 'Nalazi krvi', opis: 'Vađenje krvi i analiza' },
  { id: 'sterilizacija', naziv: 'Sterilizacija', opis: 'Dogovor termina operacije' },
  { id: 'pasos', naziv: 'Čip i pasoš', opis: 'Za put ili prvi put' },
]

// Rečenice iz Google recenzija (4. 12. 2026), skraćene, pravopis ispravljen.
export const RECENZIJE = [
  { tekst: 'Profesionalnost, znanje i ljubav prema životinjama vide se od prvog trenutka. Rijetko se sreće veterinar koji je istovremeno vrhunski stručnjak i tako divan čovjek.', kad: 'prije 5 mjeseci' },
  { tekst: 'Ništa nije radio napamet, na osnovu nalaza odredio je terapiju. Ambulanta je odlično opremljena, a pristup je ujedno profesionalan i prijateljski.', kad: 'prije 6 mjeseci' },
  { tekst: 'Rekao je: „Mogu vam uzeti pare, ali mi nije cilj. Daću mu sad koktel, ako ne bude bolje u toku dana, onda radimo rendgen.“ Dok sam došla do kuće, moj pas je bio dobro.', kad: 'prije mjesec dana' },
  { tekst: 'Izuzetno posvećeni, pažljivi, empatični i strpljivi, sa dugogodišnjim iskustvom. Na raspolaganju su uvijek, i poslije radnog vremena.', kad: 'Google recenzija' },
  { tekst: 'Divan, nježan i iskusan veterinar, apsolutno sve preporuke za dr. Milana!', kad: 'prije mjesec dana' },
  { tekst: 'Ljubazno osoblje, usluga odlična, cijena povoljna.', kad: 'prije 3 godine' },
]

// Pet shop: brendovi sa polica u ambulanti (slike sa Google Maps). Tačan spisak
// i cijene unosi ambulanta.
export const SHOP_GRUPE = [
  { id: 'psi', naziv: 'Hrana za pse', slika: 'shop-premil' },
  { id: 'macke', naziv: 'Hrana za mačke', slika: 'shop-zid' },
  { id: 'poslastice', naziv: 'Poslastice', slika: 'shop-gosbi' },
  { id: 'njega', naziv: 'Njega i oprema', slika: 'shop-zid' },
]

export const ARTIKLI = [
  { id: 'premil-maxi-adult', grupa: 'psi', brend: 'Premil', naziv: 'Maxi Adult', opis: 'Piletina i riža, za odrasle pse većih rasa.', pakovanja: ['3 kg', '15 kg'], boja: '#1F3E8C' },
  { id: 'premil-large', grupa: 'psi', brend: 'Premil', naziv: 'Large Adult', opis: 'Super premium hrana za velike rase, 72% životinjskih proteina.', pakovanja: ['15 kg'], boja: '#203A6B' },
  { id: 'premil-junior', grupa: 'psi', brend: 'Premil', naziv: 'Top Junior', opis: 'Za štence u rastu, od 2 do 12 mjeseci.', pakovanja: ['1 kg', '3 kg', '10 kg'], boja: '#B4283C' },
  { id: 'gosbi-adult', grupa: 'psi', brend: 'Gosbi', naziv: 'Exclusive Adult', opis: 'Hrana bez žitarica sa svježim mesom, za osjetljive pse.', pakovanja: ['2 kg', '12 kg'], boja: '#C9A060' },
  { id: 'gosbi-puppy', grupa: 'psi', brend: 'Gosbi', naziv: 'Exclusive Puppy', opis: 'Za štence svih rasa, sa ribljim uljem.', pakovanja: ['2 kg', '12 kg'], boja: '#6E9C6A' },
  { id: 'premil-cat', grupa: 'macke', brend: 'Premil', naziv: 'Cat Adult', opis: 'Za odrasle mačke, piletina i losos.', pakovanja: ['2 kg', '8 kg'], boja: '#C2477A' },
  { id: 'gosbi-cat', grupa: 'macke', brend: 'Gosbi', naziv: 'Exclusive Cat Sterilized', opis: 'Za sterilisane mačke, manje masti, zdrav urinarni trakt.', pakovanja: ['1 kg', '7 kg'], boja: '#8A6BB0' },
  { id: 'gosbi-konzerva', grupa: 'macke', brend: 'Gosbi', naziv: 'Konzerve za mačke', opis: 'Vlažna hrana, više okusa.', pakovanja: ['185 g'], boja: '#D2733F' },
  { id: 'gosbits', grupa: 'poslastice', brend: 'Gosbits', naziv: 'Poslastice za trening', opis: 'Male mekane kockice, idealne za nagradu.', pakovanja: ['75 g'], boja: '#2F7D84' },
  { id: 'natsbi', grupa: 'poslastice', brend: 'Natsbi', naziv: 'Prirodne grickalice', opis: 'Sušeno meso, bez dodataka.', pakovanja: ['100 g'], boja: '#4C4C4C' },
  { id: 'ogrlica', grupa: 'njega', brend: 'Ambulanta', naziv: 'Ogrlice i povodci', opis: 'Više veličina i boja, isprobate na licu mjesta.', pakovanja: ['S', 'M', 'L'], boja: '#262463' },
  { id: 'antiparazit', grupa: 'njega', brend: 'Ambulanta', naziv: 'Zaštita od krpelja i buha', opis: 'Ampule i ogrlice. Preporučimo pravu prema težini ljubimca.', pakovanja: ['do 10 kg', '10 do 25 kg', 'preko 25 kg'], boja: '#3C7A3A' },
]

// Ljubimac iz primjera, da karton i pogled ambulante nisu prazni.
export function primjerLjubimci(danas) {
  const d = (dana) => iso(dodajDane(danas, dana))
  return [
    { id: 'bobi', ime: 'Bobi', vrsta: 'pas', rasa: 'Bišon', rodjen: '2021-04-10', vlasnik: 'Ana', slika: 'bison',
      vakcine: [
        { naziv: 'Godišnja vakcina (DHPPi+L)', datum: d(-353) },
        { naziv: 'Bjesnoća', datum: d(-353) },
      ] },
    { id: 'mila', ime: 'Mila', vrsta: 'macka', rasa: 'Domaća mačka', rodjen: '2022-08-01', vlasnik: 'Ana', slika: 'macka-transporter',
      vakcine: [{ naziv: 'Godišnja vakcina (RCP)', datum: d(-200) }] },
  ]
}

export const VAKCINE = {
  pas: ['Godišnja vakcina (DHPPi+L)', 'Bjesnoća', 'Štenad: prva vakcina', 'Štenad: druga vakcina'],
  macka: ['Godišnja vakcina (RCP)', 'Bjesnoća', 'Mačići: prva vakcina'],
  drugo: ['Vakcina prema vrsti'],
}

// Pomoćne funkcije za datume (lokalno vrijeme).
export function dodajDane(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x }
export function iso(d) { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}` }
export function izIso(s) { const [g, m, d] = s.split('-').map(Number); return new Date(g, m - 1, d) }
export function datumLijepo(d) { const x = typeof d === 'string' ? izIso(d) : d; return `${x.getDate()}. ${MJESECI[x.getMonth()]}` }
export function sat(min) { return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}` }
export function danaDo(datum, danas = new Date()) {
  const a = izIso(iso(danas)); const b = typeof datum === 'string' ? izIso(datum) : datum
  return Math.round((b - a) / 86400000)
}
export function sljedecaVakcina(ljubimac) {
  if (!ljubimac.vakcine?.length) return null
  const zadnja = [...ljubimac.vakcine].sort((a, b) => b.datum.localeCompare(a.datum))[0]
  return { naziv: zadnja.naziv, datum: iso(dodajDane(izIso(zadnja.datum), 365)) }
}
export function uDanima(n) {
  if (n === 0) return 'danas'
  if (n === 1) return 'sutra'
  if (n < 0) return `kasni ${-n} ${-n === 1 ? 'dan' : 'dana'}`
  return `za ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'dan' : 'dana'}`
}

// Status radnog vremena za traku na vrhu.
export function statusSada(sada = new Date()) {
  const r = RADNO[sada.getDay()]
  const min = sada.getHours() * 60 + sada.getMinutes()
  if (r && min >= r[0] && min < r[1]) return { otvoreno: true, tekst: `Otvoreno do ${sat(r[1])}` }
  for (let i = 0; i < 7; i++) {
    const d = dodajDane(sada, i)
    const rr = RADNO[d.getDay()]
    if (!rr) continue
    if (i === 0 && min >= rr[0]) continue
    const kad = i === 0 ? 'danas' : i === 1 ? 'sutra' : DANI[d.getDay()].toLowerCase()
    return { otvoreno: false, tekst: `Zatvoreno · otvaramo ${kad} u ${sat(rr[0])}` }
  }
  return { otvoreno: false, tekst: 'Zatvoreno' }
}

export const slika = (ime) => `/demo-vetanova/slike/${ime}.webp`

// Dativ imena ljubimca za poruke: Bobi -> Bobiju, Mila -> Mili, Rex -> Rexu.
export function dativ(ime) {
  if (!ime) return ime
  if (/[aA]$/.test(ime)) return ime.slice(0, -1) + 'i'
  if (/[iI]$/.test(ime)) return ime + 'ju'
  if (/[eEoOuU]$/.test(ime)) return ime
  return ime + 'u'
}
