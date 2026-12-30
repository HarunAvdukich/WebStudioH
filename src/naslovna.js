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
import { domena, olxVeza, ASISTENT, AUTOMATIZACIJA, TABLA } from './dodaci.js'
import { proba as aiProba, automatizacije, tabla as aiTabla } from './stranice/ai.js'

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
  naslov: ['Da Vas kupci nađu', 'i', 'jave Vam se'],
  uvod: ['Web stranice, AI asistent i automatizacije.', 'Skicu svoje stranice vidite besplatno, a plaćate tek kad vidite demo verziju.'],
  ponuda: [
    { ime: 'Web stranica i web shop', opis: 'da Vas nađu i na Googleu', cijena: cijeneOd.stranica, link: '/cijene' },
    { ime: 'AI asistent', opis: 'odgovara kupcima i noću', cijena: `od ${ASISTENT} KM`, link: '/ai-asistent' },
    { ime: 'Automatizacije i kontrolna tabla', opis: 'poruke, brza pošta, ponude, uplate', cijena: `od ${AUTOMATIZACIJA} KM`, link: '#tabla' },
  ],
  rade: 'Već rade:',
  kuke: [
    { b: 'Gotovo za 2 dana', s: 'stranica, od kad pošaljete slike' },
    { b: 'Dostupni 0 do 24', s: 'i vikendom i praznikom' },
  ],
}

// Kartice na desnoj strani prvog ekrana (Izlog.jsx). Primjeri se čitaju iz /ai-asistent.
const sveStavke = automatizacije.grupe.flatMap((g) => g.lista)
export const izlog = {
  oznaka: 'Pogledajte šta radimo',
  kartice: ['Vaša stranica', 'AI asistent', 'Automatizacije'],
  proba: aiProba,
  primjeri: [
    'Poruke se odgovaraju same', 'Pošiljka iz narudžbe', 'Ponude i predračuni iz upita',
    'OLX oglasi iz web shopa', 'Praćenje uplata i opomene', 'Podsjetnik za termin',
  ].map((naslov) => sveStavke.find((s) => s.naslov === naslov)),
  sve: 'Sve automatizacije i cijene',
  link: '/ai-asistent#automatizacije',
}

