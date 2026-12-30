// Tekst početne (/). Engleska verzija je naslovna.en.js, istog oblika; crta ih ista komponenta
// (src/components/naslovna/Naslovna.jsx). Skraćena 27. 12. 2026: svaka stvar se kaže jednom.
// Cijene, brojke, recenzije, mjerenja i pravilo plaćanja se čitaju iz svojih fajlova.
import { contact, vlasnik, dostupnost } from './data.js'
import { okvir } from './okvir.js'
import { gradovi as sviGradovi, putGrada, cijeneOd } from './stranice/gradovi.js'
import { oglasiMrt, satoviSmarttime, datum } from './brojke.js'
import { placanje, PRVA, OSTATAK } from './placanje.js'
import { radovi as sviRadovi } from './stranice/radovi.js'
import { odrzavanjeCijena, MJESECNO } from './odrzavanje.js'
import { plus } from './stranice/cijene.js'
import { recenzije } from './recenzije.js'
import { domena, OLX_VEZA, ASISTENT, ASISTENT_MJESECNO, ASISTENT_SHOP, ASISTENT_SHOP_MJESECNO, ASISTENT_KANALI, ASISTENT_KANALI_MJESECNO, AUTOMATIZACIJA, TABLA } from './dodaci.js'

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
    { ime: 'Web stranica ili web shop', cijena: cijeneOd.stranica, id: 'stranica' },
    { ime: 'AI asistent koji odgovara kupcima', cijena: `od ${ASISTENT} KM`, id: 'asistent' },
    { ime: 'Posao koji se radi sam', cijena: `od ${AUTOMATIZACIJA} KM`, id: 'automatizacije' },
  ],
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

// Proba na prvom ekranu: tri usluge iz spiska lijevo, svaka se može isprobati (VrhUzivo.jsx).
// Razgovor i tabla su izmišljena trgovina; ništa se ne šalje.
const rad = (id, ime, src, alt, url, koga, mob) => ({ id, ime, src, alt, url, koga, mob })
export const demo = {
  izbor: 'Šta želite isprobati',
  kartice: [
    { id: 'stranica', ime: 'Stranica' },
    { id: 'asistent', ime: 'AI asistent' },
    { id: 'automatizacije', ime: 'Automatizacije' },
  ],
  stranice: {
    izbor: 'Koji rad', uredjaj: 'Uređaj', racunar: 'Računar', telefon: 'Telefon', otvori: 'Otvorite',
    lista: [
      ['mrt', 'mrt.ba', '/mrt-pocetna-danas.webp', 'Početna stranica web shopa mrt.ba na računaru'],
      ['smarttime', 'smarttime.ba', '/project-smarttime.webp', 'Početna stranica web shopa smarttime.ba na računaru'],
      ['caneras', 'caneras.ba', '/project-caneras.webp', 'Početna stranica caneras.ba na računaru'],
      [toto.slug, toto.ime, '/project-pizzeria-toto.webp', 'Početna stranica Pizzerije Toto na računaru'],
    ].map(([id, ime, src, alt]) => {
      const r = radovi.lista.find((x) => x.id === id)
      return rad(id, ime, src, alt, r.url || recenzije[id].put, r.koga || ime, r.slika)
    }),
  },
  razgovor: {
    glava: 'Trgovina alatom, asistent',
    pozdrav: 'Dobar dan! Pitajte me za artikal, dostavu ili radno vrijeme.',
    pitanja: ['Imate li kosilicu za manje dvorište?', 'Kad stiže ako danas naručim?', 'Radite li subotom?', 'Može li popust na dvije?'],
    polje: 'Upišite svoje pitanje', posalji: 'Pošalji', pise: 'Asistent piše',
    znanje: [
      { kada: /popust|jeftinij|snižen|snizen/, odgovor: 'O popustu odlučuje vlasnik, pa mu prosljeđujem pitanje. Ostavite broj i javit će Vam se.' },
      { kada: /kosil|trav|dvori[sš]/, odgovor: 'Imamo dvije: električnu za 249 KM i akumulatorsku za 399 KM. Imate li struju blizu travnjaka?' },
      { kada: /dostav|sti[zž]|[sš]alje|po[sš]ilj|naru[cč]/, odgovor: 'Narudžbe do 14 sati šaljemo isti dan i stižu za 1 do 2 radna dana.' },
      { kada: /subot|nedjelj|radn|otvor|vrijeme/, odgovor: 'Subotom radimo od 8 do 15 sati. Nedjeljom ne, ali narudžbu možete ostaviti i ovdje.' },
    ],
    neZnam: 'To ne znam sigurno, pa razgovor prosljeđujem vlasniku. Ostavite broj i javit će Vam se.',
  },
  tabla: {
    glava: 'Jutros na tabli', od: 'od', rijeseno: 'riješeno', posalji: 'Pošalji', kraj: 'Sve riješeno prije prve kafe.', ponovo: 'Ispočetka',
    redovi: [
      { id: 'poruke', ime: 'Poruke', stanje: '2 čekaju Vas', pripremi: 'Pripremi odgovor', gotovo: 'odgovoreno', nacrt: 'Dobar dan, kosilica je na stanju. Možemo je poslati još danas.' },
      { id: 'posiljke', ime: 'Pošiljke', stanje: '1 se vraća', pripremi: 'Javi kupcu', gotovo: 'kupac obaviješten', nacrt: 'Vaš paket se vraća jer adresa nije potpuna. Pošaljite nam broj ulaza i šaljemo ponovo.' },
      { id: 'uplate', ime: 'Uplate', stanje: '3 računa kasne', pripremi: 'Pripremi opomene', gotovo: 'opomene poslane', nacrt: 'Tri opomene su spremne, svaka s brojem računa, iznosom i rokom.' },
    ],
  },
}

