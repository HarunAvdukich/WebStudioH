// Jedini izvor za skice po djelatnosti. Iz njega crtaju:
//   - kartica skice na početnoj i na /web-stranice-za/* (SkicaUzivo.jsx)
//   - izbor djelatnosti na /skica (src/stranice/skica.js)
//   - puni šablon public/demoskica.html, preko public/demoskica-vrste.js
// Poslije izmjene pokrenuti `node scripts/skica-vrste.mjs` (radi ga i build); test pazi da je isto.
// Usluge i cijene su primjer i tako piše na šablonu. Bez tvrdnji o stvarnoj firmi.
//
// paleta: boje stranice. `ak` je boja dugmeta, `akTekst` tekst na njemu.
// pismo: 'serif' (Fraunces) ili 'sans' (Archivo) za naslove.
// akcija: zakazivanje, rezervacija, narudzba ili upit (šta posjetilac može uraditi na skici).
// pitanje i izborNaziv su za upit, a napomena za narudžbu (tekst u poljima forme).

const RADNIM = (od, dd, subOd, subDo) => [
  ['Ponedjeljak do petak', od, dd],
  ['Subota', subOd, subDo],
  ['Nedjelja', null, null],
]

export const skicaVrste = [
  {
    id: 'frizer', ime: 'Frizer', izbor: 'Frizer, berbernica', oznaka: 'Frizerski salon', akcija: 'zakazivanje', dugme: 'Zakažite termin', pismo: 'serif',
    paleta: { bg: '#F4F1EA', pov: '#FFFFFF', pov2: '#EFEBE2', fg: '#1B1A17', tiho: '#625E55', linija: '#DFD9CC', ak: '#A8322A', akTekst: '#FFFFFF' },
    naslov: 'Vaš termin, bez čekanja na odgovor.',
    uvod: 'Izaberite uslugu i slobodan termin. Potvrda stiže odmah, a dan prije Vas podsjetimo porukom.',
    uslugeNaslov: 'Usluge i cijene', uslugeUvod: 'Cijene su jasne prije nego što sjednete u stolicu.',
    usluge: [
      ['Muško šišanje', 15, '30 min'],
      ['Šišanje i brada', 22, '45 min'],
      ['Žensko šišanje i feniranje', 30, '60 min'],
      ['Feniranje', 15, '30 min'],
      ['Bojenje', 'od 50 KM', '90 min'],
      ['Pramenovi', 'od 70 KM', '120 min'],
    ],
    sati: RADNIM('09:00', '20:00', '09:00', '15:00'),
    prednosti: [
      ['Termin u tri klika', 'Usluga, dan i sat. Bez dopisivanja i bez čekanja da se javimo.'],
      ['Podsjetnik dan prije', 'Poruka stiže dan prije termina, pa ga ne zaboravite.'],
      ['Cijene unaprijed', 'Znate koliko košta prije nego što dođete.'],
    ],
  },
  {
    id: 'ljepota', ime: 'Salon ljepote', kratko: 'Salon', izbor: 'Kozmetički salon', oznaka: 'Salon ljepote', akcija: 'zakazivanje', dugme: 'Zakažite tretman', pismo: 'serif',
    paleta: { bg: '#FBF5F2', pov: '#FFFFFF', pov2: '#F5EAE5', fg: '#2B1F1D', tiho: '#74625E', linija: '#EBDAD3', ak: '#A45A63', akTekst: '#FFFFFF' },
    naslov: 'Njega koja se vidi. Termin za par klikova.',
    uvod: 'Pogledajte tretmane i cijene, pa izaberite termin koji Vam odgovara. Potvrda stiže odmah.',
    uslugeNaslov: 'Tretmani i cijene', uslugeUvod: 'Svaki tretman sa trajanjem i cijenom, bez iznenađenja.',
    usluge: [
      ['Nadogradnja trepavica 1:1', 60, '120 min'],
      ['Volumen trepavica', 75, '150 min'],
      ['Korekcija trepavica', 40, '75 min'],
      ['Lash lift', 45, '60 min'],
      ['Laminacija obrva', 35, '45 min'],
      ['Gel lak', 30, '60 min'],
    ],
    sati: RADNIM('09:00', '19:00', '09:00', '14:00'),
    prednosti: [
      ['Slobodni termini uživo', 'Vidite šta je slobodno i zakažete sami, i kad je salon zatvoren.'],
      ['Podsjetnik dan prije', 'Poruka stiže dan prije, pa termin ne propadne.'],
      ['Tretmani sa cijenom', 'Trajanje i cijena svakog tretmana su na jednom mjestu.'],
    ],
  },
  {
    id: 'stomatolog', ime: 'Stomatolog', izbor: 'Stomatolog, ordinacija', oznaka: 'Stomatološka ordinacija', akcija: 'zakazivanje', dugme: 'Zakažite pregled', pismo: 'sans',
    paleta: { bg: '#F2F7F8', pov: '#FFFFFF', pov2: '#E6F0F2', fg: '#0E2A32', tiho: '#4F656C', linija: '#D3E2E6', ak: '#0D7383', akTekst: '#FFFFFF' },
    naslov: 'Zdrav osmijeh, bez dugog čekanja.',
    uvod: 'Pregled zakažite online, u terminu koji Vam odgovara. Okvirne cijene usluga su jasne prije dolaska.',
    uslugeNaslov: 'Usluge i okvirne cijene', uslugeUvod: 'Tačna cijena se dogovara poslije pregleda.',
    usluge: [
      ['Pregled i savjet', 20, '20 min'],
      ['Čišćenje kamenca', 40, '40 min'],
      ['Plomba (kompozit)', 'od 50 KM', '45 min'],
      ['Liječenje kanala', 'od 120 KM', '60 min'],
      ['Izbjeljivanje', 250, '90 min'],
      ['Vađenje zuba', 'od 40 KM', '30 min'],
    ],
    sati: RADNIM('08:00', '20:00', '08:00', '14:00'),
    prednosti: [
      ['Termin bez telefona', 'Zahtjev za pregled pošaljete u bilo koje doba dana.'],
      ['Podsjetnik dan prije', 'Poruka stiže dan prije pregleda.'],
      ['Jasne cijene', 'Okvirne cijene usluga su na sajtu, prije dolaska.'],
    ],
  },
  {
    id: 'restoran', ime: 'Restoran', izbor: 'Restoran, kafić', oznaka: 'Restoran', akcija: 'rezervacija', dugme: 'Rezervišite sto', pismo: 'serif',
    paleta: { tamna: true, bg: '#15110D', pov: '#1E1914', pov2: '#262019', fg: '#F3E9DA', tiho: '#B3A58F', linija: '#3A3128', ak: '#E2A354', akTekst: '#1A130B' },
    naslov: 'Sto je spreman kad Vi stignete.',
    uvod: 'Pogledajte meni i rezervišite sto za par sekundi, za dvoje ili za cijelo društvo.',
    uslugeNaslov: 'Iz menija', uslugeUvod: 'Izdvojeno iz menija, sa cijenama.',
    usluge: [
      ['Ćevapi (10 kom.)', 12, 'sa lepinjom i lukom'],
      ['Mješano meso za dvoje', 38, 'prilog po izboru'],
      ['Teleća čorba', 6, 'domaća'],
      ['Pileći file na žaru', 16, 'sa povrćem'],
      ['Sezonska salata', 7, 'velika'],
      ['Tufahija', 5, 'domaći kolač'],
    ],
    sati: [['Ponedjeljak do četvrtak', '08:00', '23:00'], ['Petak i subota', '08:00', '24:00'], ['Nedjelja', '10:00', '22:00']],
    prednosti: [
      ['Rezervacija u par klikova', 'Datum, sat i broj osoba. Potvrda stiže odmah.'],
      ['Meni na telefonu', 'Jela i cijene pogledate prije nego što dođete.'],
      ['Lako za proslave', 'Za veće društvo ostavite napomenu uz rezervaciju.'],
    ],
  },
  {
    id: 'radnja', ime: 'Trgovina', izbor: 'Radnja, web trgovina', oznaka: 'Trgovina', akcija: 'narudzba', dugme: 'Naručite', pismo: 'sans',
    paleta: { bg: '#F5F3EE', pov: '#FFFFFF', pov2: '#ECE9E1', fg: '#18191A', tiho: '#5E6062', linija: '#DCD8CE', ak: '#2D5C4E', akTekst: '#FFFFFF' },
    naslov: 'Pogledajte ponudu, naručite porukom.',
    uvod: 'Izdvojeni artikli sa cijenama. Narudžbu pošaljete jednim klikom, a dostavu ili preuzimanje birate sami.',
    uslugeNaslov: 'Izdvojeno iz ponude', uslugeUvod: 'Cijena i stanje uz svaki artikal.',
    usluge: [
      ['Set šoljica za kafu', 25, '6 komada, na stanju'],
      ['Stolna lampa', 40, 'na stanju'],
      ['Pamučna deka', 35, '140 × 200 cm, na stanju'],
      ['Poklon paket', 55, 'po narudžbi, 2 dana'],
    ],
    sati: RADNIM('08:00', '20:00', '08:00', '16:00'),
    prednosti: [
      ['Narudžba jednom porukom', 'Izaberete artikle i pošaljete, a mi potvrdimo narudžbu.'],
      ['Cijena uz svaki artikal', 'Vidite cijenu i stanje prije nego što naručite.'],
      ['Dostava ili preuzimanje', 'Sami birate kako Vam više odgovara.'],
    ],
  },
  {
    id: 'usluge', ime: 'Majstor', izbor: 'Majstor i druge usluge', oznaka: 'Majstorske usluge', akcija: 'upit', dugme: 'Pošaljite upit', pismo: 'sans',
    paleta: { bg: '#F1F1EE', pov: '#FFFFFF', pov2: '#E7E7E2', fg: '#15171B', tiho: '#5A5D63', linija: '#D7D7D0', ak: '#BF4514', akTekst: '#FFFFFF' },
    pitanje: 'Šta treba uraditi, gdje i do kada?',
    naslov: 'Posao urađen kako treba, na vrijeme.',
    uvod: 'Opišite šta treba uraditi, a mi Vam javimo cijenu i termin. Bez obaveze.',
    uslugeNaslov: 'Šta radimo', uslugeUvod: 'Od sitnih popravki do ugradnje.',
    usluge: [
      ['Dolazak i procjena', 'besplatno', 'na licu mjesta'],
      ['Sitne popravke u kući', 'od 30 KM', 'isti ili sljedeći dan'],
      ['Ugradnja i montaža', 'po dogovoru', 'termin po dogovoru'],
      ['Hitne intervencije', 'od 50 KM', 'dolazak isti dan'],
    ],
    sati: RADNIM('07:00', '17:00', '08:00', '13:00'),
    prednosti: [
      ['Opišete posao jednom', 'Napišete šta treba i gdje, bez dopisivanja ukrug.'],
      ['Cijena prije posla', 'Okvirnu cijenu i termin znate prije dolaska.'],
      ['Jedan broj za sve', 'Za popravku, ugradnju i hitan kvar zovete istog majstora.'],
    ],
  },
  {
    id: 'autoservis', ime: 'Autoservis', izbor: 'Autoservis, vulkanizer', oznaka: 'Autoservis', akcija: 'zakazivanje', dugme: 'Zakažite servis', pismo: 'sans',
    paleta: { tamna: true, bg: '#14171A', pov: '#1D2125', pov2: '#262B30', fg: '#EEF1F3', tiho: '#A3ABB2', linija: '#30363C', ak: '#F2B632', akTekst: '#17130A' },
    naslov: 'Servis u terminu koji ste sami izabrali.',
    uvod: 'Izaberite šta treba vozilu i slobodan termin. Okvirnu cijenu znate prije nego što dođete.',
    uslugeNaslov: 'Usluge i okvirne cijene', uslugeUvod: 'Tačna cijena zavisi od vozila i dijelova.',
    usluge: [
      ['Mali servis', 'od 60 KM', '60 min'],
      ['Veliki servis', 'od 200 KM', '240 min'],
      ['Dijagnostika', 30, '30 min'],
      ['Zamjena guma (4 kom.)', 30, '45 min'],
      ['Punjenje klime', 60, '45 min'],
      ['Kočnice, zamjena pločica', 'od 40 KM', '60 min'],
    ],
    sati: RADNIM('08:00', '17:00', '08:00', '13:00'),
    prednosti: [
      ['Termin bez čekanja u redu', 'Dolazite kad je dizalica slobodna za Vas.'],
      ['Cijena prije popravke', 'Ako se pokaže još nešto, prvo Vas nazovemo.'],
      ['Podsjetnik za gume', 'Pred sezonu Vam pošaljemo poruku da zakažete na vrijeme.'],
    ],
  },
  {
    id: 'veterinar', ime: 'Veterinar', izbor: 'Veterinar, pet shop', oznaka: 'Veterinarska ambulanta', akcija: 'zakazivanje', dugme: 'Zakažite pregled', pismo: 'sans',
    paleta: { bg: '#F1F6EE', pov: '#FFFFFF', pov2: '#E3ECDE', fg: '#17281B', tiho: '#546656', linija: '#D3DFCD', ak: '#2F6B3C', akTekst: '#FFFFFF' },
    naslov: 'Pregled za ljubimca, bez čekanja u ambulanti.',
    uvod: 'Zakažite pregled ili vakcinu u terminu koji Vam odgovara. Za hitne slučajeve odmah nazovite.',
    uslugeNaslov: 'Usluge i okvirne cijene', uslugeUvod: 'Tačna cijena zavisi od životinje i pregleda.',
    usluge: [
      ['Pregled', 25, '20 min'],
      ['Vakcinacija', 'od 30 KM', '20 min'],
      ['Čipovanje i pasoš', 60, '30 min'],
      ['Zaštita od krpelja i parazita', 'od 20 KM', '15 min'],
      ['Sterilizacija i kastracija', 'od 100 KM', 'po dogovoru'],
      ['Šišanje i njega', 'od 35 KM', '60 min'],
    ],
    sati: RADNIM('08:00', '19:00', '09:00', '14:00'),
    prednosti: [
      ['Termin umjesto čekaonice', 'Ljubimac manje čeka, pa je i mirniji.'],
      ['Podsjetnik za vakcinu', 'Poruka stiže kad je vrijeme za sljedeću dozu.'],
      ['Hitni slučajevi', 'Broj za hitne slučajeve je na vrhu svake stranice.'],
    ],
  },
  {
    id: 'autoskola', ime: 'Autoškola', izbor: 'Autoškola', oznaka: 'Autoškola', akcija: 'upit', dugme: 'Prijavite se', pismo: 'sans',
    paleta: { bg: '#F2F4F7', pov: '#FFFFFF', pov2: '#E5EAF1', fg: '#121826', tiho: '#545F73', linija: '#D5DCE6', ak: '#1F4FBF', akTekst: '#FFFFFF' },
    izborNaziv: 'Kategorija', pitanje: 'Kad biste počeli? Imate li već neku kategoriju?',
    naslov: 'Do vozačke, po rasporedu koji Vam odgovara.',
    uvod: 'Izaberite kategoriju i ostavite broj. Javimo Vam cijenu, termin prve nastave i šta Vam treba od papira.',
    uslugeNaslov: 'Kategorije i cijene', uslugeUvod: 'Cijena kursa je jasna prije upisa.',
    usluge: [
      ['B kategorija', 'od 1.200 KM', 'teorija i praksa'],
      ['A kategorija', 'od 700 KM', 'motocikl'],
      ['C kategorija', 'od 1.500 KM', 'teretno vozilo'],
      ['Dodatni časovi vožnje', '35 KM po času', 'i za one koji već imaju vozačku'],
    ],
    sati: RADNIM('08:00', '18:00', '09:00', '13:00'),
    prednosti: [
      ['Upis sa telefona', 'Prijavu pošaljete odmah, a ugovor potpisujete u školi.'],
      ['Datum nove grupe', 'Znate kad počinje teorija i ima li mjesta.'],
      ['Vožnja po dogovoru', 'Časove slažemo oko škole ili posla.'],
    ],
  },
  {
    id: 'klima', ime: 'Klima servis', izbor: 'Klima servis, grijanje', oznaka: 'Klima servis', akcija: 'upit', dugme: 'Zatražite termin', pismo: 'sans',
    paleta: { bg: '#EFF6FA', pov: '#FFFFFF', pov2: '#DFECF3', fg: '#0F2733', tiho: '#4B6270', linija: '#CEDFE9', ak: '#0B6A94', akTekst: '#FFFFFF' },
    pitanje: 'Mjesto, marka uređaja i šta je problem',
    naslov: 'Klima ugrađena i servisirana prije vrućina.',
    uvod: 'Napišite mjesto i vrstu uređaja. Javimo Vam cijenu i prvi slobodan termin.',
    uslugeNaslov: 'Šta radimo', uslugeUvod: 'Okvirne cijene, bez iznenađenja na kraju.',
    usluge: [
      ['Ugradnja klime', 'od 150 KM', 'do 3 metra instalacije'],
      ['Servis i čišćenje', 'od 50 KM', 'po uređaju'],
      ['Popravka kvara', 'po dogovoru', 'cijena poslije pregleda'],
      ['Dopuna plina', 'od 60 KM', 'uz provjeru curenja'],
    ],
    sati: RADNIM('08:00', '18:00', '08:00', '15:00'),
    prednosti: [
      ['Upit u bilo koje doba', 'Kvar opišete kad se desi, a mi se javimo ujutro.'],
      ['Cijena prije dolaska', 'Okvir znate unaprijed, a tačan iznos prije početka rada.'],
      ['Podsjetnik za servis', 'Pred sezonu Vam pošaljemo poruku.'],
    ],
  },
  {
    id: 'selidbe', ime: 'Selidbe', izbor: 'Prijevoz i selidbe', oznaka: 'Prijevoz i selidbe', akcija: 'upit', dugme: 'Tražite procjenu', pismo: 'sans',
    paleta: { bg: '#F7F7F3', pov: '#FFFFFF', pov2: '#EBEBE4', fg: '#191A1C', tiho: '#5C5E62', linija: '#DCDCD3', ak: '#F0B429', akTekst: '#191A1C' },
    pitanje: 'Odakle, kuda, koji sprat i koliko stvari?',
    naslov: 'Selidba na dan koji ste dogovorili.',
    uvod: 'Napišite odakle, kuda i koliko stvari. Procjenu dobijete prije nego što išta potvrdite.',
    uslugeNaslov: 'Šta radimo', uslugeUvod: 'Cijena zavisi od udaljenosti, sprata i obima.',
    usluge: [
      ['Selidba stana', 'od 150 KM', 'utovar, prijevoz, istovar'],
      ['Prijevoz namještaja', 'od 40 KM', 'jedan ili više komada'],
      ['Pakovanje i montaža', 'od 25 KM po satu', 'kutije donosimo mi'],
      ['Selidba van BiH', 'po dogovoru', 'uz papire za granicu'],
    ],
    sati: RADNIM('07:00', '19:00', '07:00', '17:00'),
    prednosti: [
      ['Procjena bez obaveze', 'Opišete stvari i sprat, a mi javimo iznos.'],
      ['Potvrđen datum', 'Dan i sat potvrdimo porukom.'],
      ['Isti ljudi do kraja', 'Ekipa koja utovari, ista i istovari.'],
    ],
  },
  {
    id: 'autodijelovi', ime: 'Autodijelovi', izbor: 'Autodijelovi', oznaka: 'Autodijelovi', akcija: 'narudzba', dugme: 'Naručite dio', pismo: 'sans',
    paleta: { bg: '#F3F3F1', pov: '#FFFFFF', pov2: '#E6E6E3', fg: '#16181B', tiho: '#5A5D61', linija: '#D8D8D4', ak: '#B3261E', akTekst: '#FFFFFF' },
    napomena: 'npr. vozilo i broj šasije',
    naslov: 'Pravi dio za Vaše vozilo, sa cijenom i stanjem.',
    uvod: 'Izaberite dio i pošaljite narudžbu. Niste sigurni da li odgovara? Upišite broj šasije u napomenu.',
    uslugeNaslov: 'Izdvojeno iz ponude', uslugeUvod: 'Cijena i stanje uz svaki dio.',
    usluge: [
      ['Kočione pločice, prednje', 45, 'na stanju'],
      ['Filter ulja', 12, 'na stanju'],
      ['Akumulator 74 Ah', 165, 'na stanju'],
      ['Set brisača', 28, 'na stanju'],
    ],
    sati: RADNIM('08:00', '18:00', '08:00', '14:00'),
    prednosti: [
      ['Provjera po šasiji', 'Prije slanja provjerimo da dio odgovara vozilu.'],
      ['Stanje je tačno', 'Vidite šta je na stanju, a šta se naručuje.'],
      ['Dostava ili preuzimanje', 'Sami birate kako Vam više odgovara.'],
    ],
  },
  {
    id: 'odjeca', ime: 'Odjeća', izbor: 'Odjeća i obuća, butik', oznaka: 'Butik', akcija: 'narudzba', dugme: 'Naručite', pismo: 'serif',
    paleta: { bg: '#F7F5F2', pov: '#FFFFFF', pov2: '#ECE8E2', fg: '#171513', tiho: '#655F58', linija: '#E0DBD3', ak: '#171513', akTekst: '#FFFFFF' },
    napomena: 'npr. veličina i boja',
    naslov: 'Nova kolekcija, u Vašoj veličini.',
    uvod: 'Vidite cijenu i veličine na stanju, pa naručite sa telefona. Bez dopisivanja o svakom komadu.',
    uslugeNaslov: 'Novo u ponudi', uslugeUvod: 'Veličine koje stoje uz artikal su na stanju.',
    usluge: [
      ['Lanena košulja', 59, 'S, M, L'],
      ['Midi haljina', 89, 'S, M'],
      ['Kožne patike', 119, '37 do 41'],
      ['Vuneni kaput', 189, 'M, L, XL'],
    ],
    sati: RADNIM('09:00', '20:00', '09:00', '15:00'),
    prednosti: [
      ['Vaša veličina na stanju', 'Rasprodane veličine se ne prikazuju.'],
      ['Zamjena bez rasprave', 'Uslovi zamjene i povrata stoje na jednom mjestu.'],
      ['Dostava ili preuzimanje', 'Sami birate kako Vam više odgovara.'],
    ],
  },
  {
    id: 'pekara', ime: 'Pekara', izbor: 'Pekara, poslastičarnica', oznaka: 'Pekara i poslastičarnica', akcija: 'narudzba', dugme: 'Naručite', pismo: 'serif',
    paleta: { bg: '#FBF3E6', pov: '#FFFFFF', pov2: '#F3E6D0', fg: '#3A2313', tiho: '#735C48', linija: '#E8D7BC', ak: '#97491A', akTekst: '#FFFFFF' },
    napomena: 'npr. datum, okus i tekst na torti',
    naslov: 'Svježe svako jutro, torte po narudžbi.',
    uvod: 'Pogledajte šta ima danas i naručite tortu ili pecivo za dan koji Vam treba.',
    uslugeNaslov: 'Iz ponude', uslugeUvod: 'Cijene po komadu ili kilogramu.',
    usluge: [
      ['Torta po narudžbi', 'od 45 KM', 'naručiti 2 dana ranije'],
      ['Baklava', 22, 'po kilogramu'],
      ['Sitni kolači', 28, 'po kilogramu, miješano'],
      ['Pecivo za slavlje', 35, '30 komada'],
    ],
    sati: [['Ponedjeljak do subota', '06:00', '20:00'], ['Nedjelja', '07:00', '14:00']],
    prednosti: [
      ['Narudžba i uvečer', 'Tortu naručite kad stignete, i kad je radnja zatvorena.'],
      ['Datum i poruka na torti', 'Upišete datum, okus i šta da piše.'],
      ['Ponuda dana', 'Vidite šta je ispečeno prije nego što krenete.'],
    ],
  },
]

export const skicaVrsta = (id) => skicaVrste.find((v) => v.id === id) || skicaVrste[0]

// Šest vrsta koje se biraju na početnoj; ostale su na /skica i na stranicama djelatnosti.
export const NA_POCETNOJ = ['frizer', 'ljepota', 'stomatolog', 'restoran', 'radnja', 'usluge']

export const slug = (s) =>
  (s || '')
    .toLowerCase()
    .replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'vasa-firma'
