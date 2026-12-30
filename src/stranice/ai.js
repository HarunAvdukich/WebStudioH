// Tekst stranice /ai-asistent: AI asistent na stranici i automatizacije posla. Samo na bosanskom
// (kao /zakazivanje i /olx). Kao urađeno se predstavlja samo ono što radi na mrt.ba
// (src/content/radovi/mrt.md); ostalo je "po dogovoru". Brojke su iz src/brojke.js i src/dodaci.js.
// Ne obećava se broj klijenata ni prodaje: garantuje se samo ono što je u našim rukama.

import { ASISTENT, ASISTENT_MJESECNO, ASISTENT_PITANJA, AUTOMATIZACIJA, olxVeza } from '../dodaci.js'
import { katalogMrt, oglasiMrt } from '../brojke.js'
import { PRVA } from '../placanje.js'
import { formatBroj } from '../lib/pokreti/racun.js'

const katalog = katalogMrt('bs')
const olx = oglasiMrt('bs')
const pitanjaMjesecno = formatBroj(ASISTENT_PITANJA, 'bs')

export const jezik = 'bs'
export const put = '/ai-asistent'

export const seo = {
  naslov: 'AI asistent za web shop i automatizacije · Hunar',
  opis: `AI asistent odgovara kupcima iz Vašeg kataloga i noću, a automatizacije preuzimaju ručni posao. Asistent od ${ASISTENT} KM, automatizacije od ${AUTOMATIZACIJA} KM.`,
}

export const vrh = {
  nad: 'AI asistent i automatizacije',
  naslov: 'Odgovara kupcima i kad Vi ne stignete.',
  uvod: 'Asistent na Vašoj stranici odgovara iz Vašeg kataloga i cjenovnika, u bilo koje doba. Kad nije siguran, kupca uputi na Vas. Ovako radi Kobi na mrt.ba.',
}
export const dugmad = {
  pitaj: 'Želim asistenta',
  poruka: 'Zdravo, zanima me AI asistent. Bavim se: ',
  mrt: 'Pitajte Kobija na mrt.ba',
}

// Proba na prvom ekranu (ilustracija razgovora, ništa se ne šalje).
export const proba = {
  naslov: 'Kliknite pitanje kupca.',
  ime: 'Asistent Vaše radnje',
  napomena: 'Ilustracija. Pravi asistent odgovara iz Vaših artikala, cijena i pravila.',
  kupac: 'Kupac',
  razgovori: [
    { p: 'Imate li kosilicu za manje dvorište?', o: 'Imamo. Za manje dvorište dovoljna je električna kosilica sa užim rezom. Evo tri koje su na stanju, sa cijenama.' },
    { p: 'Šaljete li pouzećem u Tuzlu?', o: 'Šaljemo pouzećem u cijelu BiH. Cijena dostave i rok piše na stranici Dostava, a mogu Vam ih i ja ispisati.' },
    { p: 'Gdje je moja narudžba?', o: 'Narudžbe i reklamacije rješava čovjek. Evo broja i WhatsAppa, pa Vam odmah odgovore.' },
  ],
}

export const dokaz = {
  naslov: 'Ovo već radi na mrt.ba.',
  uvod: 'Sve dolje je iz trgovine koju smo napravili i koju održavamo.',
  brojke: [
    { broj: katalog.a.broj, opis: `${katalog.imenica.split(' ')[0]} u katalogu iz kojeg odgovara asistent Kobi`, datum: `provjereno ${katalog.a.datum}` },
    { broj: olx.o.broj, opis: `${olx.imenica} koji se sami ažuriraju iz web shopa`, datum: `provjereno ${olx.o.datum}` },
    { broj: '14 s', opis: 'od nove cijene u shopu do OLX oglasa', datum: 'test 6. 10. 2026' },
  ],
  link: 'Pročitajte studiju mrt.ba',
  put: '/radovi/mrt',
}

export const asistent = {
  naslov: 'Šta radi asistent.',
  stavke: [
    'Odgovara na bosanskom, danju i noću',
    'Predlaže artikle koji stvarno postoje u Vašem katalogu',
    'Narudžbe i reklamacije odmah predaje čovjeku',
    'Vi vidite šta su kupci pitali i ispravite odgovor, pa ga sljedeći put zna',
    'Kupcu kaže da ne šalje lične podatke, a e-mail i telefon se uklanjaju prije nego pitanje ode AI modelu',
  ],
}

