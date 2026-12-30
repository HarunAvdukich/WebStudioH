// Tekst stranice Usluge (/usluge). Engleska verzija je usluge.en.js, istog oblika.
// Izvor je platno "Tekst sajta" (T-usluge), prebačeno u "mi". Osam usluga je odluka vlasnika
// od 2. 10. 2026: usluge bez urađenog primjera (mobilne aplikacije) se nude, ali
// se ne predstavljaju kao urađen posao. Svaka brojka ima datum.

import { odrzavanjeCijena } from '../odrzavanje.js'
import { olxVeza, ASISTENT, AUTOMATIZACIJA } from '../dodaci.js'
import { oglasiMrt } from '../brojke.js'

export const jezik = 'bs'

const olx = oglasiMrt('bs')
export const put = '/usluge'

export const seo = {
  naslov: 'Usluge · Web stranice, trgovine, OLX veze i sistemi · Hunar',
  opis: 'Web stranice, web shopovi sa OLX vezom, SEO, online rezervacije, AI chatbotovi, mobilne aplikacije i održavanje. Sve iz jedne ruke.',
}

export const vrh = {
  nad: 'Usluge',
  naslov: 'Web stranice, web shopovi i sistemi za firme.',
  uvod: 'Počnite od onoga što Vam treba danas, a sljedeće dodajte kad posao poraste. Uz svaku uslugu piše od koliko kreće.',
}

// Svaka cjelina ima jedan sljedeći korak (`korak`): dugme sa svojom porukom i stranicu na kojoj
// piše više. `od` je cijena za popis na vrhu.
export const stepenice = [
  {
    id: 'stranica',
    oznaka: 'Web stranica',
    ime: 'Web stranica i redizajn',
    cijena: 'jednostrana (one page) od 399 KM, više stranica od 799 KM',
    naslov: 'Stranica na kojoj kupac za pola minute shvati šta radite.',
    stavke: [
      'Dizajn po mjeri Vaše firme, ne iz šablona',
      'Brza na telefonu, sa mapom i dugmetom za poziv i WhatsApp',
      'Tekst i slike mijenjate sami',
      'Redizajn: pošaljite link stare stranice, a mi kažemo šta bismo promijenili i zašto',
    ],
    od: 'od 399 KM',
    korak: { dugme: 'Tražim web stranicu', poruka: 'Zdravo, zanima me web stranica. Bavim se: ', put: '/izrada-web-stranica', vise: 'Šta dobijate' },
    slike: {
      vrsta: 'racunar',
      opis: 'caneras.ba, stranica brenda električnih bicikala',
      lista: [{ src: '/project-caneras.webp', w: 1200, h: 769, alt: 'Početna stranica caneras.ba na računaru: električni bicikli i skuteri' }],
    },
  },
  {
    id: 'shop',
    oznaka: 'Web shop',
    ime: 'Web shop',
    cijena: 'od 899 KM',
    naslov: 'Prodajete i kad je radnja zatvorena.',
    stavke: [
      'Katalog sa filterima i pretragom, i korpa koja radi na telefonu',
      'Pouzeće i uplata na račun, kartice uz ugovor sa procesorom plaćanja',
      'Stranice za dostavu, povrat i reklamacije',
    ],
    uzivo: { tekst: 'Kako to izgleda uživo:', linkovi: [{ ime: 'mrt.ba', url: 'https://mrt.ba' }, { ime: 'smarttime.ba', url: 'https://smarttime.ba' }] },
    od: 'od 899 KM',
    korak: { dugme: 'Pitajte za shop', poruka: 'Zdravo, zanima me web shop. Prodajem: ', put: '/izrada-web-shopa', vise: 'Paketi i primjeri' },
    slike: {
      vrsta: 'telefon',
      opis: 'Artikal na mrt.ba i na smarttime.ba, snimljeno na telefonu',
      lista: [
        { src: '/radovi/mrt-artikal.webp', w: 780, h: 1688, alt: 'Kosilica Stiga na mrt.ba sa cijenom, stanjem i dugmetom za korpu' },
        { src: '/radovi/smarttime-sat.webp', w: 780, h: 1688, alt: 'Casio sat na smarttime.ba sa galerijom slika' },
      ],
    },
  },
  {
    id: 'seo',
    oznaka: 'SEO i veze',
    ime: 'SEO i veze sa bh. tržištem',
    cijena: `u paketu Web shop Plus od 1.799 KM, a za postojeći shop OLX veza ${olxVeza.bs}`,
    naslov: 'Artikal unesete jednom, a pojavi se svugdje.',
    stavke: [
      'Oglasi na OLX-u se sami objave i prate cijenu i zalihu iz shopa',
      'Artikli idu i na Ananas, a cijene i zalihe stižu od dobavljača',
      'SEO optimizacija: stranica je brza i sređena tako da Google razumije šta nudite',
    ],
    od: 'uz Web shop Plus',
    korak: { dugme: 'Povežite svoj shop', poruka: 'Zdravo, zanima me OLX veza i SEO. Moja stranica ili OLX profil: ', put: '/olx', vise: 'Snimak veze' },
    igra: 'olx',
  },
  {
    id: 'sistemi',
    oznaka: 'Sistemi',
    ime: 'Sistemi i aplikacije',
    cijena: `zakazivanje od 499 KM, AI asistent od ${ASISTENT} KM, automatizacije od ${AUTOMATIZACIJA} KM`,
    naslov: 'Kad Vam treba više od web shopa.',
    stavke: [
      'Online rezervacije: kupac sam bira uslugu i vrijeme (primjer: smarttime.ba)',
      `AI chatbot na stranici od ${ASISTENT} KM (za web shop, kao Kobi na mrt.ba, postoji poseban paket)`,
      `Automatizacije od ${AUTOMATIZACIJA} KM: odgovori na poruke, ponude, opisi i uvoz od dobavljača`,
      'Mobilna aplikacija za Android i iPhone, za Vaše kupce ili za Vaš tim',
      'Portal za veleprodajne kupce (primjer: b2b.mrt.ba)',
    ],
    od: `od ${AUTOMATIZACIJA} KM`,
    korak: { dugme: 'Opišite svoj posao', poruka: 'Zdravo, zanima me sistem za firmu. Treba nam: ', put: '/zakazivanje', vise: 'Probni termin' },
    igra: 'termin',
  },
]

