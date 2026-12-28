// Stvaran rad koji nosi stranicu grada (Grad.jsx): snimci na prvom ekranu, zašto je taj rad blizak
// firmi iz tog grada i brojka sa datumom. Samo je SmartTime iz Kantona Sarajevo, a mrt.ba iz
// Brčkog; za ostale gradove piše odakle je klijent, da niko ne pomisli da je domaći.
// Činjenice su iz radovi.js, studija i brojke.js; recenzije iz recenzije.js.
import { katalogMrt, oglasiMrt, satoviSmarttime } from '../brojke.js'

const kat = katalogMrt()
const olx = oglasiMrt()
const st = satoviSmarttime()

// Datum u zagradi se ne lomi u dva reda.
const sa = (o) => ({ ...o, uz: o.uz.replace(/\([^)]*\)$/, (m) => m.replace(/ /g, '\u00a0')) })

const OLX = sa({ broj: olx.o.broj, uz: `${olx.aktivni} na OLX-u (${olx.o.datum})` })
const KATALOG = sa({ broj: kat.a.broj, uz: `${kat.imenica} (${kat.a.datum})` })
const SATOVI = sa({ broj: st.s.broj, uz: `${st.satovi} u katalogu (${st.s.datum})` })
const JELOVNIK = sa({ broj: '90', uz: 'stavki u jelovniku (27. 12. 2026)' })
const RECENZIJE = sa({ broj: '35', uz: 'recenzija sa Googlea na početnoj (1. 10. 2026)' })

// Iste brojke stoje i na stranicama djelatnosti (djelatnostRadovi.js).
export const BROJEVI = {
  satovi: SATOVI, olx: OLX, jelovnik: JELOVNIK, recenzije: RECENZIJE,
  modeli: sa({ broj: '4', uz: 'modela u jednoj tabeli poređenja (20. 11. 2026)' }),
}

// Snimci i potpis po radu. `olx` crta VezaSaOlxom (isti artikal u shopu i na OLX-u).
export const SNIMCI = {
  mrt: {
    potpis: 'mrt.ba, trgovina alata i mašina iz Brčkog.',
    tel: [
      { src: '/radovi/mrt-pocetna-artikli.webp', ime: 'Ponuda', alt: 'Motorne pile na početnoj mrt.ba, sa cijenom, zalihom i dugmetom za korpu' },
      { src: '/radovi/mrt-artikal.webp', ime: 'Artikal', alt: 'Kosilica Stiga Combi 53 SQ na mrt.ba po cijeni od 799 KM, sa dugmetom za korpu' },
    ],
  },
  smarttime: {
    potpis: 'SmartTime, radnja satova iz Kantona Sarajevo.',
    tel: [
      { src: '/radovi/smarttime-pocetna-satovi.webp', ime: 'Ponuda', odVrha: true, alt: 'Satovi sa cijenama na smarttime.ba, snimak ekrana telefona' },
      { src: '/radovi/smarttime-termin.webp', ime: 'Termin', odVrha: true, alt: 'Zakazivanje termina na smarttime.ba: kupac bira uslugu, na primjer zamjenu baterije na satu' },
    ],
  },
  'pizzeria-toto': {
    potpis: 'Pizzeria Toto, restoran u Beču.',
    tel: [
      { src: '/radovi/pizzeria-toto-pizze.webp', ime: 'Početna', alt: 'Početna Pizzerije Toto na telefonu, na njemačkom: pizza Margherita sa slikom i cijenom, ispod dugme za poziv' },
      { src: '/radovi/pizzeria-toto-jelovnik.webp', ime: 'Jelovnik', alt: 'Jelovnik Pizzerije Toto na telefonu, na njemačkom: pizze sa cijenom, sastojcima i alergenima' },
    ],
  },
  caneras: {
    potpis: 'caneras.ba, stranica brenda električnih bicikala.',
    tel: [
      { src: '/radovi/caneras-modeli.webp', ime: 'Modeli', odVrha: true, alt: 'Modeli Caneras sa filterima na caneras.ba, snimak ekrana telefona' },
      { src: '/radovi/caneras-poredjenje.webp', ime: 'Poređenje', odVrha: true, alt: 'Tabela poređenja modela na caneras.ba, snimak ekrana telefona' },
    ],
  },
}