// `radi` = već radi na mrt.ba; ostalo pravimo po dogovoru i ne predstavljamo kao urađeno.
export const automatizacije = {
  naslov: 'Posao koji se radi sam.',
  uvod: 'Ono što danas prekucavate, kopirate, pišete ispočetka ili zaboravite, može ići brže ili samo.',
  radiOznaka: 'Radi na mrt.ba',
  dogovorOznaka: 'Po dogovoru',
  lista: [
    { naslov: 'OLX oglasi iz web shopa', opis: 'Cijenu promijenite jednom, a oglas se ažurira sam.', cijena: olxVeza.bs, radi: true },
    { naslov: 'Uvoz od dobavljača', opis: 'Artikli, cijene i zalihe stižu od dobavljača, bez ručnog prekucavanja.', cijena: 'po dogovoru', radi: true },
    { naslov: 'Feed za Ananas', opis: 'Trgovina sama priprema artikle, cijene i zalihu za Ananas.', cijena: 'po dogovoru', radi: true },
    { naslov: 'Uređivanje sadržaja uz AI', opis: 'Opise i tekstove sređujete kroz Claude ili ChatGPT, bez pristupa narudžbama i kupcima.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: true },
    { naslov: 'Odgovori na poruke kupaca', opis: 'Za poruku sa WhatsAppa, Vibera ili maila AI pripremi odgovor po Vašim cijenama i pravilima. Vi ga pogledate i pošaljete.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
    { naslov: 'Pisanje poruka i ponuda', opis: 'Iz nekoliko podataka nastane uredna poruka kupcu ili ponuda, bez pisanja ispočetka.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
    { naslov: 'Opisi artikala i oglasa', opis: 'Iz naziva i osobina nastane opis za web shop i OLX.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
    { naslov: 'Objave za Facebook i Instagram', opis: 'Od slike i dvije rečenice nastane objava, a Vi je odobrite.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
    { naslov: 'Upit odmah na telefon', opis: 'Poruka sa stranice stiže Vama na mail i telefon, a kupac dobije potvrdu da ste je primili.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
    { naslov: 'Podsjetnik za termin', opis: 'Klijent dan ranije dobije poruku, pa manje termina ostane prazno.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
    { naslov: 'Molba za recenziju', opis: 'Poslije posla kupac dobije link i ostavi ocjenu na Googleu.', cijena: `od ${AUTOMATIZACIJA} KM`, radi: false },
  ],
  drugo: 'Imate posao koji ponavljate svaki dan, a nije na spisku? Opišite ga, pa kažemo da li se može i koliko košta.',
}

export const garancije = {
  naslov: 'Šta Vam garantujemo.',
  lista: [
    { naslov: 'Isprobate ga prije plaćanja', opis: `Asistenta vidite sa svojim artiklima na probnom linku. Prvih ${PRVA}% plaćate tek onda.` },
    { naslov: 'Mjesečni trošak znate unaprijed', opis: `${ASISTENT_MJESECNO} KM mjesečno za do ${pitanjaMjesecno} pitanja. Za više se prvo dogovorimo, bez računa iznenađenja.` },
    { naslov: 'Bez vezivanja', opis: 'Asistenta ugasite kad želite. Stranica nastavlja raditi kao i prije.' },
  ],
}

export const cijene = {
  naslov: 'Koliko košta.',
  lista: [
    { ime: 'AI asistent', cijena: `od ${ASISTENT} KM`, uz: `+ ${ASISTENT_MJESECNO} KM mjesečno`, opis: 'Postavljanje na Vaš web shop, učenje Vaših pravila i odgovora, do ' + pitanjaMjesecno + ' pitanja mjesečno.' },
    { ime: 'Automatizacija', cijena: `od ${AUTOMATIZACIJA} KM`, uz: 'po zadatku', opis: 'Jedan posao koji se od sada radi sam. Tačan iznos i mjesečni trošak, ako ga ima, stoje u ponudi.' },
  ],
}

export const pitanja = {
  naslov: 'Česta pitanja.',
  lista: [
    { p: 'Radi li asistent na mojoj stranici?', o: 'Na web shopu na WooCommerceu imamo gotovo rješenje, isto kao na mrt.ba. Za drugu stranicu ga pravimo po dogovoru, a prvo ga vidite na probnom linku.' },
    { p: 'Može li pogriješiti?', o: 'Može, kao i svaki AI. Zato odgovara iz Vašeg kataloga i pravila, kupca uputi na Vas kad nije siguran, a pitanja vidite i odgovore ispravljate.' },
    { p: 'Šta se dešava sa pitanjima kupaca?', o: 'Obrađuju se preko Google Gemini servisa, bez imena i IP adrese, a e-mail i telefon se uklanjaju prije slanja. To upišemo i u Vašu politiku privatnosti.' },
    { p: 'Hoće li mi ovo donijeti više kupaca?', o: 'Broj kupaca ne garantujemo, jer zavisi od posla i cijena. Asistent odgovara odmah, i noću, pa kupac ne čeka Vaš odgovor da bi nastavio. Koliko ga pitaju, vidite u pregledu pitanja.' },
    { p: 'Trebam li programera za izmjene?', o: 'Ne. Odgovore i pravila mijenjate iz administracije, a za veće izmjene javite nama.' },
  ],
}

export const vise = {
  nad: 'Vidite i',
  linkovi: [
    { tekst: 'Web shop sa OLX vezom', put: '/olx' },
    { tekst: 'Cijene web stranica i web shopova', put: '/cijene' },
    { tekst: 'Studija mrt.ba', put: '/radovi/mrt' },
  ],
}

export const poziv = {
  nad: 'Pišite nam',
  naslov: 'Koji posao biste prvo skinuli sa sebe?',
  opis: 'Opišite ga u dvije rečenice. Kažemo da li se može, koliko košta i kako izgleda proba.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
  poruka: 'Zdravo, zanima me AI asistent ili automatizacija (hunar.ba/ai-asistent). Bavim se: ',
}
