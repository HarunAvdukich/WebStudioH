// Tekst stranice /ai-asistent: AI asistent na stranici i automatizacije posla. Samo na bosanskom
// (kao /zakazivanje i /olx). Kao urađeno se predstavlja samo ono što radi na mrt.ba
// (src/content/radovi/mrt.md). Brojke su iz src/brojke.js i src/dodaci.js.
// Ne obećava se broj klijenata ni prodaje: garantuje se samo ono što je u našim rukama.

import {
  ASISTENT, ASISTENT_MJESECNO, ASISTENT_PITANJA, ASISTENT_SHOP, ASISTENT_SHOP_MJESECNO,
  ASISTENT_KANALI, ASISTENT_KANALI_MJESECNO, ASISTENT_PITANJA_VECI,
  AUTOMATIZACIJA, AUTOMATIZACIJA_AI, AUTOMATIZACIJA_NAPREDNA, TABLA, olxVeza,
} from '../dodaci.js'
import { katalogMrt, oglasiMrt } from '../brojke.js'
import { PRVA } from '../placanje.js'
import { formatBroj } from '../lib/pokreti/racun.js'

const katalog = katalogMrt('bs')
const olx = oglasiMrt('bs')
const broj = (n) => formatBroj(n, 'bs')
const jednostavna = `od ${broj(AUTOMATIZACIJA)} KM`
const pametna = `od ${broj(AUTOMATIZACIJA_AI)} KM`
const napredna = `od ${broj(AUTOMATIZACIJA_NAPREDNA)} KM`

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
    'Odgovara na bosanskom, danju i noću, na stranici, a po želji i na WhatsAppu, Instagramu i Facebooku',
    'Predlaže artikle koji stvarno postoje u Vašem katalogu',
    'Narudžbe i reklamacije odmah predaje čovjeku',
    'Vi vidite šta su kupci pitali i ispravite odgovor, pa ga sljedeći put zna',
    'Kupcu kaže da ne šalje lične podatke, a e-mail i telefon se uklanjaju prije nego pitanje ode AI modelu',
  ],
}

const posao = (naslov, opis, cijena) => ({ naslov, opis, cijena })

