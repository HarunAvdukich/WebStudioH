// Stranice "Web stranica za <djelatnost>" (/web-stranice-za/<slug>), 11. 12. 2026.
// Svaka djelatnost ima svoj tekst, svoje pitanje i svoju skicu (boje i usluge iz skicaVrste.js),
// da stranice ne budu kopije sa drugim imenom. Stvaran rad navodimo samo gdje postoji
// (SmartTime za zakazivanje, mrt.ba za web shop); ostalo je skica i tako je označeno.

import { cijeneOd } from './gradovi.js'

export const putDjelatnosti = (d) => `/web-stranice-za/${d.slug}`

export const djelatnosti = [
  {
    slug: 'frizere-i-berbernice', vrsta: 'frizer', ime: 'frizere i berbernice', nominativ: 'Frizeri i berbernice', primjer: 'Frizerski salon Aida',
    uvod: 'Stranica na kojoj mušterija vidi usluge i cijene, izabere frizera i sama zakaže termin, a Vi ne morate dizati slušalicu usred šišanja.',
    kupci: 'Mušterija prvo traži „frizer u mom gradu“, otvori dvije ili tri stranice i ostaje na onoj na kojoj odmah vidi cijenu šišanja i slobodan termin. Ako mora zvati i čekati odgovor, često se javi drugom salonu. Zato je zakazivanje na samoj stranici važnije od lijepe naslovne slike.',
    ima: ['Cjenovnik usluga sa trajanjem, da mušterija zna koliko termin traje', 'Izbor frizera ili „prvi slobodan“', 'Zakazivanje termina bez poziva, i kad je salon zatvoren', 'Raspored na Vašem telefonu, bez dva termina u isto vrijeme', 'Galerija radova i recenzije sa Googlea'],
    rad: { naslov: 'Zakazivanje je već urađeno', tekst: 'Zakazivanje termina radimo i za druge: kupci SmartTimea sami biraju uslugu, dan i sat, a nudi im se samo slobodan termin. Isti princip prenosimo na salon.', put: '/radovi/smarttime', ime: 'Pogledajte SmartTime' },
    pitanja: [
      { q: 'Može li mušterija otkazati termin sama?', a: 'Može. U poruci sa potvrdom stoji link za otkazivanje, a kad otkaže, termin je opet slobodan na stranici.' },
      { q: 'Imam samo Instagram. Treba li mi stranica?', a: 'Instagram pokazuje radove, ali ne zakazuje termine i slabo se nalazi na Googleu. Stranica dodaje ono što nedostaje: cijene, termine i mjesto na mapi.' },
    ],
  },
  {
    slug: 'salone-ljepote', vrsta: 'ljepota', ime: 'salone ljepote', nominativ: 'Saloni ljepote', primjer: 'Studio ljepote Lejla',
    uvod: 'Stranica koja pokazuje usluge, cijene i radove, a mušterija može zakazati manikir, njegu lica ili masažu u bilo koje doba dana.',
    kupci: 'U salonu ljepote odluku često donosi povjerenje: kako izgleda prostor, ko radi i koliko košta. Mušterija koja ne nađe cijenu obično ne zove, nego nastavi tražiti. Dobra stranica odgovara na ta pitanja prije nego što ih mušterija postavi.',
    ima: ['Cjenovnik po uslugama, sa kratkim opisom šta je uključeno', 'Fotografije prostora i radova, optimizovane za telefon', 'Zakazivanje termina po usluzi i radnici', 'Poklon bonovi i paketi usluga, ako ih nudite', 'Mapa, radno vrijeme i Google recenzije na jednom mjestu'],
    rad: { naslov: 'Termini koji rade sami', tekst: 'Za radnje sa uslugama pravimo zakazivanje koje potvrdi termin i pošalje podsjetnik, pa je manje praznih termina i manje poziva.', put: '/zakazivanje', ime: 'Pogledajte zakazivanje' },
    pitanja: [
      { q: 'Mogu li sama mijenjati cijene i slike?', a: 'Možete. Tekst, cijene i slike mijenjate sami, a ako Vam to nije želja, javite nam i mi to odradimo.' },
      { q: 'Koliko slika treba da stranica izgleda dobro?', a: 'Dovoljno je desetak dobrih fotografija prostora i radova. Ako ih nemate, dogovorimo šta da snimite telefonom.' },
    ],
  },
  {
    slug: 'stomatologe', vrsta: 'stomatolog', ime: 'stomatologe', nominativ: 'Stomatolozi', primjer: 'Stomatološka ordinacija Dr. Haris',
    uvod: 'Stranica koja smiruje pacijenta: jasno šta radite, koliko otprilike košta i kako zakazati pregled bez čekanja na telefonu.',
    kupci: 'Pacijent koji traži stomatologa često je u neprilici ili ga je strah, pa traži mir i jasnoću. Gleda ko je doktor, šta se radi u ordinaciji, da li ima hitnih termina i šta se plaća. Stranica koja to kaže jasno štedi i Vama i pacijentu vrijeme.',
    ima: ['Spisak usluga sa kratkim objašnjenjem, bez medicinskog žargona', 'Predstavljanje doktora i tima, sa fotografijom', 'Zakazivanje pregleda i posebno hitnih slučajeva', 'Okviri cijena za česte usluge, ako ih želite objaviti', 'Lokacija, parking i radno vrijeme na vidnom mjestu'],
    rad: { naslov: 'Zakazivanje bez poziva', tekst: 'Pacijent bira uslugu i slobodan termin, a Vi dobijete obavijest. Isti način koristimo na SmartTimeu.', put: '/radovi/smarttime', ime: 'Pogledajte SmartTime' },
    pitanja: [
      { q: 'Smijemo li objaviti cijene usluga?', a: 'Smijete i često se isplati, makar kao okvir („od“ cijena). Pacijent koji unaprijed zna red veličine rjeđe odustaje nakon prvog poziva.' },
      { q: 'Kako se vode podaci pacijenata?', a: 'Na stranici prikupljamo samo ime i kontakt potreban za termin. Zdravstvene podatke ne tražimo kroz formu.' },
    ],
  },
  {
    slug: 'restorane', vrsta: 'restoran', ime: 'restorane i kafiće', nominativ: 'Restorani i kafići', primjer: 'Restoran Dolina',
    uvod: 'Stranica sa menijem, radnim vremenom i rezervacijom stola, da gost odluči još prije nego što dođe.',
    kupci: 'Gost najčešće traži „restoran blizu mene“ sa telefona, i to usput. Zanima ga meni, otvoreno li je sada i može li rezervisati. PDF meni koji se teško otvara na telefonu i fotografija bez radnog vremena šalju ga dalje, na prvi restoran koji je jasniji.',
    ima: ['Meni koji se čita na telefonu, a ne PDF slika', 'Meni dana koji mijenjate za minut', 'Rezervacija stola ili upit za veće grupe i proslave', 'Radno vrijeme, mapa i dugme za poziv', 'Fotografije jela i prostora, brze za učitavanje'],
    rad: { naslov: 'Meni i narudžba na telefonu', tekst: 'Web shop i katalog radimo za trgovine, a ista logika vrijedi za meni: sve što gost treba nalazi se u dva dodira.', put: '/radovi/mrt', ime: 'Pogledajte mrt.ba' },
    pitanja: [
      { q: 'Mogu li sam mijenjati meni dana?', a: 'Možete, kroz jednostavno uređivanje bez programiranja. Promjena traje koliko i objava na društvenoj mreži.' },
      { q: 'Treba li mi stranica ako imam Facebook stranicu?', a: 'Facebook je dobar za obavijesti, ali se loše pretražuje i ne daje meni, rezervaciju i mapu na jednom mjestu. Stranica popunjava tu prazninu.' },
    ],
  },
  {
    slug: 'trgovine', vrsta: 'radnja', ime: 'trgovine', nominativ: 'Trgovine', primjer: 'Trgovina Kovač',
    uvod: 'Web shop u kojem kupac nađe artikal, stavi ga u korpu i naruči, uz vezu sa OLX-om ako već prodajete tamo.',
    kupci: 'Kupac traži tačan artikal ili dio, a ne „trgovinu“. Ako stranica nema pretragu, filtere i cijenu, otvara sljedeću. Trgovinama koje već prodaju na OLX-u najveća muka je ista stvar unijeti na dva mjesta, pa veza između shopa i oglasa štedi sate rada.',
    ima: ['Katalog sa kategorijama, filterima i pretragom', 'Korpa koja radi na telefonu, sa pouzećem i uplatom na račun', 'Stranice za dostavu, povrat i reklamacije', 'OLX veza: promjena cijene u shopu ide na oglas', 'Uvoz kataloga od dobavljača, bez prepisivanja'],
    rad: { naslov: 'To već radimo', tekst: 'mrt.ba je web shop sa gotovo cijelim katalogom povezanim sa OLX-om, uvozom od dobavljača i B2B portalom. Svaka brojka na stranici studije ima datum.', put: '/radovi/mrt', ime: 'Pogledajte mrt.ba' },
    pitanja: [
      { q: 'Moram li ostaviti OLX da bih imao web shop?', a: 'Ne. Web shop i OLX rade zajedno: shop je izvor, a OLX oglasi se prate iz njega.' },
      { q: 'Koliko artikala shop može imati?', a: 'Od nekoliko desetina do više hiljada. Na mrt.ba je preko osam hiljada artikala, a uvozimo ih od dobavljača, ne unosimo ručno.' },
    ],
  },
  {
    slug: 'majstore', vrsta: 'usluge', ime: 'majstore i zanatlije', nominativ: 'Majstori i zanatlije', primjer: 'Majstorska radnja Novak',
    uvod: 'Stranica sa uslugama, slikama urađenih poslova i jednim jasnim dugmetom za upit, da Vas pozovu oni koji zaista trebaju majstora.',
    kupci: 'Kupac koji traži majstora vjeruje onome što vidi: slike urađenog posla, jasan opis usluga i broj telefona koji nije skriven. Ne treba mu veliki sajt, nego nešto što ga uvjeri da ste pouzdani. Mnogi dobri majstori nemaju stranicu, pa se prvi lijepo urađeni sajt u gradu odmah primijeti.',
    ima: ['Spisak usluga sa kratkim opisom i okvirom cijene', 'Galerija urađenih poslova, prije i poslije', 'Dugme za poziv i WhatsApp na svakom ekranu', 'Obrazac za upit, sa fotografijom problema', 'Google profil i mapa, da Vas nađu u svom gradu'],
    rad: { naslov: 'Dokaz prije obećanja', tekst: 'Na svakoj našoj stranici brojke imaju datum i izvor. Isti princip prenosimo i na Vašu stranicu: slike i podaci koje možete provjeriti.', put: '/radovi', ime: 'Pogledajte radove' },
    pitanja: [
      { q: 'Dovoljno li je da imam slike na Instagramu?', a: 'Slike su dobre, ali kupac traži i usluge, mapu i broj telefona na jednom mjestu. Stranica ih okupi, a slike možete uzeti sa Instagrama.' },
      { q: 'Kako me kupci nađu na Googleu?', a: 'Stranica sa jasnim uslugama i gradom, uz uređen Google profil, daje najbolju šansu. Postavimo osnove pretrage u okviru izrade.' },
    ],
  },
  {
    slug: 'autoskole', vrsta: 'autoskola', ime: 'autoškole', nominativ: 'Autoškole', primjer: 'Autoškola Sigurna vožnja',
    uvod: 'Stranica sa kategorijama, cijenom kursa i rasporedom upisa, na kojoj se kandidat može javiti odmah, bez dolaska u kancelariju.',
    kupci: 'Kandidat za vozača bira autoškolu po tri stvari: cijeni, rasporedu i povjerenju. Poredi dvije ili tri škole u gradu, najčešće sa telefona, i javlja se onoj koja odmah kaže koliko košta kurs i kada počinje nova grupa. Škola koja to krije, a ima samo broj telefona, ostaje bez upita.',
    ima: ['Kategorije (B, A, C...) sa cijenom i trajanjem kursa', 'Datumi početka novih grupa i broj slobodnih mjesta', 'Upis ili upit sa telefona, bez dolaska u kancelariju', 'Instruktori, vozni park i stopa prolaznosti, ako je želite objaviti', 'Mapa, radno vrijeme i dugme za WhatsApp'],
    rad: { naslov: 'Dokaz prije obećanja', tekst: 'Na našim stranicama brojke imaju datum i izvor. Isto vrijedi za Vašu: ako objavljujete prolaznost, stoji uz nju period na koji se odnosi.', put: '/radovi', ime: 'Pogledajte radove' },
    pitanja: [
      { q: 'Može li se upis raditi preko stranice?', a: 'Može upit sa podacima kandidata i željenom kategorijom. Plaćanje i potpisivanje ugovora ostaju u školi, kako i treba.' },
      { q: 'Kako se promijeni datum nove grupe?', a: 'Sami, za minut, bez programera. Datume i broj mjesta mijenjate kao obični tekst.' },
    ],
  },
  {
    slug: 'veterinare', vrsta: 'veterinar', ime: 'veterinare i pet shopove', nominativ: 'Veterinari i pet shopovi', primjer: 'Veterinarska ambulanta Šapa',
    uvod: 'Stranica sa uslugama, radnim vremenom i hitnim brojem, na kojoj vlasnik ljubimca zakaže pregled ili pronađe hranu koju traži.',
    kupci: 'Vlasnik ljubimca traži veterinara kad mu je životinja bolesna ili kad treba vakcinu, pa mu je najvažnije da odmah vidi radno vrijeme, hitni broj i da li prima nove pacijente. Pet shop gleda drugo: ima li hrane koju njegov ljubimac jede. Stranica odgovori na oba pitanja prije nego što neko stigne zvati.',
    ima: ['Usluge ambulante (pregled, vakcinacija, hirurgija) i okvirne cijene', 'Zakazivanje pregleda i posebno istaknut hitni broj', 'Katalog hrane i opreme, ako imate pet shop', 'Savjeti za vlasnike (vakcinacije, paraziti), koji dovode ljude sa Googlea', 'Radno vrijeme, lokacija i dežurstva na vidnom mjestu'],
    rad: { naslov: 'Katalog i termini', tekst: 'Web shop sa velikim katalogom radimo na mrt.ba, a termine po satima na SmartTimeu. Oba rješenja se mogu spojiti u jednu stranicu.', put: '/radovi/mrt', ime: 'Pogledajte mrt.ba' },
    pitanja: [
      { q: 'Može li pet shop imati web shop?', a: 'Može. Katalog sa filterima po životinji i vrsti hrane, korpa i plaćanje pouzećem. Artikle možemo uvesti iz Vašeg popisa.' },
      { q: 'Kako istaknuti hitne slučajeve?', a: 'Broj za hitne slučajeve i dežurstva stoji na vrhu svake stranice, uz dugme za poziv. Vlasnik u panici ne treba tražiti.' },
    ],
  },
  {
    slug: 'autoservise', vrsta: 'autoservis', ime: 'autoservise i vulkanizere', nominativ: 'Autoservisi i vulkanizeri', primjer: 'Autoservis Marić',
    uvod: 'Stranica na kojoj vlasnik vozila vidi šta radite, otprilike koliko košta i kako da zakaže servis ili promjenu guma, bez čekanja na telefonu.',
    kupci: 'Vozač traži „servis blizu mene“ obično kad je nešto puklo ili kad je sezona guma, pa mu treba odgovor odmah: radite li njegovu marku, kad ima termin i gdje ste. Servis koji nema stranicu ili ima samo broj telefona gubi te vozače jer ih prije nazove neko ko je jasniji. Termin za promjenu guma zna biti pun za par dana, pa zakazivanje na stranici rasterećuje telefon baš kad je najgušće.',
    ima: ['Spisak usluga (veliki i mali servis, dijagnostika, gume, klima) sa okvirom cijene', 'Zakazivanje termina za servis i promjenu guma, uz podsjetnik vozaču', 'Marke i vrste vozila koje radite, da pozivi budu pravi', 'Slike radionice i urađenih poslova', 'Mapa, radno vrijeme i dugme za poziv na svakom ekranu'],
    rad: { naslov: 'Termini koji se potvrde sami', tekst: 'Zakazivanje radimo za SmartTime: kupac bira uslugu, dan i sat, a nudi mu se samo slobodan termin. Isti princip radi za servisne i vulkanizerske termine.', put: '/zakazivanje', ime: 'Pogledajte zakazivanje' },
    pitanja: [
      { q: 'Može li vozač zakazati i prije sezone guma?', a: 'Može. Termini se otvore unaprijed za onoliko dana koliko Vi odredite, pa se najveća gužva rasporedi, umjesto da stigne u jednoj sedmici.' },
      { q: 'Moram li objaviti cijene?', a: 'Ne moraju sve. Okvirna cijena za česte usluge, na primjer promjenu guma i mali servis, smanji broj pozivâ koji završe samo pitanjem „koliko košta“.' },
    ],
  },
  {
    slug: 'autodijelove', vrsta: 'autodijelovi', ime: 'trgovine autodijelovima', nominativ: 'Trgovine autodijelovima', primjer: 'Autodijelovi Kovač',
    uvod: 'Web shop u kojem kupac nađe dio po marki, modelu i šifri, naruči ga i vidi da li je na stanju, uz vezu sa OLX-om ako već tamo prodajete.',
    kupci: 'Kupac autodijela ne traži „trgovinu“, nego tačan dio za svoje vozilo, često po šifri ili broju šasije. Ako stranica nema pretragu po marki, modelu i broju, a cijena i stanje ne stoje uz dio, nastavlja do sljedeće. Trgovcima koji prodaju na OLX-u najveća muka je isti dio unijeti na više mjesta i paziti da se ne proda dvaput.',
    ima: ['Pretraga po marki, modelu, godištu i kataloškom broju', 'Stranica dijela sa slikom, cijenom, stanjem i za koja vozila odgovara', 'Upit po broju šasije za dijelove koji nisu na stanju', 'OLX veza: cijena i stanje se prate iz shopa', 'Korpa sa pouzećem i uplatom na račun, prilagođena telefonu'],
    rad: { naslov: 'Katalog i OLX već radimo', tekst: 'mrt.ba je web shop sa više hiljada artikala i vezom sa OLX-om, pa promjena cijene u shopu ode na oglas. Isto vrijedi za trgovinu dijelovima.', put: '/olx', ime: 'Pogledajte snimak OLX veze' },
    pitanja: [
      { q: 'Mogu li u shop prenijeti artikle koje već imam na OLX-u?', a: 'U mnogim slučajevima mogu, ako se oglasi mogu pročitati sa Vašeg naloga. Prvo provjerimo koliko podataka (naslov, cijena, slike, atributi) možemo preuzeti, pa dogovorimo šta ide automatski.' },
      { q: 'Kako rješavate dijelove koje nemam na stanju?', a: 'Dio ostaje u katalogu sa dugmetom „pošaljite upit“, a kupac upiše marku, model i broj šasije. Upit stiže Vama na poruku, pa odgovorite sa cijenom i rokom.' },
    ],
  },
  {
    slug: 'klima-servise', vrsta: 'klima', ime: 'klima servise i grijanje', nominativ: 'Klima servisi i grijanje', primjer: 'Klima servis Terzić',
    uvod: 'Stranica koja pokazuje šta ugrađujete i servisirate, kako se dogovara posjeta i kome da se javi kupac kad mu hitno zatreba majstor.',
    kupci: 'Većina upita za klimu stigne u dva talasa: pred ljeto, kad svi žele ugradnju, i usred sezone, kad nešto ne hladi. Kupac traži majstora koji će doći, pa mu odgovara stranica koja kaže koje marke radite, šta ulazi u servis, koliko otprilike košta i koliko brzo se javljate. Ako to ne vidi, zove prvi broj koji nađe.',
    ima: ['Spisak usluga: ugradnja, servis, čišćenje, popravka, grijanje', 'Okvirna cijena ugradnje i servisa, bez iznenađenja', 'Forma za upit sa mjestom, vrstom uređaja i slikom natpisne pločice', 'Područje na kojem radite i brz telefonski kontakt', 'Slike ugrađenih uređaja i recenzije kupaca'],
    rad: { naslov: 'Dokaz prije obećanja', tekst: 'Na našim stranicama brojke imaju datum i izvor. Isto prenosimo na majstorsku stranicu: slike i podaci koje kupac može provjeriti.', put: '/radovi', ime: 'Pogledajte radove' },
    pitanja: [
      { q: 'Treba li mi stranica ako me kupci nađu preko preporuke?', a: 'Preporuka je najbolji put, ali ljudi je provjere prije poziva. Stranica sa uslugama i brojem koji se može pozvati dodirom pretvori preporuku u poziv.' },
      { q: 'Mogu li primati upite i van radnog vremena?', a: 'Možete. Forma sakupi marku uređaja, mjesto i opis kvara, pa ujutro znate ko čeka i s čime, umjesto da slušate propuštene pozive.' },
    ],
  },
  {
    slug: 'odjecu-i-obucu', vrsta: 'odjeca', ime: 'trgovine odjećom i obućom', nominativ: 'Trgovine odjećom i obućom', primjer: 'Butik Lana',
    uvod: 'Web shop u kojem kupac vidi veličine na stanju, izabere boju, stavi u korpu i naruči s telefona, bez dopisivanja o svakom komadu.',
    kupci: 'Kupac odjeće i obuće odlučuje očima i veličinom. Ako ne vidi dobre slike i da li ima njegov broj, ne kupuje, a ako mora pitati u poruci, često odustane. Trgovinama koje danas prodaju preko Instagrama i Vibera najviše vremena odlazi na odgovaranje na isto pitanje o veličini i cijeni.',
    ima: ['Katalog sa filterima po veličini, boji, marki i cijeni', 'Stranica artikla sa više slika i stanjem po veličini', 'Korpa i narudžba sa pouzećem, prilagođena telefonu', 'Obavijest o narudžbi na Vaš telefon', 'Stranice za dostavu, zamjenu i povrat sa Vašim uslovima'],
    rad: { naslov: 'Korpa i narudžba već rade', tekst: 'mrt.ba je web shop sa korpom, pouzećem i narudžbama na telefonu. Za odjeću dodajemo veličine i boje, a ostalo je isti tok.', put: '/radovi/mrt', ime: 'Pogledajte mrt.ba' },
    pitanja: [
      { q: 'Mogu li pratiti zalihu po veličinama?', a: 'Možete. Svaka veličina ima svoje stanje, pa kupac vidi samo ono što zaista imate, a prodan komad nestaje iz ponude.' },
      { q: 'Treba li mi shop ako već prodajem preko Instagrama?', a: 'Instagram je dobar za pokazati kolekciju, ali slabo prima narudžbe i ne pamti ko je šta pitao. Shop uzima narudžbu, a Instagram ostaje izlog koji vodi na njega.' },
    ],
  },
  {
    slug: 'pekare', vrsta: 'pekara', ime: 'pekare i poslastičarnice', nominativ: 'Pekare i poslastičarnice', primjer: 'Poslastičarnica Dunja',
    uvod: 'Stranica sa ponudom, cijenama i narudžbom torti i peciva za unaprijed, da kupac ne mora zvati i pitati šta imate i do kad.',
    kupci: 'Kupac slatkiša traži tačno dvije stvari: šta imate i može li naručiti za datum. Torta za rođendan ili pecivo za slavlje naručuje se dan ili dva ranije, najčešće s telefona i često uvečer, kad Vi ne podižete slušalicu. Stranica koja pokaže ponudu sa cijenama i dopusti narudžbu bez poziva spašava te narudžbe.',
    ima: ['Ponuda sa slikama i cijenama po komadu ili kilogramu', 'Forma za narudžbu torte: datum, broj osoba, okus, poruka', 'Radno vrijeme i meni dana, koji mijenjate za minut', 'Mapa i dugme za poziv na svakom ekranu', 'Galerija torti i fotografije proizvodnje'],
    rad: { naslov: 'Narudžba bez zvanja', tekst: 'Isti tok koristimo na web shopu mrt.ba: kupac izabere, ostavi podatke i narudžba stiže Vama. Za pekaru je to forma za narudžbu torte ili većih količina.', put: '/radovi/mrt', ime: 'Pogledajte mrt.ba' },
    pitanja: [
      { q: 'Mogu li primati narudžbe samo za određene dane?', a: 'Možete. Datumi koje ne primate se zatvore, pa kupac ne naruči tortu za dan kad ne radite.' },
      { q: 'Treba li mi cijeli web shop?', a: 'Ne mora. Za mnoge pekare dovoljna je stranica sa ponudom i formom za narudžbu, a shop sa plaćanjem dodamo kasnije, ako Vam zatreba.' },
    ],
  },
  {
    slug: 'prijevoz-i-selidbe', vrsta: 'selidbe', ime: 'prijevoz i selidbe', nominativ: 'Prijevoz i selidbe', primjer: 'Selidbe Hodžić',
    uvod: 'Stranica na kojoj kupac opiše posao, pošalje slike i dobije procjenu, a Vi vidite sve što Vam treba prije prvog poziva.',
    kupci: 'Kupac selidbe ili prijevoza želi okvirnu cijenu i sigurnost da će firma doći na dogovoreni dan. Zove više firmi, a odgovora onoj koja odmah pita pravo: odakle, kuda, koliko stvari i koji sprat. Forma koja to skupi prije poziva štedi Vam telefoniranje i daje kupcu osjećaj da je upit shvaćen ozbiljno.',
    ima: ['Forma za procjenu: adresa polaska i dolaska, spratovi, obim stvari', 'Slanje fotografija stvari za tačniju ponudu', 'Opis usluga: selidbe, prijevoz, montaža, pakovanje', 'Područje rada i vozila kojima raspolažete', 'Recenzije kupaca i broj telefona koji se zove dodirom'],
    rad: { naslov: 'Upit koji stiže potpun', tekst: 'Na ovoj i drugim stranicama forma šalje upit direktno na mail i poruku, sa svim poljima koja Vam trebaju za procjenu.', put: '/kontakt', ime: 'Pogledajte kako izgleda upit' },
    pitanja: [
      { q: 'Mogu li dati cijenu na stranici?', a: 'Možete dati okvir, na primjer početnu cijenu po satu ili po vrsti selidbe. Tačna ponuda ide nakon forme, kad znate obim posla.' },
      { q: 'Kako se vodi kalendar zauzetosti?', a: 'Možemo dodati kalendar sa zauzetim danima, da kupac odmah vidi kad ste slobodni. Ako Vam to ne treba, dovoljna je forma sa željenim datumom.' },
    ],
  },
]

export const opisDjelatnosti = (d) => `Besplatna skica web stranice za ${d.ime} iz BiH, prije nego išta platite. Web stranica ${cijeneOd.stranica}. Hunar.`
export const naslovDjelatnosti = (d) => `Web stranica za ${d.ime} · Hunar`
