// Tekst stranice /provjera: besplatna provjera sajta. Posjetilac upiše adresu, a funkcija
// /api/provjera pregleda stranicu (naslov, opis, telefon, kontakt, brzina odgovora i drugo) i
// odmah vrati izvještaj. Na kraju je poziv na besplatnu skicu. Samo na bosanskom, kao /skica.

import { analiziraj } from '../lib/provjera.js'

export const jezik = 'bs'
export const put = '/provjera'

export const seo = {
  naslov: 'Besplatna provjera web stranice za nekoliko sekundi · Hunar',
  opis: 'Besplatna provjera web stranice: upišite adresu i odmah vidite šta je u redu, a šta treba popraviti. Naslov, opis, telefon, kontakt i brzina odgovora.',
}

export const vrh = {
  nad: 'Besplatna provjera web stranice',
  naslov: 'Šta Vašoj stranici odnosi upite?',
  uvod: 'Upišite adresu stranice. Za nekoliko sekundi vidite šta je u redu, a šta treba popraviti da Vas kupci nađu i pozovu. Bez prijave i bez obaveze.',
}

export const alat = {
  oznaka: 'Adresa Vaše stranice',
  prazno: 'vasafirma.ba',
  dugme: 'Provjerite stranicu',
  radim: 'Pregledamo stranicu…',
  nepravilna: 'Upišite adresu stranice, na primjer vasafirma.ba.',
  nedostupno: 'Ne možemo otvoriti tu stranicu. Provjerite adresu, pa pokušajte ponovo. Ako se stranica otvara kod Vas, pošaljite nam adresu pa je pregledamo mi.',
  nijeStranica: 'Na toj adresi nije obična web stranica, pa je ne možemo pregledati.',
  greska: 'Provjera trenutno ne radi. Pokušajte za koji minut ili nam pošaljite adresu.',
  napomena: 'Pregledamo samo početnu stranicu, bez prijave. Ništa ne čuvamo.',
  rezultat: {
    nad: 'Izvještaj za',
    primjer: 'Primjer izvještaja, stranica je izmišljena',
    cijeli: 'Cijeli izvještaj',
    ocjena: 'Osnova',
    od: 'od 100',
    sazetak: '{u} od {n} stvari je u redu, {p} treba popraviti.',
    popraviti: 'Popravite prvo',
    uredu: 'U redu je',
    mjerenje: 'Provjera gleda sadržaj i postavke stranice. Stvarnu brzinu na telefonu najbolje pokazuje Google.',
    brzina: 'Izmjerite brzinu na Googleu',
    skica: 'Pogledajte besplatnu skicu nove stranice',
    posalji: 'Pošaljite nam izvještaj, pomažemo besplatno',
  },
}

// Primjer izvještaja na prvom ekranu: isti račun kao za pravu stranicu, nad izmišljenom stranicom
// kakvih ima mnogo (naslov „Početna“, bez opisa i bez dugmeta za poziv).
const primjerStranice = `<!doctype html><html><head><title>Početna</title><meta name="viewport" content="width=device-width"></head>
<body><h1>Dobro došli</h1><img src="1.jpg"><img src="2.jpg"><p>${'Bavimo se servisom i prodajom. '.repeat(40)}</p><form></form></body></html>`
export const primjer = {
  adresa: 'servis-primjer.ba',
  ...analiziraj(primjerStranice, { url: 'https://servis-primjer.ba/', ms: 900, bajtova: 90 * 1024, kompresija: true, sitemap: false }),
}

export const kako = {
  nad: 'Šta provjeravamo',
  naslov: 'Petnaestak stvari koje kupac i Google vide prvo.',
  stavke: [
    { naslov: 'Da li Vas kupac nađe', opis: 'Naslov i opis koji se pokažu u pretrazi, glavni naslov, dovoljno teksta i mapa sajta.' },
    { naslov: 'Da li Vas pozove', opis: 'Poziv, mail ili poruka jednim dodirom, forma za upit i stranica podešena za telefon.' },
    { naslov: 'Da li je stranica brza i sigurna', opis: 'Sigurna veza, brzina odgovora servera, stisnut prenos i broj skripti.' },
    { naslov: 'Kako izgleda kad je neko pošalje', opis: 'Naslov i slika kad se link pošalje na Viber ili Facebook.' },
  ],
}

export const poslije = {
  nad: 'Poslije provjere',
  naslov: 'Ako ima šta popraviti, pokažemo Vam kako bi izgledala nova.',
  opis: 'Stranica može imati dobru ocjenu, a da kupac ipak ne nađe broj telefona. Skicu nove stranice napravimo besplatno, prije nego išta platite, pa sami odlučite.',
  skica: 'Tražite besplatnu skicu',
  cijene: 'Pogledajte cijene',
}

export const pitanja = {
  nad: 'Pitanja',
  naslov: 'Šta još možda pitate.',
  lista: [
    { p: 'Koliko traje provjera?', o: 'Nekoliko sekundi. Pregledamo početnu stranicu i mapu sajta, pa odmah pokažemo izvještaj.' },
    { p: 'Da li ostavljate trag na mojoj stranici?', o: 'Otvorimo je kao običan posjetilac, jednom, i ništa ne mijenjamo. Adresu i izvještaj ne čuvamo.' },
    { p: 'Zašto nema ocjene brzine na telefonu?', o: 'Googleovo mjerenje traje oko pola minute i radi se na njihovoj strani, pa dugme otvara mjerenje sa Vašom adresom. Naša provjera gleda brzinu odgovora servera i ono što je u Vašoj moći.' },
    { p: 'Kako provjeriti da li je tuđa stranica sigurna za kupovinu?', o: 'Naš alat to ne ocjenjuje, on gleda da li stranica dobro radi za kupca. Za sigurnost upišite adresu u Google Safe Browsing, provjerite naziv i telefon firme i pročitajte uslove povrata. Katanac znači samo da je veza šifrovana, ne i da je prodavac pouzdan.' },
    { p: 'Može li se provjeriti i web shop?', o: 'Može, ali pregledamo samo početnu stranicu. Za shop sa velikim katalogom pošaljite nam adresu pa pregledamo i kategorije i artikle.' },
    { p: 'Treba li mi nova stranica ako je ocjena niska?', o: 'Ne mora. Ponekad je dovoljno popraviti naslov, opis i dugme za poziv. Reći ćemo Vam iskreno, bez pritiska da naručite izradu.' },
  ],
}

export const poziv = {
  nad: 'Radije pišete?',
  naslov: 'Pošaljite nam adresu stranice.',
  opis: 'Pregledamo je ručno i odgovaramo lično, sa tri stvari koje bi najviše pomogle.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
  poruka: 'Zdravo, imam stranicu i želim besplatan pregled. Možete li je pogledati?',
}