export const automatizacije = {
  naslov: 'Posao koji se radi sam.',
  uvod: 'Ono što danas prekucavate, kopirate, pišete ispočetka ili zaboravite, može ići brže ili samo.',
  grupe: [
    {
      ime: 'Poruke i upiti',
      lista: [
        posao('Poruke se odgovaraju same', 'Na WhatsAppu, Instagramu i Facebooku AI odmah odgovara po Vašim cijenama i pravilima, a kad nije siguran, razgovor preda Vama.', `od ${broj(ASISTENT_KANALI)} KM`),
        posao('Priprema odgovora za Viber i mail', 'AI napiše odgovor, a Vi ga pogledate i pošaljete.', pametna),
        posao('Upit odmah na telefon', 'Poruka sa stranice stiže Vama na mail i telefon, a kupac dobije potvrdu.', jednostavna),
        posao('Odgovor na komentare', 'Na pitanje ispod objave stigne odgovor i privatna poruka sa cijenom.', pametna),
        posao('Spisak upita i praćenje', 'Svaki upit se zapiše sa izvorom i stanjem, a neodgovoreni Vas podsjete.', pametna),
        posao('Javljanje poslije ponude', 'Kad kupac ne odgovori na ponudu, ode kratka poruka u dogovorenom roku.', pametna),
        posao('Glasovni asistent na telefonu', 'Prima poziv kad ne možete i zapiše šta kupac treba.', napredna),
      ],
    },
    {
      ime: 'Narudžbe i brza pošta',
      lista: [
        posao('Pošiljka iz narudžbe', 'Adresnica i preuzimanje se prijave bez prekucavanja, kod brze pošte koja to podržava.', napredna),
        posao('Kupac prati paket', 'Dobije broj pošiljke i odgovor na "gdje je moj paket" bez Vašeg poziva.', pametna),
        posao('Zapele i vraćene pošiljke', 'Kad paket stoji ili se vraća, Vi dobijete upozorenje, a kupac poruku.', pametna),
        posao('Provjera otkupnine', 'Šta je kurir naplatio uporedi se sa onim što Vam je uplatio.', pametna),
        posao('Potvrda narudžbe', 'Kupac potvrdi narudžbu i adresu prije slanja, pa manje paketa dođe nazad.', jednostavna),
      ],
    },
    {
      ime: 'Web shop i oglasi',
      lista: [
        posao('OLX oglasi iz web shopa', 'Cijenu promijenite jednom, a oglas se ažurira sam.', olxVeza.bs),
        posao('Uvoz od dobavljača', 'Artikli, cijene i zalihe stižu od dobavljača, bez ručnog prekucavanja.', napredna),
        posao('Ananas i Google ponuda', 'Trgovina sama priprema artikle, cijene i zalihu za Ananas i Google.', pametna),
        posao('Opisi i slike artikala', 'Iz naziva i osobina nastane opis, a slike se urede za shop i OLX.', pametna),
        posao('Napuštena korpa', 'Kupac koji nije dovršio narudžbu dobije podsjetnik, uz njegov pristanak.', jednostavna),
        posao('Javi kad stigne', 'Kupac ostavi broj i dobije poruku kad artikal opet bude na stanju.', jednostavna),
        posao('Akcije po datumu', 'Akcijska cijena počne i završi sama, na vrijeme.', jednostavna),
        posao('Praćenje cijena', 'Cijene izabranih artikala kod drugih prodavaca stižu u jednoj tabeli.', napredna),
      ],
    },
    {
      ime: 'Zalihe i nabavka',
      lista: [
        posao('Upozorenje da roba nestaje', 'Stigne poruka prije nego artikla ponestane.', jednostavna),
        posao('Narudžba dobavljaču', 'Od onoga što nestaje nastane narudžba, a Vi je potvrdite.', pametna),
        posao('Jedna zaliha svuda', 'Prodaja u radnji, shopu i na OLX-u skida istu zalihu, ako program to dopušta.', napredna),
      ],
    },
    {
      ime: 'Papiri i novac',
      lista: [
        posao('Ponude i predračuni iz upita', 'Iz upita i cjenovnika nastane PDF ponuda, koju pregledate prije slanja.', pametna),
        posao('Računi iz narudžbe', 'Narudžba se prenese u Vaš program za račune.', napredna),
        posao('Čitanje računa i otpremnica', 'Od slike ili PDF-a nastane unos, bez prekucavanja.', napredna),
        posao('Praćenje uplata i opomene', 'Vidite ko kasni, a ljubazan podsjetnik ode sam.', pametna),
        posao('Povezivanje programa', 'Narudžbe, zalihe i kupci prelaze iz jednog programa u drugi.', napredna),
        posao('Izvještaj na telefon', 'Svake sedmice stigne pregled: upiti, narudžbe i šta čeka na Vas.', pametna),
      ],
    },
    {
      ime: 'Termini, servis i radnici',
      lista: [
        posao('Podsjetnik za termin', 'Klijent dan ranije dobije poruku, pa manje termina ostane prazno.', jednostavna),
        posao('Servisni nalog', 'Nalog se otvori iz poruke, a kupac dobije javljanje kad je gotovo.', pametna),
        posao('Redovni servis i garancija', 'Kupac na vrijeme dobije poziv na servis ili kontrolu.', jednostavna),
        posao('Asistent za radnike', 'Radnik pita, a odgovor dobije iz Vaših cjenovnika i uputa.', napredna),
        posao('Zadaci i sati radnika', 'Zadatak stigne radniku na telefon, a sati se upišu uz njega.', pametna),
      ],
    },
    {
      ime: 'Marketing i recenzije',
      lista: [
        posao('Molba za recenziju', 'Poslije posla kupac dobije link i ostavi ocjenu na Googleu.', jednostavna),
        posao('Odgovori na recenzije', 'Za svaku Google recenziju pripremi se odgovor, a Vi ga objavite.', jednostavna),
        posao('Objave za Facebook i Instagram', 'Od slike i dvije rečenice nastane objava, a Vi je odobrite.', pametna),
        posao('Poruke starim kupcima', 'Kupci koji su pristali dobiju novu ponudu u pravo vrijeme.', pametna),
        posao('Pregled reklama', 'Koliko je reklama koštala i koliko je upita donijela, u jednoj poruci.', pametna),
      ],
    },
  ],
  drugo: 'Imate posao koji ponavljate svaki dan, a nije na spisku? Opišite ga, pa kažemo da li se može i koliko košta.',
}