// Posjetilac sam složi šta mu treba (Slozi.jsx). Iznosi su iz paketa i src/dodaci.js.
const broj = (s) => Number(s.replace(/\D/g, ''))
export const slozi = {
  naslov: ['Složite šta Vam', 'treba.'],
  opis: 'Označite i odmah vidite početnu cijenu. Tačan iznos napišemo u ponudi.',
  prvo: 'Šta pravimo?',
  drugo: 'Šta još želite da radi za Vas?',
  glavno: [
    { id: 'bez', ime: 'Stranicu već imam', opis: 'Treba mi samo nešto od dodataka ispod.' },
    { id: 'jedna', ime: 'One page stranica', opis: 'Usluge, kontakt i mapa na jednoj stranici.', km: broj(cijeneOd.stranica) },
    { id: 'vise', ime: 'Stranica sa više strana', opis: 'Veća galerija, novosti i drugi jezik.', km: broj(plus.paketi[0].cijena) },
    { id: 'shop', ime: 'Web shop', opis: 'Katalog, korpa i obavijest o svakoj narudžbi.', km: broj(cijeneOd.shop) },
    { id: 'termini', ime: 'Online zakazivanje', opis: 'Klijent sam bira uslugu i termin.', km: broj(cijeneOd.zakazivanje) },
  ],
  dodaci: [
    { id: 'asistent', ime: 'AI asistent', opis: 'Odgovara kupcima i noću, a kad nije siguran preda razgovor Vama.', km: ASISTENT, mj: ASISTENT_MJESECNO, uzShop: { km: ASISTENT_SHOP, mj: ASISTENT_SHOP_MJESECNO } },
    { id: 'kanali', uz: 'asistent', umjesto: 'asistent', ime: 'AI asistent i na WhatsAppu i mrežama', opis: 'Isti asistent odgovara i na Instagramu i Facebooku.', km: ASISTENT_KANALI, mj: ASISTENT_KANALI_MJESECNO },
    { id: 'automatizacije', ime: 'Automatizacije', opis: 'Ponude, opomene i adresnice za brzu poštu koja to podržava.', km: AUTOMATIZACIJA },
    { id: 'tabla', ime: 'Kontrolna tabla', opis: 'Poruke, pošiljke i uplate na jednom ekranu.', km: TABLA },
    { id: 'olx', ime: 'OLX veza', opis: 'Cijenu promijenite u shopu, a oglas se ažurira sam.', km: OLX_VEZA },
    { id: 'reklame', ime: 'Google profil, reklame i objave', opis: 'SEO, reklame na Facebooku i Instagramu, logo, poslovni mail i obuka.' },
    { id: 'mjera', ime: 'Sistem po mjeri', opis: 'Aplikacija, veleprodaja ili nešto što samo Vama treba.' },
    { id: 'odrzavanje', ime: 'Održavanje', opis: 'Samo ako želite, sa domenom i hostingom u cijeni.', mj: MJESECNO },
  ],
  vas: 'Vaš izbor', od: 'od', plus: 'i', mjesecno: 'mjesečno', uPonudi: 'cijena u ponudi',
  ostalo: 'Za ostalo cijena stoji u ponudi.',
  prazno: 'Označite bar jednu stavku.',
  prvaRata: PRVA,
  placanje: `Prvih ${PRVA}% (od {iznos}) plaćate tek kad vidite demo verziju.`,
  dugme: 'Pošaljite ovaj izbor',
  poruka: 'Zdravo, zanima me:', nista: 'savjet šta mi treba', okvirno: 'Okvirno', bavim: 'Bavim se:',
  linkovi: [
    { ime: 'Svi paketi i cijene', link: '/cijene' },
    { ime: 'AI asistent', link: '/ai-asistent' },
    { ime: 'Zakazivanje', link: '/zakazivanje' },
    { ime: 'OLX veza', link: '/olx' },
    { ime: 'Sve usluge', link: '/usluge' },
  ],
}

export const vrijeme = {
  naslov: ['Koliko Vam vremena', 'odnesu poruke?'],
  dnevno: 'Poruka i poziva dnevno',
  minuta: 'Minuta po jednom odgovoru',
  sati: ['sat', 'sata', 'sati'],
  dani: ['cijeli radni dan', 'cijela radna dana', 'cijelih radnih dana'],
  mjesecno: 'mjesečno ode na odgovaranje.',
  toJe: 'To je',
  racun: 'Računato s {dana} radnih dana u mjesecu.',
  dugme: 'Neka asistent preuzme dio',
  poruka: 'Zdravo, dnevno nam stigne oko {n} poruka. Zanima me AI asistent.',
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
