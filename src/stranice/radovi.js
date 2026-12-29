// Tekst stranice Radovi (/radovi) i studija slučaja (/radovi/<slug>). Engleska verzija je
// radovi.en.js, istog oblika. Izvor je platno "Tekst sajta" (T-radovi, T-mrt, T-smarttime),
// prebačeno u "mi". Brojke su iz studija (src/content/radovi), svaka sa datumom.
// Duga priča studije je u src/content/radovi/<slug>.md.

import { katalogMrt, oglasiMrt, satoviSmarttime } from '../brojke.js'
import { recenzije } from '../recenzije.js'

export const jezik = 'bs'

// Brojke sa trgovina (P1): osvježe se pri gradnji, svaka sa datumom provjere.
const kat = katalogMrt('bs')
const olx = oglasiMrt('bs')
const st = satoviSmarttime('bs')
export const put = '/radovi'

export const seo = {
  naslov: 'Radovi · mrt.ba, SmartTime i caneras.ba · Hunar',
  opis: 'Radovi koje možete provjeriti: mrt.ba sa OLX vezom, SmartTime sa zakazivanjem, caneras.ba i Pizzeria Toto u Beču, sa jelovnikom na telefonu.',
}

export const vrh = {
  nad: 'Radovi',
  naslov: 'Radovi koje možete otvoriti i provjeriti.',
  uvod: 'Otvorite ih na telefonu, prošetajte kroz katalog, pogledajte korpu. Radili smo i na još dosta projekata, pa nas pitajte za primjer iz Vaše branše.',
}

export const kartica = {
  kursor: 'Pogledajte rad',
  kako: 'Kako je napravljeno',
  vise: 'Više o projektu',
  otvori: 'Otvorite {ime}',
  listajte: 'Listajte',
}

