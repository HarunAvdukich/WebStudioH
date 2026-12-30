// Tekst stranice Cijene (/cijene). Engleska verzija je cijene.en.js, istog oblika.
// Izvor je platno "Tekst sajta" (T-cijene), prebačeno u "mi". Početne cijene su
// iste kao u reklamama: Sniženo (-40%) poslije Black Fridaya (od 5. 12. 2026, bez roka);
// ostalo je po dogovoru.

import { MJESECNO, odrzavanjeCijena } from '../odrzavanje.js'
import { domena, olxVeza, prvaGodina, ASISTENT, ASISTENT_MJESECNO, AUTOMATIZACIJA } from '../dodaci.js'
import { oglasiMrt } from '../brojke.js'
import { placanje, PRVA, OSTATAK } from '../placanje.js'

export const jezik = 'bs'

const olx = oglasiMrt('bs')
export const put = '/cijene'

export const seo = {
  naslov: 'Cijena web stranice od 399 KM i web shopa od 899 KM · Hunar',
  opis: 'Web stranica od 399 KM, web shop od 899 KM, online zakazivanje od 499 KM. Gotova za 2 dana, uz besplatnu skicu unaprijed.',
}

export const vrh = {
  nad: 'Cijene',
  naslov: 'Cijena izrade web stranice i web shopa.',
  uvod: 'Izrada traje 2 dana nakon što pošaljete podatke i slike. ' + placanje.bs.kratko,
  dugme: 'Pišite nam na WhatsApp',
}

// Početne cijene na prvom ekranu. Usluge i iznosi se čitaju iz `narudzba.kartice`.
export const cjenik = {
  naslov: 'Početne cijene',
  napomena: '',
  domena: { ime: 'Domena, npr. vasafirma.ba', cijena: domena.bs },
  odrzavanje: { ime: 'Održavanje, sa domenom i hostingom', uz: 'ako želite', cijena: odrzavanjeCijena.bs.mjesecno },
}

// Koraci od prve poruke do objave; plaćanje je u njima, pa se u spisku troškova ne ponavlja.
export const koraci = {
  naslov: 'Od prve poruke do objave.',
  lista: [
    { naslov: 'Napišete šta Vam treba.', opis: 'Pišite nam ili nas nazovite.' },
    { naslov: 'Za 24 sata dobijete besplatnu skicu.', opis: 'Uz nju šaljemo pisanu ponudu: cijena, rok i spisak onoga što dobijate.' },
    { naslov: `Nakon pregleda plaćate ${PRVA}%.`, opis: 'Na probnom linku vidite šta treba doraditi. Dva kruga izmjena ulaze u cijenu.' },
    { naslov: `Prije objave plaćate ${OSTATAK}%.`, opis: 'Objavimo stranicu i predamo Vam pristup.' },
  ],
}

export const narudzba = {
  naslov: 'Dva paketa za svaku uslugu.',
  akcija: { oznaka: 'Sniženo', tekst: 'Web stranica od 399 KM umjesto 669 KM (-40%). Besplatnu skicu dobijete prije nego što odlučite.' },
  bilo: 'bilo',
  rok: 'gotovo za 2 dana',
  dugme: 'Želim ovaj paket',
  izbor: 'Paket',
  poruka: 'Zdravo, zanima me {usluga}, paket {paket} ({cijena}{odrzavanje}).',
  // Prekidač iznad paketa: dopiše održavanje u poruku.
  odrzavanje: { ime: `Dodajte održavanje, hosting i domenu: ${MJESECNO} KM mjesečno`, uPoruci: `, uz održavanje od ${MJESECNO} KM mjesečno`, uzCijenu: `+ ${MJESECNO} KM mjesečno`, uzPlus: `+ ${MJESECNO} KM mjesečno poslije prva 3 mjeseca` },
  kartice: [
    {
      ime: 'Web stranica', paket: 'Osnovno', cijena: { od: 'od 399 KM', bilo: '669 KM' }, uPoruci: 'web stranica',
      opis: 'Za novu stranicu ili redizajn postojeće.',
      stavke: ['usluge, kontakt i mapa na jednoj stranici', 'do 10 slika Vaših radova ili radnje', 'tekst pišemo mi, prema Vašim odgovorima', 'dizajn po mjeri, za telefon i računar', 'dugme za poziv i WhatsApp', 'priprema za Google', 'Google profil: prijava i osnovni podaci, da Vas nađu i na mapi', 'link i QR kod za recenzije', 'brojimo klikove na poziv i WhatsApp', 'hosting uključen, bez doplate', 'podrška 30 dana'],
    },
    {
      ime: 'Web shop', paket: 'Osnovno', cijena: { od: 'od 899 KM', bilo: '1.499 KM' }, uPoruci: 'web shop',
      opis: 'Za online narudžbe i naplatu.',
      stavke: ['katalog do 500 artikala i korpa', 'prvih 20 artikala unosimo mi', 'pouzeće i uplata na račun', 'obavijest o svakoj narudžbi na telefon i mail', 'artikle i cijene mijenjate sami', 'Google profil, ako kupce primate i uživo', 'link i QR kod za recenzije', 'brojimo klikove na poziv i WhatsApp', 'podrška 30 dana'],
    },
    {
      ime: 'Online zakazivanje', paket: 'Osnovno', cijena: { od: 'od 499 KM', bilo: '829 KM' }, uPoruci: 'online zakazivanje',
      opis: 'Za rezervacije bez telefonskih poziva.',
      stavke: ['klijent sam bira uslugu i termin', 'rezervacije su dostupne 24 sata dnevno', 'raspored vidite na telefonu', 'Google profil: prijava i osnovni podaci', 'link i QR kod za recenzije', 'brojimo klikove na poziv i WhatsApp', 'podrška 30 dana'],
    },
  ],
  vece: { ime: 'Treba Vam nešto veće?', opis: 'Portal za veleprodajne kupce, mobilna aplikacija ili sistem po mjeri rade se po dogovoru. Cijenu i rok dobijete u ponudi.', dugme: 'Opišite šta Vam treba', poruka: 'Zdravo, treba nam sistem po mjeri. Ukratko:' },
}