// Kontrolna tabla: jedan ekran iz kojeg se vodi posao. Brojke u ilustraciji su izmišljene.
export const tabla = {
  naslov: ['Sav posao', 'na jednom ekranu.'],
  uvod: 'Kontrolna tabla s AI: poruke, narudžbe, pošiljke, uplate i termini na jednom mjestu, na računaru i telefonu.',
  koraci: [
    { b: 'Sve stiže na jedno mjesto.', s: 'Ne otvarate pet aplikacija i ne prekucavate iz jedne u drugu.' },
    { b: 'Rutina se radi sama.', s: 'Odgovori, adresnice, podsjetnici i opomene idu po pravilima koja Vi odredite.' },
    { b: 'Vi odlučujete.', s: 'Vidite šta čeka na Vas, a AI-u napišete šta da pripremi.' },
  ],
  cijena: `od ${broj(TABLA)} KM`,
  uz: 'Tačan iznos zavisi od toga šta povezujemo, i stoji u ponudi.',
  dugme: 'Želim ovo za svoju firmu',
  poruka: 'Zdravo, zanima me kontrolna tabla za firmu. Bavim se: ',
  ime: 'Vaša firma',
  dan: 'Danas',
  redovi: [
    { ime: 'Poruke', stanje: '14 odgovorenih', ceka: '2 čekaju Vas' },
    { ime: 'Narudžbe', stanje: '6 novih, adresnice spremne' },
    { ime: 'Pošiljke', stanje: '11 na putu', ceka: '1 se vraća' },
    { ime: 'Uplate', stanje: 'otkupnina provjerena', ceka: '3 računa kasne' },
    { ime: 'Termini', stanje: '5 sutra, podsjetnici poslani' },
  ],
  pitajte: 'Pitajte AI',
  razgovori: [
    { p: 'Šta me čeka danas?', o: 'Dvije poruke traže Vaš odgovor, jedan paket se vraća i tri računa kasne. Da krenemo od paketa?' },
    { p: 'Pošalji opomene', o: 'Pripremio sam tri kratke i ljubazne poruke. Pogledajte ih i potvrdite slanje.' },
    { p: 'Šta nam nestaje?', o: 'Tri artikla su pri kraju. Narudžba dobavljaču je spremna za Vašu potvrdu.' },
  ],
  napomena: 'Ilustracija sa izmišljenim podacima.',
}

export const garancije = {
  naslov: 'Šta Vam garantujemo.',
  lista: [
    { naslov: 'Isprobate ga prije plaćanja', opis: `Asistenta vidite sa svojim podacima na probnom linku. Prvih ${PRVA}% plaćate tek onda.` },
    { naslov: 'Mjesečni trošak znate unaprijed', opis: 'Mjesečni iznos i broj pitanja koji pokriva stoje u ponudi. Za više se prvo dogovorimo, bez računa iznenađenja.' },
    { naslov: 'Bez vezivanja', opis: 'Asistenta ugasite kad želite. Stranica nastavlja raditi kao i prije.' },
  ],
}

export const cijene = {
  naslov: 'Koliko košta.',
  grupe: [
    {
      ime: 'AI asistent',
      lista: [
        { ime: 'Na stranici', cijena: `od ${broj(ASISTENT)} KM`, uz: `+ ${ASISTENT_MJESECNO} KM mjesečno`, opis: `Odgovara iz Vašeg cjenovnika, usluga i čestih pitanja, do ${broj(ASISTENT_PITANJA)} pitanja mjesečno.` },
        { ime: 'Za web shop', cijena: `od ${broj(ASISTENT_SHOP)} KM`, uz: `+ ${ASISTENT_SHOP_MJESECNO} KM mjesečno`, opis: `Zna Vaš katalog i zalihu i predlaže artikle, do ${broj(ASISTENT_PITANJA_VECI)} pitanja mjesečno. Ovako radi na mrt.ba.` },
        { ime: 'Na porukama', cijena: `od ${broj(ASISTENT_KANALI)} KM`, uz: `+ ${ASISTENT_KANALI_MJESECNO} KM mjesečno`, opis: `Stranica, WhatsApp, Instagram i Facebook, uz predaju razgovora čovjeku, do ${broj(ASISTENT_PITANJA_VECI)} pitanja mjesečno.` },
      ],
    },
    {
      ime: 'Automatizacije',
      lista: [
        { ime: 'Jednostavna', cijena: jednostavna, uz: 'po zadatku', opis: 'Jedan jasan posao: poruka, podsjetnik ili obavijest.' },
        { ime: 'Sa AI', cijena: pametna, uz: 'po zadatku', opis: 'AI čita, piše ili razvrstava, a Vi potvrđujete.' },
        { ime: 'Napredna', cijena: napredna, uz: 'po procesu', opis: 'Više programa i koraka povezanih u jedan tok.' },
      ],
    },
  ],
  napomena: 'Tačan iznos i mjesečni trošak, ako ga ima, stoje u ponudi prije nego počnemo. Poruke koje Meta naplaćuje na WhatsAppu plaćaju se posebno.',
}

export const pitanja = {
  naslov: 'Česta pitanja.',
  lista: [
    { p: 'Radi li asistent na mojoj stranici?', o: 'Na web shopu na WooCommerceu imamo gotovo rješenje, isto kao na mrt.ba. Za drugu stranicu ga pravimo posebno, a prvo ga vidite na probnom linku.' },
    { p: 'Može li odgovarati i na WhatsAppu?', o: 'Da, preko službenog WhatsApp Business API-ja, a razgovor u svakom trenutku može preuzeti čovjek. Meta daje 1.000 poruka mjesečno besplatno po broju, a preko toga naplaćuje posebno (Meta cjenovnik, provjereno 30. 12. 2026).' },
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
