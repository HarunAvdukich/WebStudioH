// Tekst početne (/). Engleska verzija je naslovna.en.js, istog oblika; crta ih ista komponenta
// (src/components/naslovna/Naslovna.jsx). Skraćena 27. 12. 2026: svaka stvar se kaže jednom.
// Cijene, brojke, recenzije, mjerenja i pravilo plaćanja se čitaju iz svojih fajlova.
import { contact, vlasnik, dostupnost } from './data.js'
import { okvir } from './okvir.js'
import { gradovi as sviGradovi, putGrada, cijeneOd } from './stranice/gradovi.js'
import { oglasiMrt, satoviSmarttime, datum } from './brojke.js'
import { formatBroj } from './lib/pokreti/racun.js'
import { placanje, PRVA, OSTATAK } from './placanje.js'
import { radovi as sviRadovi } from './stranice/radovi.js'
import { odrzavanjeCijena } from './odrzavanje.js'
import { domena, olxVeza, ASISTENT, ASISTENT_MJESECNO, AUTOMATIZACIJA, TABLA } from './dodaci.js'

const olx = oglasiMrt()
const satovi = satoviSmarttime()
const toto = sviRadovi.find((r) => r.slug === 'pizzeria-toto')
const wa = (tekst) => `${contact.whatsapp}?text=${encodeURIComponent(tekst)}`

export const jezik = 'bs'
export const put = '/'
export const telefon = contact.phoneDisplay
export const WA = contact.whatsapp

export const ui = { skica: { ...okvir.skica, tekst: 'Besplatna skica' }, whatsapp: 'Pošaljite poruku' }

export const hero = {
  znacka: 'Web studio za firme iz cijele BiH',
  naslov: ['Pravimo web stranice, AI asistente i sisteme', 'koji rade', 'umjesto Vas'],
  ponuda: [
    { ime: 'Web stranica ili web shop', cijena: cijeneOd.stranica, link: '#ponuda-stranica', id: 'stranica' },
    { ime: 'AI asistent koji odgovara kupcima', cijena: `od ${ASISTENT} KM`, link: '#ponuda-asistent', id: 'asistent' },
    { ime: 'Posao koji se radi sam', cijena: `od ${AUTOMATIZACIJA} KM`, link: '#ponuda-automatizacije', id: 'automatizacije' },
  ],
  slika: {
    src: '/mrt-pocetna-danas.webp',
    mala: '/mrt-pocetna-danas-720.webp',
    adresa: 'mrt.ba',
    alt: 'Početna stranica web shopa mrt.ba na računaru, snimljena 30. 12. 2026.',
    izbor: 'Koji zahtjev da pratite',
    dalje: 'Sljedeći korak',
    zahtjevi: [
      { od: 'WhatsApp', tekst: 'Imate li kosilicu?', naStranici: 'Asistent: imamo, evo koje su na stanju.', ishod: 'Odgovor poslan' },
      { od: 'Google', tekst: 'alati blizu mene', naStranici: 'Kupac otvara Vašu stranicu i naručuje.', ishod: 'Narudžba stigla' },
      { od: 'Instagram', tekst: 'Naručujem, šaljite na adresu', naStranici: 'Podaci idu u narudžbu bez prekucavanja.', ishod: 'Adresnica spremna' },
    ],
  },
  rade: 'Već rade:',
  kuke: [
    { b: 'Gotovo za 2 dana', s: 'stranica, od kad pošaljete slike' },
    { b: 'Plaćate tek kad vidite', s: 'demo verziju svoje stranice' },
    { b: 'Dostupni 0 do 24', s: 'i vikendom i praznikom' },
  ],
}

export const skicaDio = {
  naslov: ['Vidite svoju stranicu', 'besplatno.'],
  opis: 'Upišite naziv firme i izaberite čime se bavite. Pravu skicu pošaljemo za 24 sata, bez obaveze.',
}