// Jači paket za svaku uslugu (odluka vlasnika 22. 11. 2026): osnovno se reklamira, a Plus stoji pored
// njega u istoj kartici (Paketi.jsx). `ime` mora biti ime usluge i "Plus".
export const plus = {
  oznaka: 'Plus',
  sve: 'Sve iz osnovnog, i:',
  dokaz: { tekst: `Web shop sa OLX vezom radimo za mrt.ba: ${olx.o.broj} ${olx.aktivni ?? olx.imenica} (provjereno ${olx.o.datum}).`, ime: 'Pogledajte studiju', put: '/radovi/mrt' },
  paketi: [
    { ime: 'Web stranica Plus', cijena: 'od 799 KM', stavke: ['više stranica, veća galerija i novosti', 'prevod na engleski ili njemački, za dijasporu i strane kupce', 'Google profil popunjen do kraja (kategorije, usluge, fotografije), jača priprema za Google i statistika posjeta', 'domena za prvu godinu, uz hosting', '3 mjeseca održavanja'], odrPlus: true },
    { ime: 'Web shop Plus', cijena: 'od 1.799 KM', stavke: ['OLX oglasi koji se sami ažuriraju', 'artikli spremni i za Ananas', 'uvoz artikala od dobavljača', 'plaćanje karticom, kad imate ugovor sa bankom', 'artikle unosimo mi', 'kuponi i akcije', 'obavijest o narudžbi i na WhatsApp', 'domena i hosting za prvu godinu, 3 mjeseca održavanja'], odrPlus: true },
    { ime: 'Online zakazivanje Plus', cijena: 'od 999 KM', stavke: ['više radnika i stolica', 'podsjetnik klijentu dan ranije', 'akontacija i poklon-bonovi', 'statistika termina za vlasnika', 'web stranica salona uz zakazivanje'] },
  ],
}

export const troskovi = {
  naslov: 'Poslije objave',
  stavke: [
    { ime: `Domena: ${domena.bs}`, opis: `To je Vaša adresa, npr. vasafirma.ba, i glasi na Vas. Stranica od 399 KM sa domenom prve godine izađe ${prvaGodina(399)} KM, a svake sljedeće plaćate samo domenu. Kod paketa Plus za web stranicu i web shop domena je prve godine uključena.` },
    { ime: 'Hosting: uključen uz web stranicu', opis: 'Mjesto na kojem stranica stoji ne naplaćujemo posebno. Za osnovni web shop i zakazivanje je po dogovoru, jer zavisi od broja posjeta i artikala, a kod paketa Web shop Plus je prva godina uključena.' },
    { ime: `OLX veza za postojeći shop: ${olxVeza.bs}`, opis: 'Plaćate je jednom, bez mjesečne pretplate. Ako shop tek pravimo, veza ulazi u paket Web shop Plus.' },
    { ime: `AI asistent: od ${ASISTENT} KM`, opis: `Uz to ${ASISTENT_MJESECNO} KM mjesečno za potrošnju i dopune. Automatizacije posla kreću od ${AUTOMATIZACIJA} KM po zadatku. Proba i detalji su na stranici AI asistent.` },
    { ime: 'Održavanje, ako želite', opis: `${odrzavanjeCijena.bs.mjesecno}, odnosno ${odrzavanjeCijena.bs.godisnje}, sa hostingom i domenom. Uključuje ažuriranja, sigurnosne kopije, nadzor maila i narudžbi, manje izmjene i mjesečni pregled klikova na poziv i WhatsApp. Kad ga otkažete, stranica i domena ostaju Vaše.` },
  ],
}