// Kontrolna tabla, poslovi koji idu sami i sve usluge (samo na bosanskom).
export const tabla = aiTabla
export const poslovi = {
  naslov: 'Koji posao biste prvo prestali raditi ručno?',
  grupe: automatizacije.grupe.map((g) => ({ ime: g.ime, lista: g.lista.map((s) => s.naslov).join(', ') })),
  dugme: 'Svaki posao sa cijenom',
  link: '/ai-asistent#automatizacije',
}
const usl = (ime, opis, link) => ({ ime, opis, link: link || wa(`Zdravo, zanima me: ${ime}. Bavim se: `), van: !link })
export const sve = {
  naslov: ['Sve za firmu', 'na jednom broju.'],
  opis: 'Od toga da Vas nađu do toga da posao ide sam. Uzimate samo ono što Vam treba.',
  grupe: [
    {
      ime: 'Da Vas nađu',
      lista: [
        usl('Web stranica i redizajn', 'Jasno piše šta radite i kako do Vas.', '/izrada-web-stranica'),
        usl('Google profil i SEO', 'Da Vas nađu na karti i u pretrazi.'),
        usl('Reklame na Facebooku i Instagramu', 'Postavimo ih i pratimo koliko upita donose.'),
        usl('Objave za mreže', 'Slike i tekstovi, redovno i na vrijeme.'),
        usl('Logo i izgled firme', 'Logo, boje i materijali koji se slažu.'),
      ],
    },
    {
      ime: 'Da prodate',
      lista: [
        usl('Web shop', 'Narudžbe stižu i kad ste zatvoreni.', '/izrada-web-shopa'),
        usl('OLX, Ananas i dobavljači', 'Artikal unesete jednom, a pojavi se svugdje.', '/olx'),
        usl('Online zakazivanje', 'Klijent sam izabere termin.', '/zakazivanje'),
        usl('Portal za veleprodaju', 'Kupci na veliko vide svoje cijene i naručuju sami.'),
        usl('Mobilna aplikacija', 'Za Vaše kupce ili za Vaš tim.'),
      ],
    },
    {
      ime: 'Da posao ide sam',
      lista: [
        usl('AI asistent', 'Odgovara kupcima, i noću.', '/ai-asistent'),
        usl('Automatizacije', 'Ručni posao radi se sam.', '/ai-asistent#automatizacije'),
        usl('Kontrolna tabla', 'Sav posao na jednom ekranu.', '#tabla'),
        usl('Asistent za radnike', 'Odgovori iz Vaših cjenovnika i uputa.', '/ai-asistent#automatizacije'),
      ],
    },
    {
      ime: 'Da sve radi i sutra',
      lista: [
        usl('Domena i hosting', 'Podesimo ih i pazimo na rokove.', '/cijene'),
        usl('Poslovni mail', 'Adresa sa imenom Vaše firme.'),
        usl('Održavanje', 'Izmjene, kopije i pomoć kad zapne.', '/cijene'),
        usl('Obuka za Vas i radnike', 'Pokažemo kako se koristi ono što smo napravili.'),
      ],
    },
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
  naslov: ['Početnu cijenu', 'vidite odmah.'],
  opis: 'Početne cijene su iste za svakoga. Tačan iznos napišemo u ponudi, prije nego što počnemo.',
  lista: [
    { ime: 'Web stranica', opis: 'Šta radite, gdje ste i kako da Vas nazovu.', cijena: cijeneOd.stranica, link: '/izrada-web-stranica' },
    { ime: 'Web shop', opis: 'Narudžbe stižu i kad ste zatvoreni.', cijena: cijeneOd.shop, link: '/izrada-web-shopa' },
    { ime: 'Online zakazivanje', opis: 'Klijent sam izabere uslugu i termin.', cijena: cijeneOd.zakazivanje, link: '/zakazivanje' },
    { ime: 'OLX veza za postojeći shop', opis: 'Cijenu promijenite u shopu, a oglas se ažurira sam. Uz nov shop je u paketu Plus.', cijena: olxVeza.bs, link: '/olx' },
    { ime: 'AI asistent', opis: 'Odgovara kupcima na stranici, i noću.', cijena: `od ${ASISTENT} KM`, link: '/ai-asistent' },
    { ime: 'Automatizacije', opis: 'Posao koji danas radite ručno ide sam.', cijena: `od ${AUTOMATIZACIJA} KM`, link: '/ai-asistent' },
    { ime: 'Kontrolna tabla', opis: 'Sav posao na jednom ekranu, uz AI.', cijena: `od ${formatBroj(TABLA, 'bs')} KM`, link: '#tabla' },
    { ime: 'Aplikacija, veleprodaja, sistem po mjeri', opis: 'Kad Vam treba više od stranice.', cijena: 'cijena u ponudi', link: '/usluge' },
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
  uz: [
    { naslov: 'Već imate stranicu?', tekst: 'Upišite adresu i odmah vidite šta joj odnosi upite.', dugme: 'Besplatna provjera', link: '/provjera' },
    { naslov: 'Radite na termine?', tekst: 'Isprobajte demo kao da ste Vaš klijent i zakažite probni termin.', dugme: 'Probajte demo', link: '/demo-termini', direktno: true },
    { naslov: 'Ne znate šta Vam treba?', tekst: 'Opišite posao u dvije rečenice, pa Vam kažemo i šta Vam ne treba.', dugme: 'Opišite posao', link: wa('Zdravo, evo čime se bavim: '), van: true },
  ],
}

export const ko = {
  naslov: ['Javlja Vam se onaj', 'ko pravi stranicu.'],
  ime: vlasnik,
  uloga: 'vodi Hunar',
  tekst: 'Dizajn, izradu, hosting i održavanje radimo u istom studiju. Zato za sve imate jedan broj, a stranice koje ste gore vidjeli održavamo i danas.',
  vrijeme: `Dostupni smo ${dostupnost.bs}, i vikendom i praznikom. Pišite kad Vama odgovara.`,
  vise: { tekst: 'Više o Hunaru', link: '/o-nama' },
}

export const mjerenja = {
  naslov: 'Ova stranica se otvara brzo, a to možete i provjeriti.',
  opis: 'Ocjene Googleovog alata na računaru, najviše je 100. Sigurnost je provjerio Qualys. {datum}',
  stavke: { brzina: 'brzina', pristupacnost: 'pristupačnost', seo: 'priprema za Google', veza: 'sigurna veza' },
  dugme: 'Provjerite',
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
    { q: 'Mogu li cijeli posao voditi sa jednog mjesta?', a: `Da. Napravimo kontrolnu tablu na kojoj su poruke, narudžbe, pošiljke, uplate i termini, a AI pripremi ono što zatražite. Počinje od ${formatBroj(TABLA, 'bs')} KM, a može se uvoditi dio po dio.` },
    { q: 'Odgovaraju li se poruke stvarno same?', a: 'Na stranici, WhatsAppu, Instagramu i Facebooku AI odgovara sam, po Vašim cijenama i pravilima. Kad nije siguran, razgovor preda Vama. Za Viber i mail pripremi odgovor, a Vi ga pošaljete.' },
    { q: 'Koliko košta izrada web stranice?', a: `Jednostrana web stranica (one page) je ${cijeneOd.stranica}, stranica sa više strana od 799 KM, web shop ${cijeneOd.shop}, a online zakazivanje ${cijeneOd.zakazivanje}. Tačan iznos zavisi od broja stranica, veze sa OLX-om i uvoza od dobavljača. Napišemo ga u ponudi prije nego što počnemo.` },
    { q: 'Koliko traje izrada?', a: 'Stranicu, web shop ili zakazivanje dobijete za 2 dana od kad pošaljete podatke i slike. Trgovina sa OLX vezom i uvozom od dobavljača traje duže, a rok stoji u ponudi.' },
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