// Tri glavne ponude, jedna pored druge (samo na bosanskom). Detalji su na svojim stranicama.
export const ponude = {
  naslov: ['Šta tačno', 'dobijate.'],
  lista: [
    {
      id: 'stranica',
      ime: 'Stranica i web shop',
      opis: 'Da Vas kupci nađu, vide šta nudite i jave Vam se.',
      stavke: ['Dizajn po mjeri Vaše firme', 'Dugmad za poziv i WhatsApp', 'Tekst i slike mijenjate sami'],
      uz: `${cijeneOd.stranica.replace('od ', '')} je one page stranica. Web shop ${cijeneOd.shop}.`,
      dugme: 'Pogledajte pakete',
      link: '/cijene',
    },
    {
      id: 'asistent',
      ime: 'AI asistent',
      opis: 'Odgovara kupcima i kad Vi ne stignete, i noću.',
      stavke: ['Iz Vašeg kataloga i cjenovnika', 'Na stranici, a po želji i na WhatsAppu i mrežama', 'Kad nije siguran, preda razgovor Vama'],
      uz: `Uz cijenu ide ${ASISTENT_MJESECNO} KM mjesečno.`,
      dugme: 'Kako radi asistent',
      link: '/ai-asistent',
    },
    {
      id: 'automatizacije',
      ime: 'Automatizacije i kontrolna tabla',
      opis: 'Ručni posao ide sam, a sve vidite na jednom ekranu.',
      stavke: ['Odgovori, ponude i opomene', 'Adresnice za brzu poštu koja to podržava', 'OLX oglasi i uvoz od dobavljača'],
      uz: `Kontrolna tabla od ${formatBroj(TABLA, 'bs')} KM.`,
      dugme: 'Svi poslovi i cijene',
      link: '/ai-asistent#tabla',
    },
  ],
}

// Jedna narudžba kroz posao (TokNarudzbe.jsx). Narudžba je primjer.
export const tokNarudzbe = {
  naslov: ['Jedna narudžba,', 'sama do kraja.'],
  opis: 'Kliknite korak i pogledajte šta se tada desi.',
  koraci: [
    { ime: 'Narudžba stigne', opis: 'Sa stranice ili iz poruke.', ekran: { naslov: 'Nova narudžba', redovi: [['Artikal', 'Kosilica, 1 kom'], ['Kupac', 'Sarajevo'], ['Plaćanje', 'pouzećem']], stanje: 'Zaprimljeno u 23:14' } },
    { ime: 'Račun nastane', opis: 'Narudžba se prenese u program za račune.', ekran: { naslov: 'Račun', redovi: [['Kosilica', '399,00 KM'], ['Dostava', '0,00 KM'], ['Ukupno', '399,00 KM']], stanje: 'Prenesen bez prekucavanja' } },
    { ime: 'Adresnica je spremna', opis: 'Kod brze pošte koja to podržava.', ekran: { naslov: 'Adresnica', redovi: [['Prima', 'kupac iz Sarajeva'], ['Otkupnina', '399,00 KM']], kod: true, stanje: 'Preuzimanje prijavljeno' } },
    { ime: 'Kupac dobije poruku', opis: 'Zna da je paket krenuo.', ekran: { naslov: 'Poruka kupcu', redovi: [['Tekst', 'Vaš paket je poslan i stiže za 1 do 2 dana.']], stanje: 'Poslano' } },
    { ime: 'Vi vidite na tabli', opis: 'Šta ide, šta se vraća i šta nije plaćeno.', ekran: { naslov: 'Kontrolna tabla', redovi: [['Narudžbe danas', 'poslane'], ['Pošiljke', '1 se vraća'], ['Uplate', '3 računa kasne']], stanje: 'Na telefonu i računaru' } },
  ],
}