export const radovi = [
  {
    slug: 'mrt',
    ime: 'mrt.ba',
    oznaka: 'Alati, mašine i oprema',
    opis: 'Katalog od više dobavljača, OLX koji se sam ažurira, artikli za Ananas, portal za veleprodaju i asistent Kobi.',
    // Riješen problem u jednoj rečenici (kartica na Radovima i O Hunaru), iz riječi klijenta i priče rada.
    rijeseno: 'Artikal unesu jednom, pa cijene i stanje više ne prepisuju ručno na OLX.',
    url: 'https://mrt.ba',
    seo: {
      naslov: 'mrt.ba: web trgovina alata povezana sa OLX-om · Hunar',
      opis: 'Kako smo napravili mrt.ba: trgovina alata sa hiljadama artikala, OLX oglasima koji se sami ažuriraju, uvozom od dobavljača, Ananas feedom i B2B portalom.',
    },
    naslov: 'mrt.ba: hiljade artikala, a OLX se drži ažurnim sam.',
    uvod: `Motor Remont Trade prodaje alate, mašine, vrtnu i poljoprivrednu opremu. Gotovo cijeli katalog povezali smo sa OLX-om. Na dan ${olx.o.datum} imali su ${olx.o.broj} ${olx.aktivni}, a cijene, zalihe i opise uređuju iz web shopa.`,
    napravili: [
      'WooCommerce trgovinu sa temom pisanom samo za mrt.ba',
      'Uvoz kataloga, cijena i zaliha od više dobavljača',
      'OLX vezu: artikli se sami objavljuju i ažuriraju',
      'Feed za Ananas',
      'B2B portal za veleprodaju, b2b.mrt.ba',
      'AI urednika u administraciji i asistenta Kobi na stranici',
      'Hosting, keš i održavanje',
    ],
    brojke: [
      { do: kat.a.vrijednost, opis: kat.imenica, datum: `provjereno ${kat.a.datum}` },
      { do: olx.o.vrijednost, opis: `${olx.imenica} koji se sami ažuriraju`, datum: `provjereno ${olx.o.datum}` },
      { do: 14, poslije: ' s', opis: 'od nove cijene u shopu do OLX oglasa', datum: 'test 6. 10. 2026' },
    ],
    citat: {
      tekst: recenzije.mrt.bs,
      ko: 'mrt.ba',
    },
    slika: { src: '/project-mrt.webp', width: 1200, height: 769, alt: 'Početna stranica mrt.ba na računaru: katalog alata, mašina i opreme' },
    snimci: [
      { src: '/radovi/mrt-artikal.webp', width: 780, height: 1688, alt: 'Kosilica Stiga Combi 53 SQ na mrt.ba po cijeni od 799 KM, snimak ekrana telefona', opis: 'Artikal na mrt.ba' },
      { src: '/radovi/mrt-olx.webp', width: 780, height: 1688, alt: 'Ista kosilica Stiga Combi 53 SQ kao OLX oglas iz Brčkog, 799 KM, snimak ekrana telefona', opis: 'Isti artikal kao OLX oglas' },
    ],
    snimciNaslov: 'Isti artikal, ista cijena, na mrt.ba i na OLX-u.',
    snimciOpis: 'Isti artikal, ista cijena: kosilica Stiga Combi 53 SQ na mrt.ba i kao OLX oglas. Snimljeno na telefonu 29. 9. 2026.',
    igra: 'olx',
    poziv: { naslov: 'Prodajete i na OLX-u?', opis: 'Možemo i Vašu trgovinu povezati tako da oglasi rade sami.' },
  },
  {
    slug: 'smarttime',
    ime: 'SmartTime',
    oznaka: 'Satovi, graviranje i servis',
    opis: 'Kupci biraju sat na telefonu i sami zakazuju termin za graviranje ili popravku.',
    rijeseno: 'Kupac sa telefona naruči sat, a servis ili graviranje zakaže bez poziva.',
    url: 'https://smarttime.ba',
    seo: {
      naslov: 'SmartTime: trgovina satova sa zakazivanjem termina · Hunar',
      opis: 'Kako smo napravili SmartTime: trgovina sa preko 500 satova, stranice za graviranje i servis i zakazivanje termina direktno na stranici, bez telefoniranja.',
    },
    naslov: 'SmartTime: sat na telefonu, termin bez telefoniranja.',
    uvod: 'SmartTime prodaje ručne satove i radi graviranje i servis. Trebala im je trgovina u kojoj kupac lako nađe sat na telefonu i sam zakaže termin.',
    napravili: [
      'WooCommerce trgovinu sa katalogom i filterima',
      'Zakazivanje termina za graviranje i popravku sata',
      'Posebne stranice za graviranje i servis',
      'Recenzije sa Googlea na početnoj',
      'Sigurnu naplatu i održavanje',
    ],
    brojke: [
      { do: st.a.vrijednost, opis: `${st.artikli}, od toga ${st.s.broj} ${st.satovi}`, datum: `provjereno ${st.a.datum}` },
      { do: 17, opis: 'brendova satova', datum: 'provjereno 1. 10. 2026' },
      { do: 35, opis: 'recenzija sa Googlea na početnoj', datum: 'provjereno 1. 10. 2026' },
    ],
    mjerac: { vrijednost: 89, poslije: '', udio: 0.89, opis: 'PageSpeed, računar, smarttime.ba', datum: 'Lighthouse, srednje od tri mjerenja, 27. 9. 2026', izmjeri: 'https://smarttime.ba/' },
    citat: {
      tekst: recenzije.smarttime.bs,
      ko: 'SmartTime',
    },
    slika: { src: '/project-smarttime.webp', width: 1200, height: 769, alt: 'Početna stranica smarttime.ba na računaru: katalog ručnih satova' },
    snimci: [
      { src: '/radovi/smarttime-sat.webp', width: 780, height: 1688, alt: 'Sat Casio F-91W na smarttime.ba, stranica artikla na telefonu', opis: 'Stranica artikla' },
      { src: '/radovi/smarttime-termin.webp', width: 780, height: 1688, alt: 'Zakazivanje termina na smarttime.ba: izbor usluge, npr. zamjena baterije na satu', opis: 'Zakazivanje termina' },
    ],
    snimciNaslov: 'Sat i termin, oboje na telefonu.',
    snimciOpis: 'Stranica artikla i zakazivanje termina na smarttime.ba. Snimljeno na telefonu 29. 9. 2026.',
    igra: 'termin',
    poziv: { naslov: 'Radite i usluge, ne samo prodaju?', opis: 'Zakazivanje termina može raditi i kod Vas.' },
  },
  {
    slug: 'caneras',
    ime: 'caneras.ba',
    oznaka: 'Električni bicikli i skuteri',
    opis: 'Stranica brenda sa filterima modela, prikazom svakog modela i tabelom poređenja. Kupovina ide preko mrt.ba.',
    rijeseno: 'Kupac uporedi modele u tabeli i odmah vidi koji mu odgovara. Brend zastupa Motor Remont Trade, isti klijent kao za mrt.ba.',
    url: 'https://caneras.ba',
    seo: {
      naslov: 'caneras.ba: stranica brenda električnih bicikala · Hunar',
      opis: 'Kako smo napravili caneras.ba: stranica brenda Caneras sa filterima i tabelom poređenja modela, pisana po mjeri, bez baze podataka.',
    },
    naslov: 'caneras.ba: četiri modela, jedna tabela poređenja.',
    uvod: 'Caneras su električni bicikli, skuteri i tricikli koje u BiH zastupa Motor Remont Trade. Trebala im je stranica brenda na kojoj kupac uporedi modele i nađe podršku, a kupuje na mrt.ba.',
    napravili: [
      'Stranicu brenda pisanu po mjeri, bez baze podataka',
      'Filtere modela: bicikli, skuteri i tricikli',
      'Prikaz svakog modela sa podacima',
      'Tabelu poređenja modela',
      'Pitanja o podršci i servisu',
      'Vezu na kupovinu preko mrt.ba',
    ],
    brojke: [
      { do: 4, opis: 'modela u katalogu', datum: 'provjereno 20. 11. 2026' },
      { do: 3, opis: 'vrste vozila u filterima', datum: 'provjereno 20. 11. 2026' },
    ],
    citat: {
      tekst: recenzije.caneras.bs,
      ko: 'caneras.ba',
    },
    slika: { src: '/project-caneras.webp', width: 1200, height: 769, alt: 'Početna stranica caneras.ba na računaru: električni bicikli i skuteri Caneras' },
    snimci: [
      { src: '/radovi/caneras-modeli.webp', width: 780, height: 1688, alt: 'Modeli Caneras sa filterima na caneras.ba, snimak ekrana telefona', opis: 'Modeli sa filterima' },
      { src: '/radovi/caneras-poredjenje.webp', width: 780, height: 1688, alt: 'Tabela poređenja modela na caneras.ba, snimak ekrana telefona', opis: 'Poređenje modela' },
    ],
    snimciNaslov: 'Modeli i poređenje, oboje na telefonu.',
    snimciOpis: 'Modeli sa filterima i tabela poređenja na caneras.ba. Snimljeno na telefonu 20. 11. 2026.',
    poziv: { naslov: 'Zastupate brend?', opis: 'Napravimo stranicu na kojoj kupac uporedi modele i zna gdje da kupi.' },
  },
  {
    slug: 'pizzeria-toto',
    ime: 'Pizzeria Toto',
    koga: 'Pizzeriju Toto', // za dugme "Otvorite ..."
    oznaka: 'Restoran u Beču',
    opis: 'Postojeću stranicu restorana smo preuredili: jelovnik koji se čita na telefonu, dostava preko tri servisa i rezervacija jednim pozivom.',
    rijeseno: 'Jelovnik sa papira se sada čita na telefonu, sa cijenama i alergenima.',
    url: 'https://pizzeria-toto-wien.com',
    seo: {
      naslov: 'Pizzeria Toto: stranica restorana sa jelovnikom · Hunar',
      opis: 'Kako smo preuredili stranicu restorana Pizzeria Toto u Beču: jelovnik od 90 stavki sa cijenama i alergenima, dostava i rezervacija telefonom.',
    },
    naslov: 'Pizzeria Toto: jelovnik sa papira, sada na telefonu.',
    uvod: 'Pizzeria Toto je restoran u Beču. Stranicu su već imali, a mi smo je u decembru 2026. preuredili oko onoga što gost traži: jelovnika, radnog vremena i broja telefona.',
    napravili: [
      'Jelovnik prepisan sa štampanog, sa cijenama, opisom i alergenima',
      'Novu početnu sa fotografijama njihovih pizza',
      'Naručivanje objašnjeno u tri koraka, sa linkovima na Wolt, foodora i Lieferando',
      'Rezervaciju jednim dodirom: dugme odmah zove restoran',
      'Isti sadržaj na njemačkom i engleskom',
      'Naslove, opise i podatke o restoranu za Google',
    ],
    brojke: [
      { do: 90, opis: 'stavki u jelovniku', datum: 'provjereno 27. 12. 2026' },
      { do: 3, opis: 'servisa za dostavu', datum: 'provjereno 27. 12. 2026' },
    ],
    slika: { src: '/project-pizzeria-toto.webp', width: 1200, height: 769, alt: 'Početna stranica restorana Pizzeria Toto na računaru: dugmad za rezervaciju i jelovnik, radno vrijeme i adresa' },
    snimci: [
      { src: '/radovi/pizzeria-toto-jelovnik.webp', width: 780, height: 1688, alt: 'Jelovnik Pizzerije Toto na telefonu: pizze sa slikom, cijenom, sastojcima i alergenima', opis: 'Jelovnik' },
      { src: '/radovi/pizzeria-toto-pizze.webp', width: 780, height: 1688, alt: 'Početna Pizzerije Toto na telefonu: pizza Margherita sa slikom i cijenom, ispod dugme za poziv', opis: 'Pizze na početnoj' },
    ],
    snimciNaslov: 'Jelovnik i pizze, oboje na telefonu.',
    snimciOpis: 'Jelovnik i početna na pizzeria-toto-wien.com. Snimljeno u veličini telefona 27. 12. 2026.',
    poziv: { naslov: 'Imate restoran ili kafić?', opis: 'Pošaljite sliku menija, a mi pokažemo kako bi izgledao na telefonu.' },
  },
  {
    slug: 'urez',
    ime: 'urez.ba',
    oznaka: 'Gravure po mjeri',
    opis: 'Naša trgovina personalizovanih gravura. U izradi, uskoro online.',
    uIzradi: 'U izradi',
    seo: {
      naslov: 'urez.ba: trgovina graviranih proizvoda, u izradi · Hunar',
      opis: 'urez.ba je vlastita trgovina studija Hunar za personalizovane gravirane proizvode, trenutno u izradi.',
    },
    naslov: 'urez.ba: naša trgovina gravura, u izradi.',
    uvod: 'urez.ba je naša vlastita trgovina personalizovanih graviranih proizvoda. Radimo je sada, a kad bude online, ovdje će stajati priča i brojke, kao kod ostalih radova.',
    napravili: ['Personalizovani gravirani proizvodi', 'Vlastita trgovina studija Hunar', 'Uskoro online'],
    poziv: { naslov: 'Sljedeća kartica može biti Vaša firma.', opis: 'Napišite šta prodajete i šta Vam treba. Odgovaramo lično.' },
  },
]

