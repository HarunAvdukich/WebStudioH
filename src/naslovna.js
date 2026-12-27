// Tekst početne (/). Engleska verzija je naslovna.en.js, istog oblika; crta ih ista komponenta
// (src/components/naslovna/Naslovna.jsx). Skraćena 27. 12. 2026: svaka stvar se kaže jednom.
// Cijene, brojke, recenzije, mjerenja i pravilo plaćanja se čitaju iz svojih fajlova.
import { contact, vlasnik, dostupnost } from './data.js'
import { gradovi as sviGradovi, putGrada, cijeneOd } from './stranice/gradovi.js'
import { oglasiMrt, satoviSmarttime, datum } from './brojke.js'
import { placanje, PRVA, OSTATAK } from './placanje.js'
import { odrzavanjeCijena } from './odrzavanje.js'

const olx = oglasiMrt()
const satovi = satoviSmarttime()
const wa = (tekst) => `${contact.whatsapp}?text=${encodeURIComponent(tekst)}`

export const jezik = 'bs'
export const put = '/'
export const telefon = contact.phoneDisplay
export const WA = contact.whatsapp

export const meni = [
  { ime: 'Usluge', link: '/usluge' },
  { ime: 'Radovi', link: '/radovi' },
  { ime: 'Cijene', link: '/cijene' },
  { ime: 'O Hunaru', link: '/o-nama' },
  { ime: 'Savjeti', link: '/savjeti' },
  { ime: 'Besplatna skica', link: '/skica' },
  { ime: 'Kontakt', link: '/kontakt' },
]

export const ui = {
  pocetna: 'Hunar, početna', glavniMeni: 'Glavni meni', meni: 'Meni', otvori: 'Otvori meni', zatvori: 'Zatvori meni', jezik: 'Jezik',
  skica: { tekst: 'Besplatna skica Vaše stranice', link: '/skica' },
  whatsapp: 'Pišite na WhatsApp',
}

export const hero = {
  znacka: 'Web studio za firme iz cijele BiH',
  naslov: ['Vidite svoju stranicu', 'prije nego', 'išta platite'],
  uvod: ['Izrada web stranica i web shopova.', 'Upišite naziv firme i odmah vidite kako bi izgledala Vaša stranica. Pravu skicu pošaljemo besplatno.'],
  rade: 'Već rade:',
  kuke: [
    { b: cijeneOd.stranica[0].toUpperCase() + cijeneOd.stranica.slice(1), s: 'one page web stranica' },
    { b: 'Gotovo za 2 dana', s: 'od kad pošaljete tekst i slike' },
  ],
}

// Radovi: šta je urađeno, jedna brojka sa datumom i riječi klijenta (src/recenzije.js).
export const radovi = {
  naslov: ['Stranice koje', 'već rade.'],
  opis: 'Otvorite ih na svom telefonu. Ispod svake piše šta o njoj kaže firma za koju smo je napravili.',
  studija: 'Kako smo je napravili',
  otvori: 'Otvorite',
  lista: [
    {
      id: 'mrt', nad: 'Alati i oprema', ime: 'mrt.ba', put: '/radovi/mrt',
      opis: 'Web shop povezan sa OLX-om, sa posebnim portalom za veleprodajne kupce i asistentom koji odgovara i noću.',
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
      id: 'caneras', nad: 'Električni bicikli i skuteri', ime: 'caneras.ba', put: '/radovi/caneras', siroko: true,
      opis: 'Stranica brenda na kojoj kupac filtrira modele i uporedi ih u tabeli.',
      broj: '4', uz: 'modela u katalogu', datum: datum('2026-11-20'),
      slika: { src: '/project-caneras.webp', w: 1200, h: 769, alt: 'Početna stranica caneras.ba na računaru: električni bicikli i skuteri Caneras' },
    },
  ],
  jos: ['I još dosta projekata.', 'Pitajte nas za primjer iz Vaše branše.'],
  svi: { tekst: 'Svi radovi', link: '/radovi' },
}

export const usluge = {
  naslov: ['Cijenu znate', 'prije razgovora.'],
  opis: 'Početne cijene su iste za svakoga. Tačan iznos napišemo u ponudi, prije nego što počnemo.',
  lista: [
    { ime: 'Web stranica', opis: 'Kupac za pola minute shvati šta radite i kako da Vas nazove.', cijena: cijeneOd.stranica, link: '/izrada-web-stranica' },
    { ime: 'Web shop', opis: 'Katalog, korpa, pouzeće i uplata na račun. Narudžbe stižu i kad ste zatvoreni.', cijena: cijeneOd.shop, link: '/izrada-web-shopa' },
    { ime: 'Online zakazivanje', opis: 'Klijent sam izabere uslugu i termin, u bilo koje doba dana.', cijena: cijeneOd.zakazivanje, link: '/zakazivanje' },
    { ime: 'Veza sa OLX-om i dobavljačima', opis: 'Artikal unesete jednom, a oglasi, cijene i zalihe se ažuriraju sami.', cijena: 'po dogovoru', link: '/olx' },
    { ime: 'AI chatbot, aplikacija, B2B portal', opis: 'Kad Vam treba više od stranice.', cijena: 'po dogovoru', link: '/usluge' },
    { ime: 'Održavanje i hosting', opis: 'Samo ako želite. Bez njega plaćate samo domenu i hosting.', cijena: odrzavanjeCijena.bs.mjesecno, link: '/cijene' },
  ],
  sve: { tekst: 'Svi paketi i cijene', link: '/cijene' },
}