// Radovi: šta je urađeno, jedna brojka sa datumom i riječi klijenta (src/recenzije.js).
export const radovi = {
  naslov: ['Stranice koje', 'već rade.'],
  opis: 'Otvorite ih na svom telefonu i provjerite sami.',
  studija: 'Kako smo je napravili',
  otvori: 'Otvorite',
  lista: [
    {
      id: 'mrt', nad: 'Alati i oprema', ime: 'mrt.ba', put: '/radovi/mrt',
      opis: 'Web shop povezan sa OLX-om, sa posebnim ulazom za veleprodajne kupce i asistentom koji odgovara i noću.',
      broj: olx.o.broj, uz: `${olx.aktivni} na OLX-u`, datum: olx.o.datum,
      slika: { src: '/radovi/mrt-artikal.webp', w: 780, h: 1688, alt: 'Kosilica Stiga na mrt.ba sa cijenom i dugmetom za korpu, snimak telefona' },
    },
    {
      id: 'smarttime', nad: 'Satovi', ime: 'smarttime.ba', put: '/radovi/smarttime',
      opis: 'Web shop na kojem kupac naruči sat, a servis ili graviranje sam zakaže, bez poziva.',
      broj: satovi.s.broj, uz: `${satovi.satovi} u katalogu`, datum: satovi.s.datum,
      slika: { src: '/radovi/smarttime-sat.webp', w: 780, h: 1688, alt: 'Casio sat na smarttime.ba sa galerijom slika, snimak telefona' },
    },
    {
      id: 'caneras', nad: 'Električni bicikli i skuteri', ime: 'caneras.ba', put: '/radovi/caneras',
      opis: 'Stranica brenda koji zastupa firma iza mrt.ba. Kupac filtrira modele i uporedi ih u tabeli.',
      broj: '4', uz: 'modela u katalogu', datum: datum('2026-11-20'),
      slika: { src: '/radovi/caneras-pocetna.webp', w: 780, h: 1688, alt: 'Početna stranica caneras.ba sa električnim skuterom, snimak telefona' },
    },
    {
      // Bez riječi klijenta dok je Pizzeria Toto ne odobri. Tekst i brojke su sa stranice Radovi.
      id: toto.slug, nad: toto.oznaka, ime: toto.ime, koga: toto.koga, put: `/radovi/${toto.slug}`, url: toto.url,
      opis: toto.opis, brojke: toto.brojke.map((b) => ({ broj: b.do, uz: b.opis })), datum: datum('2026-12-27'),
      slika: { src: toto.snimci[0].src, w: 780, h: 1688, alt: toto.snimci[0].alt },
    },
  ],
  jos: ['I još dosta projekata.', 'Pitajte nas za primjer iz Vaše branše.'],
  svi: { tekst: 'Svi radovi', link: '/radovi' },
}

export const usluge = {
  naslov: ['Uz to radimo', 'i ovo.'],
  opis: 'Početne cijene su iste za svakoga. Tačan iznos napišemo u ponudi, prije nego što počnemo.',
  lista: [
    { ime: 'Online zakazivanje', opis: 'Klijent sam izabere uslugu i termin.', cijena: cijeneOd.zakazivanje, link: '/zakazivanje' },
    { ime: 'OLX veza za postojeći shop', opis: 'Cijenu promijenite u shopu, a oglas se ažurira sam. Uz nov shop je u paketu Plus.', cijena: olxVeza.bs, link: '/olx' },
    { ime: 'Aplikacija, veleprodaja, sistem po mjeri', opis: 'Kad Vam treba više od stranice.', cijena: 'cijena u ponudi', link: '/usluge' },
    { ime: 'Google profil, reklame i objave', opis: 'SEO, reklame na Facebooku i Instagramu, objave, logo, poslovni mail i obuka.', cijena: 'cijena u ponudi', link: wa('Zdravo, zanima me: Google profil, reklame ili objave. Bavim se: ') },
    { ime: 'Održavanje', opis: 'Samo ako želite, sa domenom i hostingom u cijeni.', cijena: odrzavanjeCijena.bs.mjesecno, link: '/cijene' },
  ],
  sve: { tekst: 'Svi paketi i cijene', link: '/cijene' },
}

// Tok posla i plaćanje u istom nizu, da se vidi kad šta plaćate.
export const koraci = {
  naslov: ['Plaćate tek', 'kad vidite.'],
  opis: placanje.bs.kratko,
  placate: 'Plaćate',
  lista: [
    { ime: 'Skica', opis: 'Pošaljite naziv firme i čime se bavite. Za 24 sata dobijete link sa skicom i otvorite ga na telefonu.', iznos: '0 KM' },
    { ime: 'Ponuda', opis: 'Cijena, rok i spisak onoga što dobijate, napisano prije početka.', iznos: '0 KM' },
    { ime: 'Demo verzija', opis: 'Svoju pravu stranicu gledate na probnom linku i kažete šta da promijenimo. Dva kruga izmjena su u cijeni.', iznos: `${PRVA}%`, puno: true },
    { ime: 'Objava', opis: 'Podesimo domenu, hosting i Google. Stranica, sadržaj i domena su Vaši.', iznos: `${OSTATAK}%`, puno: true },
    { ime: 'Podrška 30 dana', opis: 'Sitne izmjene i pitanja u prvih mjesec dana ulaze u cijenu.', iznos: '0 KM' },
  ],
}