export const gradRadovi = {
  sarajevo: {
    rad: 'smarttime', broj: SATOVI,
    naslov: ['SmartTime iz Sarajeva', 'već prodaje ovako.'],
    tekst: 'SmartTime ima poslovnice na Ilidži (KSC), u Vogošći i Ilijašu. Kupac na telefonu filtrira satove po brendu, cijeni i spolu, a za zamjenu baterije, graviranje ili popravku sam izabere slobodan termin. Graviranje i servis imaju svoje stranice, sa cjenovnikom i opisom postupka, a recenzije radnje sa Googlea stoje na početnoj. Trgovinu smo napravili na WordPressu i WooCommerceu i održavamo je.',
  },
  'banja-luka': {
    rad: 'pizzeria-toto', broj: JELOVNIK,
    naslov: ['Ista stranica', 'na dva jezika.'],
    tekst: 'Pizzeria Toto u Beču ima isti sadržaj na njemačkom i engleskom: jelovnik, dostavu, radno vrijeme i dugme za poziv. Za firmu iz Banje Luke na isti način radimo latinicu i ćirilicu. Kupac izabere pismo, a cijene i usluge ostaju iste na obje strane.',
  },
  tuzla: {
    rad: 'smarttime', broj: SATOVI,
    naslov: ['Kupac vidi šta imate', 'i kada može doći.'],
    tekst: 'Na SmartTimeu, radnji satova iz Kantona Sarajevo, kupac prije dolaska vidi cijenu i artikal, a za servis izabere uslugu, dan i sat. Nudi mu se samo termin koji je slobodan. Za servis, salon ili ordinaciju iz Tuzle to znači da kupac iz Živinica ili Srebrenika krene tek kad je siguran da nije uzalud.',
  },
  zenica: {
    rad: 'mrt', broj: KATALOG,
    naslov: ['Kad je Vaš kupac', 'druga firma.'],
    tekst: 'mrt.ba iz Brčkog prodaje i firmama. Prodavnice i servisi imaju svoj ulaz, b2b.mrt.ba: prijave se, vide veleprodajne cijene i stanje zalihe, preuzmu cjenovnik za Excel i pošalju narudžbenicu. Portal radi od 25. 9. 2026. Proizvodnoj ili građevinskoj firmi iz Zenice isti princip daje mjesto na kojem stalni kupac sam nađe svoju cijenu.',
  },
  mostar: {
    rad: 'pizzeria-toto', broj: JELOVNIK,
    naslov: ['Meni koji gost pročita', 'na ulici.'],
    tekst: 'Pizzeria Toto radi u Beču, gdje gost, kao i u Mostaru, restoran bira sa telefona i usput. Zato je jelovnik običan tekst sa cijenama i alergenima, a ne PDF. Isti sadržaj stoji na njemačkom i engleskom, a rezervacija je jedan dodir: dugme odmah zove restoran.',
  },
  bijeljina: {
    rad: 'mrt', broj: OLX, olx: true,
    naslov: ['Cijenu mijenjate jednom,', 'OLX je prati.'],
    tekst: 'mrt.ba iz susjednog Brčkog prodaje robu koju drže i mnoge radnje u Semberiji: alate, mašine, vrtnu i poljoprivrednu opremu i rezervne dijelove. Artikal se unese jednom, u web shop. Kad se promijeni cijena ili zaliha, promijeni se i oglas na OLX-u.',
  },
  prijedor: {
    rad: 'smarttime', broj: SATOVI,
    naslov: ['Kupac zna cijenu', 'prije nego što se javi.'],
    tekst: 'SmartTime je radnja satova iz Kantona Sarajevo, ali dio posla joj je servis, kao i Vama. Na stranici za popravku stoji cjenovnik najčešćih usluga, od zamjene baterije do revizije mehaničkog sata, i kako popravka teče. Ispod je zakazivanje. Majstoru iz Prijedora na to mjesto ide upit sa fotografijom kvara.',
  },
  brcko: {
    rad: 'mrt', broj: OLX, olx: true,
    naslov: ['mrt.ba iz Brčkog', 'prodaje na dva mjesta.'],
    tekst: 'Motor Remont Trade prodaje alate, mašine, vrtnu i poljoprivrednu opremu i rezervne dijelove. Katalog stiže od više dobavljača i svodi se na isti oblik: naziv, cijena, zaliha, slike, karakteristike i EAN barkod. Kupac traži po nazivu, šifri ili barkodu, a promjena cijene ili zalihe na stranici ode i na OLX oglas. Trgovina je javna od 6. 9. 2026.',
  },
  doboj: {
    rad: 'smarttime', broj: SATOVI,
    naslov: ['Svaka usluga', 'ima svoju stranicu.'],
    tekst: 'Na SmartTimeu, radnji satova iz Kantona Sarajevo, graviranje i popravka imaju svaka svoju stranicu: cijenu, opis postupka i zakazivanje na dnu. Kupac koji traži jednu uslugu ne mora čitati o svima. Tako slažemo i stranicu firme iz Doboja koja radi više vrsta posla u više općina.',
  },
  cazin: {
    rad: 'pizzeria-toto', broj: JELOVNIK,
    naslov: ['Stranica na njemačkom', 'koja već radi.'],
    tekst: 'Pizzeria Toto je restoran u Beču. Preuredili smo im stranicu i sve stoji na njemačkom i engleskom: jelovnik sa cijenama u eurima, dostava i dugme koje odmah zove restoran. Firmi iz Cazina čiji su kupci u Njemačkoj i Austriji treba isto, uz verziju na našem jeziku za kupce iz Krajine.',
  },
  bihac: {
    rad: 'pizzeria-toto', broj: JELOVNIK,
    naslov: ['Za goste koji dolaze', 'iz inostranstva.'],
    tekst: 'Gost u Beču i gost na Uni rade isto: na telefonu traže slike, cijenu i način da rezervišu. Na stranici Pizzerije Toto to su fotografije njihovih pizza, jelovnik sa cijenama, isti sadržaj na njemačkom i engleskom i dugme koje odmah zove restoran. Smještaju u Bihaću umjesto poziva stavljamo kalendar slobodnih datuma.',
  },
  travnik: {
    rad: 'caneras',
    naslov: ['Malo artikala,', 'svaki dobro prikazan.'],
    tekst: 'caneras.ba ima samo četiri modela, ali svaki sa slikom, podacima i mjestom u tabeli poređenja. Proizvođaču sira ili meda iz okoline Travnika treba isto: nekoliko artikala, težina, cijena i rok trajanja uz svaki. Razlika je u narudžbi. Caneras kupca šalje na mrt.ba, a Vaš bi naručio na samoj stranici.',
  },
  gracanica: {
    rad: 'mrt', broj: KATALOG,
    naslov: ['Jedan katalog,', 'dvije vrste cijena.'],
    tekst: 'mrt.ba iz Brčkog ima oba kupca. Krajnji kupac naručuje u trgovini, a prodavnice i servisi ulaze na b2b.mrt.ba, gdje vide veleprodajne cijene i zalihu i pošalju narudžbenicu. Portal radi na istom katalogu kao trgovina, pa se artikal ne unosi dvaput.',
  },
  lukavac: {
    rad: 'caneras',
    naslov: ['Mala stranica', 'je sasvim dovoljna.'],
    tekst: 'caneras.ba je pisana po mjeri, bez baze podataka, i ima samo ono što kupcu treba: modele, poređenje, pitanja o podršci i servisu i vezu na kupovinu. Ni prva stranica firme iz Lukavca ne mora imati više od toga. Važno je da kupac odmah vidi šta radite i kako da Vas nazove.',
  },
  visoko: {
    rad: 'smarttime', broj: SATOVI,
    naslov: ['Proizvod i ime na njemu', 'u istoj narudžbi.'],
    tekst: 'Kod SmartTimea, radnje satova iz Kantona Sarajevo, kupac kupi sat i na istoj stranici zakaže graviranje. Radnji kožne galanterije ili zanatliji iz Visokog to otvara istu mogućnost: kupac izabere proizvod, a uz njega traži inicijale ili svoju mjeru.',
  },
  livno: {
    rad: 'pizzeria-toto', broj: JELOVNIK,
    naslov: ['Kupac čita svoj jezik', 'i vidi svoju valutu.'],
    tekst: 'Stranica Pizzerije Toto u Beču govori njemački i engleski, a cijene su u eurima, kako gost u Austriji i očekuje. Za firmu iz Livna isto pravilo znači tekst na hrvatskom standardu i cijene u KM i u eurima, da kupac iz Dalmacije ne mora računati kurs.',
  },
  'siroki-brijeg': {
    rad: 'caneras',
    naslov: ['Tehnički podaci', 'u jednoj tabeli.'],
    tekst: 'Na caneras.ba kupac filtrira modele i uporedi ih jedan pored drugog: domet, napon, kapacitet i vrstu baterije. Isti prikaz treba proizvodima koje nudite kupcima u Hrvatskoj i EU, uz cijene u eurima, dokumentaciju za preuzimanje i verziju na engleskom.',
  },
  gorazde: {
    rad: 'smarttime', broj: RECENZIJE,
    naslov: ['Recenzije tamo', 'gdje ih kupac vidi.'],
    tekst: 'SmartTime, radnja satova iz Kantona Sarajevo, recenzije sa Googlea pokazuje na početnoj, pa ih kupac pročita bez traženja. Firmi iz Goražda dovoljno je za početak i nekoliko stvarnih recenzija, ako stoje uz opis usluge i broj telefona.',
  },
}