export const odrzavanje = {
  id: 'odrzavanje',
  oznaka: 'Održavanje',
  ime: 'Održavanje i hosting',
  cijena: `${odrzavanjeCijena.bs.mjesecno}, samo ako želite`,
  naslov: 'Stranica mora raditi i za godinu dana.',
  stavke: [
    'Hosting, domena i poslovni mail',
    'Ažuriranja i redovne sigurnosne kopije',
    'Nadzor maila i narudžbi, i manje izmjene sadržaja',
    'Pomoć kad nešto zapne, od studija koji je stranicu i pravio',
  ],
  od: odrzavanjeCijena.bs.mjesecno,
  korak: { dugme: 'Želim održavanje', poruka: 'Zdravo, zanima me održavanje i hosting. Moja stranica: ', put: '/savjeti/domena-i-hosting-sta-kupiti', vise: 'Domena i hosting' },
}

export const igre = {
  olx: {
    nad: 'Probajte sami',
    naslov: 'Promijenite cijenu, a OLX oglas se ažurira sam.',
    trgovina: 'Vaša trgovina',
    oglas: 'Oglas na OLX-u',
    artikal: 'Kosilica, 53 cm',
    alt: 'Motorna kosilica Stiga iz trgovine mrt.ba',
    cijena: 'Cijena',
    zaliha: 'Zaliha',
    valuta: 'KM',
    naStanju: 'Na stanju: {n}',
    nema: 'Nema na stanju',
    azurirano: 'ažurirano upravo',
    manje: 'Smanji',
    vise: 'Povećaj',
    napomena: `Ilustracija. Na mrt.ba ovako radi ${olx.o.broj} ${olx.imenica} (provjereno ${olx.o.datum}).`,
  },
  termin: {
    nad: 'Probajte sami',
    naslov: 'Kliknite slobodan termin.',
    usluga: 'Graviranje',
    dani: ['Pon', 'Uto', 'Sri', 'Čet', 'Pet'],
    daniPuni: ['ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak'],
    sati: ['09:00', '10:00', '11:00', '13:00'],
    zakazano: 'Termin zakazan ✓',
    zauzeto: 'zauzeto',
    napomena: 'Ilustracija. Ovako kupci zakazuju graviranje na smarttime.ba.',
  },
}

export const vodic = {
  nad: 'Vodič',
  naslov: 'Ne znate odakle da krenete?',
  uvod: 'Dva pitanja, pa Vam kažemo odakle da krenete.',
  prvo: {
    pitanje: 'Šta prodajete?',
    odgovori: [
      { id: 'usluge', tekst: 'Usluge (servis, saloni, majstori)', uPoruci: 'prodajem usluge' },
      { id: 'proizvode', tekst: 'Proizvode', uPoruci: 'prodajem proizvode' },
    ],
  },
  usluge: {
    pitanje: 'Zakazujete li termine sa kupcima?',
    odgovori: [
      { id: 'da', tekst: 'Da, svaki dan', uPoruci: 'zakazujem termine sa kupcima' },
      { id: 'ne', tekst: 'Ne', uPoruci: 'ne zakazujem termine' },
    ],
  },
  proizvode: {
    pitanje: 'Prodajete li i na OLX-u ili uzimate robu od dobavljača?',
    odgovori: [
      { id: 'da', tekst: 'Da', uPoruci: 'prodajem i na OLX-u ili uzimam robu od dobavljača' },
      { id: 'ne', tekst: 'Ne, samo u radnji', uPoruci: 'prodajem samo u radnji' },
    ],
  },
  preporuke: {
    termini: { stepenica: 4, ime: 'online rezervacije', opis: 'Kupac sam bira uslugu i vrijeme, i kad je radnja zatvorena. Kao na smarttime.ba.' },
    stranica: { stepenica: 1, ime: 'web stranica', opis: 'Da Vas kupci nađu i shvate za pola minute. Rezervacije se dodaju kad zatreba.' },
    olx: { stepenica: 3, ime: 'web shop sa OLX vezom', opis: 'Trgovina koja sama drži OLX i zalihe ažurnim. Kao na mrt.ba.' },
    shop: { stepenica: 2, ime: 'web shop', opis: 'Krenite od trgovine, a veze dodajte kad posao poraste.' },
  },
  vama: 'Vama treba:',
  posalji: 'Pošaljite odgovore na WhatsApp',
  ponovo: 'Ispočetka',
  korak: 'Pitanje {n} od 2',
  poruka: 'Zdravo! {odgovori}. Vodič na hunar.ba mi je predložio: {preporuka}. Možemo li se čuti?',
}

export const poziv = {
  nad: 'Pišite nam',
  naslov: 'Opišite čime se bavite u dvije rečenice.',
  opis: 'Mi predložimo odakle da krenete. Odgovaramo lično.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
}
