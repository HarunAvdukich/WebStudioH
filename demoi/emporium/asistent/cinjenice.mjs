// Činjenice o agenciji za AI asistenta: samo ono što već piše na sajtu (src/firma.js, "Prodajete?" i podnožje).
import { AGENTICE, PITANJA, TEL_T, MAIL, OCJENA, radi } from '../src/firma.js'
import { bez } from './pretraga.mjs'

export const ADRESA = 'Ive Andrića 11, 76100 Brčko'
export const RADNO = 'ponedjeljak do petak od 9 do 17 h, subota od 9 do 14 h, nedjeljom ne radi'
// Od riječi do riječi sa stranice "O nama" (test provjerava da tamo i dalje piše).
export const USLUGE = {
  iskustvo: 'agenti iza sebe imaju više od 17 godina iskustva',
  kredit: 'U saradnji sa bankama u BiH dobijete informacije o mogućnostima kreditiranja i pomoć kroz cijeli proces.',
  procjena: 'Vrijednost procjenjujemo prema tržištu i savjetujemo Vas i kad kupujete i kad prodajete.',
  papiri: 'Pripremimo dokumentaciju za notara i uknjižbu. Sa stručnim saradnicima pomažemo i kod legalizacije, etažiranja i parcelacije.',
  adaptacija: 'Za renoviranje sarađujemo s arhitektima, vodoinstalaterima, električarima, stolarima i molerima.',
  najam: 'Za vlasnike naplaćujemo stanarinu, provjeravamo jesu li režije plaćene i brinemo o održavanju.',
  cijena: 'Cijenu određujete Vi, a mi Vam kažemo šta pokazuje tržište.',
}
export const cinjenice = (sad = new Date()) => [
  'Agencija: Emporium Nekretnine, Brčko.', `Kancelarija: ${ADRESA}.`, `Radno vrijeme: ${RADNO}. Sada: ${radi(sad).t}.`, `Telefon agencije: ${TEL_T}. Email: ${MAIL}.`,
  `Agentice (svaku nekretninu vodi jedna od njih): ${AGENTICE.map((a) => `${a.ime} ${a.telT}`).join('; ')}.`,
  `Google ocjena: ${String(OCJENA.o).replace('.', ',')} iz ${OCJENA.n} recenzije.`,
  ...PITANJA.map(([p, k, o]) => `${p} ${k} ${o}`),
  'Kad neko prodaje preko agencije: naprave fotografije i video, oglase i pregovaraju umjesto prodavca, skupe papire i zakažu notara, organizuju isplatu.',
  `Agencija radi od početka 2016. godine, a ${USLUGE.iskustvo}.`, `Stambeni kredit: ${USLUGE.kredit}`, `Procjena vrijednosti: ${USLUGE.procjena}`, `Papiri i pravna pomoć: ${USLUGE.papiri}`,
  `Adaptacija: ${USLUGE.adaptacija}`, `Kad vlasnik izdaje preko agencije: ${USLUGE.najam}`, `Cijena pri prodaji: ${USLUGE.cijena}`,
  'Kako ide kupovina: izaberete nekretninu, organizujemo obilazak, dobijete vlasničku dokumentaciju, pripremimo potpisivanje kupoprodajnog ugovora i pomognemo oko upisa u zemljišne knjige.',
].join('\n')

// Teme koje pravila prepoznaju, a u podacima nema odgovora: bez modela idu pravo agentici, a ne u pretragu.
export const NEPOZNATO = /hipotek|kredit|\bbank|\bbanc|\brat[ea]\b|vrijed(i|e|nost)\b|procjen|porez|notar|advokat|rezij|racun|kompenzacij|zamjen|komsij|\bps[ai]\b|\bmack|ljubimc|drzavljan|dijaspor|inostran|u stranoj|bez dolask|cijen\w* .*\b(rast|pas[ct]|pad)|lic\w* podat|vlasnik\w* (broj|telefon)|(podat\w*|broj|telefon) vlasnik/