// Tok posla i plaćanje u istom nizu, da se vidi kad šta plaćate.
export const koraci = {
  naslov: ['Plaćate tek', 'kad vidite.'],
  opis: placanje.bs.kratko,
  placate: 'Plaćate',
  lista: [
    { ime: 'Skica', opis: 'Pošaljite naziv firme i čime se bavite. Dobijete link sa skicom i otvorite ga na telefonu.', iznos: '0 KM' },
    { ime: 'Ponuda', opis: 'Cijena, rok i spisak onoga što dobijate, napisano prije početka.', iznos: '0 KM' },
    { ime: 'Demo verzija', opis: 'Svoju pravu stranicu gledate na probnom linku i kažete šta da promijenimo.', iznos: `${PRVA}%`, puno: true },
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
  naslov: 'Ovu stranicu možete izmjeriti i sami.',
  opis: 'Google Lighthouse na računaru i Qualys SSL Labs, {datum}',
  stavke: { brzina: 'brzina', pristupacnost: 'pristupačnost', seo: 'SEO', veza: 'sigurna veza' },
  dugme: 'Izmjerite',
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
    { q: 'Koliko košta izrada web stranice?', a: `One page stranica je ${cijeneOd.stranica}, stranica sa više strana od 799 KM, web shop ${cijeneOd.shop}, a online zakazivanje ${cijeneOd.zakazivanje}. Tačan iznos zavisi od broja stranica, veze sa OLX-om i uvoza od dobavljača. Napišemo ga u ponudi prije nego što počnemo.` },
    { q: placanje.bs.pitanje, a: placanje.bs.odgovor },
    { q: 'Koliko traje izrada?', a: 'Stranicu, web shop ili zakazivanje dobijete za 2 dana od kad pošaljete tekst i slike. Trgovina sa OLX vezom i uvozom od dobavljača traje duže, a rok stoji u ponudi.' },
    { q: 'Šta ako mi se skica ne svidi?', a: 'Ništa ne dugujete. Skicu pravimo besplatno za svaku firmu iz BiH, prije ponude i prije plaćanja.' },
    { q: 'Plaćam li nešto svaki mjesec?', a: `Izradu plaćate jednom. Održavanje sa hostingom i domenom je ${odrzavanjeCijena.bs.mjesecno} i uzimate ga samo ako Vam treba. Domena i hosting bez održavanja stoje odvojeno u ponudi.` },
    { q: 'Mogu li sam mijenjati sadržaj?', a: 'Da. Tekst, slike i artikle mijenjate sami, a mi pomognemo kad zatreba. Stranica, domena i materijali su Vaši.' },
    { q: 'Možete li povezati trgovinu sa OLX-om?', a: 'Možemo. Na mrt.ba se OLX oglasi prave i ažuriraju iz istog kataloga kao web shop, pa cijenu ili zalihu mijenjate na jednom mjestu.' },
  ],
}

export const poziv = {
  naslov: 'Recite šta Vam treba. Mi Vam kažemo koliko košta.',
  opis: 'Napišite čime se bavite. Poslije razgovora šaljemo plan i cijenu, bez obaveze.',
  kanali: [
    { vrsta: 'skica', ime: 'Pogledajte svoju skicu', opis: 'Osnovnu vidite odmah', link: '/skica' },
    { vrsta: 'whatsapp', ime: 'WhatsApp', opis: 'Najbrži put do nas', link: WA, van: true },
    { vrsta: 'viber', ime: 'Viber', opis: telefon, link: contact.viber },
    { vrsta: 'mail', ime: 'Email', opis: contact.email, link: `mailto:${contact.email}` },
  ],
}

export const podnozje = {
  opis: 'Web stranice, web shopovi i sistemi za firme iz cijele Bosne i Hercegovine.',
  ko: `Hunar vodi ${vlasnik}.`,
  vrijeme: dostupnost.bs,
  stupci: [
    { ime: 'Usluge', linkovi: [['Web stranice', '/izrada-web-stranica'], ['Web shop', '/izrada-web-shopa'], ['Online rezervacije', '/zakazivanje'], ['Veza sa OLX-om', '/olx']] },
    { ime: 'Hunar', linkovi: [['Radovi', '/radovi'], ['O Hunaru', '/o-nama'], ['Savjeti', '/savjeti'], ['Cijene', '/cijene']] },
  ],
  kontakt: 'Kontakt',
  privatnost: ['Privatnost', '/politika-privatnosti'],
}
