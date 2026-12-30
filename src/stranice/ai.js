// Tekst stranice /ai-asistent: AI asistent na stranici i automatizacije posla. Samo na bosanskom
// (kao /zakazivanje i /olx). Kao urađeno se predstavlja samo ono što radi na mrt.ba
// (src/content/radovi/mrt.md); ostalo je "po dogovoru". Brojke su iz src/brojke.js i src/dodaci.js.
// Ne obećava se broj klijenata ni prodaje: garantuje se samo ono što je u našim rukama.

import {
  ASISTENT, ASISTENT_MJESECNO, ASISTENT_PITANJA, ASISTENT_SHOP, ASISTENT_SHOP_MJESECNO,
  ASISTENT_KANALI, ASISTENT_KANALI_MJESECNO, ASISTENT_PITANJA_VECI,
  AUTOMATIZACIJA, AUTOMATIZACIJA_AI, AUTOMATIZACIJA_NAPREDNA, olxVeza,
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

// `radi` = već radi na mrt.ba; ostalo pravimo po dogovoru i ne predstavljamo kao urađeno.
const radi = (naslov, opis, cijena) => ({ naslov, opis, cijena, radi: true })
const dogovor = (naslov, opis, cijena) => ({ naslov, opis, cijena, radi: false })

export const automatizacije = {
  naslov: 'Posao koji se radi sam.',
  uvod: 'Ono što danas prekucavate, kopirate, pišete ispočetka ili zaboravite, može ići brže ili samo.',
  radiOznaka: 'Radi na mrt.ba',
  dogovorOznaka: 'Po dogovoru',
  grupe: [
    {
      ime: 'Upiti i kupci',
      lista: [
        dogovor('Upit odmah na telefon', 'Poruka sa stranice stiže Vama na mail i telefon, a kupac dobije potvrdu da ste je primili.', jednostavna),
        dogovor('Odgovori na poruke kupaca', 'Za poruku sa WhatsAppa, Vibera ili maila AI pripremi odgovor po Vašim cijenama i pravilima. Vi ga pogledate i pošaljete.', pametna),
        dogovor('Spisak upita i praćenje', 'Svaki upit se zapiše sa izvorom i stanjem, a za one na koje niste odgovorili stigne podsjetnik.', pametna),
        dogovor('Javljanje poslije ponude', 'Kad kupac ne odgovori na ponudu, pripremi se kratka poruka u dogovorenom roku.', pametna),
        dogovor('Glasovni asistent na telefonu', 'Prima poziv kad ne možete i zapiše šta kupac treba. Prije dogovora ga čujete na probi.', napredna),
      ],
    },
    {
      ime: 'Web shop i prodaja',
      lista: [
        radi('OLX oglasi iz web shopa', 'Cijenu promijenite jednom, a oglas se ažurira sam.', olxVeza.bs),
        radi('Uvoz od dobavljača', 'Artikli, cijene i zalihe stižu od dobavljača, bez ručnog prekucavanja.', napredna),
        radi('Feed za Ananas', 'Trgovina sama priprema artikle, cijene i zalihu za Ananas.', pametna),
        radi('Uređivanje sadržaja uz AI', 'Opise i tekstove sređujete kroz Claude ili ChatGPT, bez pristupa narudžbama i kupcima.', jednostavna),
        dogovor('Opisi artikala i oglasa', 'Iz naziva i osobina nastane opis za web shop i OLX.', pametna),
        dogovor('Napuštena korpa', 'Kupac koji nije dovršio narudžbu dobije podsjetnik, uz njegov pristanak.', jednostavna),
        dogovor('Praćenje cijena', 'Cijene izabranih artikala kod drugih prodavaca stižu Vam u jednoj tabeli.', napredna),
      ],
    },
    {
      ime: 'Papiri i vođenje posla',
      lista: [
        dogovor('Ponude i predračuni iz upita', 'Iz upita i cjenovnika nastane PDF ponuda, koju pregledate prije slanja.', pametna),
        dogovor('Čitanje računa i otpremnica', 'Od slike ili PDF-a nastane tabela ili unos u Vaš program, bez prekucavanja.', napredna),
        dogovor('Povezivanje programa', 'Narudžbe, zalihe i kupci prelaze iz jednog programa u drugi, ako program to dopušta.', napredna),
        dogovor('Izvještaj na telefon', 'Svake sedmice stigne kratak pregled: upiti, narudžbe i šta čeka na Vas.', pametna),
        dogovor('Asistent za radnike', 'Radnik pita, a odgovor dobije iz Vaših cjenovnika i uputa.', napredna),
      ],
    },
    {
      ime: 'Termini, recenzije i objave',
      lista: [
        dogovor('Podsjetnik za termin', 'Klijent dan ranije dobije poruku, pa manje termina ostane prazno.', jednostavna),
        dogovor('Molba za recenziju', 'Poslije posla kupac dobije link i ostavi ocjenu na Googleu.', jednostavna),
        dogovor('Odgovori na recenzije', 'Za svaku Google recenziju pripremi se odgovor, a Vi ga objavite.', jednostavna),
        dogovor('Objave za Facebook i Instagram', 'Od slike i dvije rečenice nastane objava, a Vi je odobrite.', pametna),
      ],
    },
  ],
  drugo: 'Imate posao koji ponavljate svaki dan, a nije na spisku? Opišite ga, pa kažemo da li se može i koliko košta.',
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
    { p: 'Radi li asistent na mojoj stranici?', o: 'Na web shopu na WooCommerceu imamo gotovo rješenje, isto kao na mrt.ba. Za drugu stranicu ga pravimo po dogovoru, a prvo ga vidite na probnom linku.' },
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