export const ko = {
  naslov: ['Javlja Vam se onaj', 'ko pravi stranicu.'],
  ime: vlasnik,
  uloga: 'vodi Hunar',
  tekst: 'Dizajn, izradu, hosting i održavanje radimo u istom studiju. Zato za sve imate jedan broj, a stranice koje ste gore vidjeli održavamo i danas.',
  vise: { tekst: 'Više o Hunaru', link: '/o-nama' },
}

// Primjer po djelatnosti: svaka ima svoju stranicu sa skicom.
export const djelatnosti = {
  naslov: ['Pogledajte primjer', 'za svoj posao.'],
  opis: 'Radnji sa alatom treba katalog, salonu termini, a restoranu meni i rezervacije.',
  lista: [
    ['Frizeri i berbernice', 'frizere-i-berbernice'], ['Saloni ljepote', 'salone-ljepote'], ['Stomatolozi', 'stomatologe'],
    ['Restorani i kafići', 'restorane'], ['Trgovine', 'trgovine'], ['Majstori i zanatlije', 'majstore'],
    ['Autoservisi i vulkanizeri', 'autoservise'], ['Autodijelovi', 'autodijelove'], ['Klima servisi i grijanje', 'klima-servise'],
    ['Odjeća i obuća', 'odjecu-i-obucu'], ['Pekare i poslastičarnice', 'pekare'], ['Prijevoz i selidbe', 'prijevoz-i-selidbe'],
    ['Autoškole', 'autoskole'], ['Veterinari i pet shopovi', 'veterinare'],
  ].map(([ime, s]) => ({ ime, link: `/web-stranice-za/${s}` })),
  gradovi: 'Radimo za firme iz cijele BiH:',
}
export const gradovi = sviGradovi.map((g) => ({ ime: g.ime, slug: g.slug, link: putGrada(g) }))

export const pitanja = {
  naslov: ['Prije nego', 'nam pišete.'],
  opis: 'Ako ovdje nema Vašeg pitanja, pošaljite ga na WhatsApp.',
  dugme: 'Postavite pitanje',
  lista: [
    { q: 'Odgovaraju li se poruke stvarno same?', a: 'Na stranici, WhatsAppu, Instagramu i Facebooku AI odgovara sam, po Vašim cijenama i pravilima. Kad nije siguran, razgovor preda Vama. Za Viber i mail pripremi odgovor, a Vi ga pošaljete.' },
    { q: 'Ko piše tekst ako ga ja ne znam napisati?', a: 'Mi, i to je u cijeni web stranice. Odgovorite nam na nekoliko pitanja, a tekst pregledate prije objave.' },
    { q: 'Šta ako mi se skica ne svidi?', a: 'Ništa ne dugujete. Skicu pravimo besplatno za svaku firmu iz BiH, prije ponude i prije plaćanja.' },
    { q: 'Plaćam li nešto svaki mjesec?', a: `Ne morate. Izradu plaćate jednom, a domenu ${domena.bs}. Hosting je uz web stranicu uključen. Održavanje je ${odrzavanjeCijena.bs.mjesecno} i uzimate ga samo ako Vam treba.` },
    { q: 'Mogu li sam mijenjati sadržaj?', a: 'Da. Tekst, slike i artikle mijenjate sami, a mi pomognemo kad zatreba. Stranica, domena i materijali su Vaši.' },
  ],
}

export const poziv = {
  naslov: 'Recite šta Vam treba. Mi Vam kažemo koliko košta.',
  opis: 'Napišite čime se bavite i koji posao biste skinuli sa sebe. Šaljemo ponudu sa tačnom cijenom i rokom, bez obaveze.',
  kanali: [
    { vrsta: 'skica', ime: 'Pogledajte svoju skicu', opis: 'Osnovnu vidite odmah', link: '/skica' },
    { vrsta: 'whatsapp', ime: 'WhatsApp', opis: 'Najbrži put do nas', link: WA, van: true },
    { vrsta: 'viber', ime: 'Viber', opis: telefon, link: contact.viber },
    { vrsta: 'mail', ime: 'Email', opis: contact.email, link: `mailto:${contact.email}` },
  ],
}