// Natpisi na stranici studije.
export const studija = {
  kako: 'Kako smo to uradili',
  mrvice: { pocetna: 'Početna', radovi: 'Radovi' },
  napravili: 'Šta smo napravili',
  brojke: 'Brojke',
  klijent: 'Riječima klijenta',
  snimci: 'Snimci sa telefona',
  povucite: 'Povucite',
  lupa: 'Pređite mišem preko snimka',
  uvecaj: 'Uvećajte snimak',
  zatvori: 'Zatvori',
  probajte: 'Probajte sami',
  svi: 'Svi radovi',
  otvori: 'Otvorite {ime}',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
  nad: 'Vaš posao',
}

// Sistemi koje smo napravili kao probne: rade, a firma i podaci u njima su izmišljeni.
// Snimke pravi scripts/snimci-djelatnosti.py.
export const probe = {
  naslov: 'Isprobajte i ove sisteme.',
  uvod: 'Napravili smo ih da vidite kako rade prije nego što išta naručite. Firme, mušterije i red vožnje su izmišljeni, a sve možete kliknuti.',
  lista: [
    { slika: '/radovi/proba-raspored.webp', alt: 'Raspored berbera na telefonu: termini po satima, slobodna mjesta i promet dana, izmišljeni podaci', naslov: 'Raspored za salon', tekst: 'Mušterija zakaže sama, a berber na telefonu vidi dan, slobodne termine i promet.', link: { put: '/demo-termini.html#raspored', ime: 'Otvorite raspored' } },
    { slika: '/radovi/proba-karte.webp', alt: 'Autobuske karte na telefonu: polasci iz Brčkog, izbor dana i cijena karte, izmišljen prevoznik', naslov: 'Karte za prevoznika', tekst: 'Putnik izabere polazak i sjedište, a prevoznik vidi spisak putnika.', link: { put: '/demo-prevoz.html', ime: 'Kupite probnu kartu' } },
    { slika: '/radovi/proba-kalkulator.webp', alt: 'Kalkulator registracije vozila na telefonu: izbor entiteta, kantona i podataka o vozilu', naslov: 'Kalkulator registracije', tekst: 'Vozač upiše podatke iz potvrde i vidi šta plaća, stavku po stavku, za cijelu BiH.', link: { put: '/kalkulator-registracije.html', ime: 'Izračunajte' } },
  ],
}

export const poziv = {
  nad: 'Vaš rad',
  naslov: 'Sljedeća kartica može biti Vaša firma.',
  opis: 'Napišite šta prodajete i šta Vam treba. Odgovaramo lično.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
}