export const pitanja = {
  nad: 'Česta pitanja',
  naslov: 'Šta nas najčešće pitate.',
  lista: [
    { p: 'Šta ulazi u cijenu od 399 KM?', o: 'Jednostrana web stranica (one page) po mjeri: ko ste, usluge, do 10 slika, radno vrijeme, kontakt i mapa u jednom nizu, za telefon i računar, sa dugmetom za poziv i WhatsApp. Uz to prijavimo Google profil, dobijete link i QR kod za recenzije i brojimo klikove na poziv i WhatsApp. Tekst i hosting su uključeni. Više stranica, veća galerija, novosti ili prevod su u paketu Plus, od 799 KM.' },
    { p: placanje.bs.pitanje, o: placanje.bs.odgovor },
    { p: 'Može li svaka firma imati Google profil?', o: 'Google ga daje firmama koje se s kupcima sreću uživo: u radnji, salonu ili na terenu. Trgovina koja radi isključivo preko interneta ga ne može imati. Potvrdu profila radite Vi, a mi Vas vodimo kroz korake.' },
    { p: 'Koliko artikala može imati web shop od 899 KM?', o: 'Do 500. Prvih 20 unosimo mi, a ostale dodajete sami, uz kratku obuku. Ako ih imate više ili ih želite uvesti od dobavljača, tačan iznos dobijete u ponudi.' },
    { p: 'Kako saznam da je stigla narudžba?', o: 'Obavijest Vam stigne na telefon preko besplatne WooCommerce aplikacije i na mail, čim kupac naruči.' },
    { p: 'Koliko traje izrada?', o: 'Stranicu, web shop ili zakazivanje dobijete za 2 dana nakon što pošaljete podatke i slike. Trgovina sa OLX vezom i uvozom od dobavljača traje duže, a rok stoji u ponudi.' },
    { p: 'Ko piše tekst ako ga ja ne znam napisati?', o: 'Mi, i to je u cijeni web stranice. Postavimo Vam nekoliko pitanja o poslu, a Vi pregledate tekst prije objave.' },
    { p: 'Šta ako mi se demo verzija ne sviđa?', o: 'Kažete šta da promijenimo. Dva kruga izmjena ulaze u cijenu, a ostatak plaćate tek kad je stranica spremna za objavu.' },
    { p: 'Šta ako poslije objave nešto ne radi?', o: 'Javite nam. Prvih 30 dana sitne izmjene i pitanja ulaze u cijenu, i kad niste uzeli održavanje.' },
    { p: 'Plaćam li nešto svaki mjesec?', o: `Ne morate. Izradu plaćate jednom, a domenu ${domena.bs}. Održavanje sa hostingom i domenom je ${odrzavanjeCijena.bs.mjesecno} (${odrzavanjeCijena.bs.godisnje}) i ugovarate ga samo ako Vam treba. Kod paketa Plus za web stranicu i web shop prva 3 mjeseca održavanja su uključena.` },
    { p: 'Šta ako prestanem plaćati održavanje?', o: 'Stranica ostaje Vaša. Predamo Vam stranicu i domenu, pa je možete držati i kod drugog. Dalje sami plaćate domenu, a za web shop i zakazivanje i hosting.' },
    { p: 'Šta dobijem napismeno?', o: 'Pisanu ponudu prije početka: cijenu, rok i spisak onoga što radimo. Dok je ne prihvatite, ništa ne dugujete.' },
    { p: 'Da li je stranica moja?', o: 'Da. Domena, sadržaj i stranica pripadaju Vama. Ne vežemo Vas za našu platformu.' },
    { p: 'Mogu li sam mijenjati sadržaj?', o: 'Da. Tekst, slike i artikle mijenjate sami, a uz predaju dobijete kratku obuku.' },
    { p: 'Radite li redizajn postojeće stranice?', o: 'Da. Pošaljite link, pa Vam kažemo šta bismo promijenili i zašto.' },
    { p: 'Možete li povezati trgovinu sa OLX-om (PIK.ba)?', o: `Da. Uz nov shop veza ulazi u paket Web shop Plus, od 1.799 KM. Ako shop već imate, dodajemo je ${olxVeza.bs}, jednokratno. Na mrt.ba tako radi ${olx.o.broj} ${olx.imenica} (provjereno ${olx.o.datum}).` },
  ],
}

export const poziv = {
  nad: 'Ponuda',
  naslov: 'Trebate tačnu cijenu?',
  opis: 'Opišite šta Vam treba. Poslat ćemo Vam ponudu s cijenom i rokom.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
}