// Odgovor na pitanja o agenciji kad nema modela. null: nije takvo pitanje.
export function oAgenciji(pitanje, sad = new Date()) {
  const t = bez(pitanje), [kupci, fiksna, , papiri, preko] = PITANJA
  if (/radno vrijeme|do kad\w* radi|kad\w* radi|otvoren|radite li( danas| sutra| vikend\w*| praznik\w*| nedjelj\w*| subot\w*)?\s*\?*$|nedjelj|subot|vikendom|praznik/.test(t)) return `Radno vrijeme je ${RADNO}. ${radi(sad).t}.`
  if (/adres|gdje (se nalaz|ste)|kancelarij\w* (je|se)|kako doci/.test(t)) return `Kancelarija je na adresi ${ADRESA}.`
  if (/obilazak|obilaz|pogleda(ti|m) (stan|kuc|uzivo)|zakaz|termin/.test(t)) return 'Za obilazak nazovite ili pišite agentici koja vodi nekretninu. Termin se prilagodi Vašem rasporedu.'
  if (/(razgovara|pricat|spojit|spoji me|povez)\w* .*(covjek|osob|agent|nekim|vama)|\b(ziv\w*|prav\w*) (covjek|osob)/.test(t)) return `Naravno. Nazovite ili pišite agenciji. Radno vrijeme je ${RADNO}.`
  if (/kredit|\bbank|\bbanc/.test(t) && !/kartic/.test(t)) return USLUGE.kredit
  if (/procjen|procijen|vrijed\w*( \w+)? (moj|nas)|vrijednost (moj|nas|nekretnin|kuc|stan)/.test(t)) return USLUGE.procjena
  if (/legaliz|etaziran|parcelacij|(pomaz|pomoc|radite).*uknjizb/.test(t)) return USLUGE.papiri
  if (/adaptacij|renovira(ti|nj|mo)|majstor/.test(t)) return USLUGE.adaptacija
  if (/(izda(m|ti|jem|vati)|iznajmi(m|ti)) (svoj|moj)/.test(t)) return USLUGE.najam
  if (/od kad\w* (radi|postoji)|koliko (dugo|godina) (radi|postoji)|iskustv/.test(t)) return `Radimo od početka 2016. godine, a naši ${USLUGE.iskustvo}.`
  if (/proviz|naknad|kolik\w* (kost\w*|naplac\w*) (uslug|posred)|uslug\w* za kupc/.test(t)) return `${kupci[2]} Ako prodajete, uslove Vam najbolje kaže agencija.`
  if (/ugovor/.test(t)) return kupci[2]
  if (/isplati\b|isplativ|zarad|investici|ulaga/.test(t)) return 'O isplativosti ne mogu savjetovati. To je najbolje pitati agenciju.'
  if (/(cijena|cijene|cijenu).*(fiksn|dogovor|spust|niz[ae]|manj|poprav)|(dogovor|spust|niz[ae]\b).*cijen|popust|cjenk|pogodb/.test(t)) return `${fiksna[2]}`
  if (/papir|dokumentacij|uknjiz.*(sve|svi)|vlasnick/.test(t)) return papiri[2]
  if (/(prodajem|prodati|prodao|prodala|prodaj\w* (svoj|moj))/.test(t)) return /drug\w* agencij|preko drugih/.test(t) ? `${preko[1]} ${preko[2]}` : 'Agencija napravi fotografije i video, oglasi nekretninu i pregovara umjesto Vas, skupi papire, zakaže notara i organizuje isplatu. Nazovite ili pišite, pa dođu pogledati.'
  if (/telefon|broj telefona|kontakt|nazv|nazov|email|mejl|whatsapp|viber/.test(t)) return `Telefon agencije je ${TEL_T}, a email ${MAIL}.`
  return null
}
