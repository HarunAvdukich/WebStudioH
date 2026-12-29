// Skica prepozna posao iz upisanog naziva: "Keramika Hadžić" dobije pločice, a ne frizera.
// `kljuc` se traži u nazivu bez kvačica i velikih slova, redom: prvi pogodak vrijedi, pa uži
// poslovi stoje prije širih (autolimar prije limara). `vrsta` je id iz src/skicaVrste.js. Poslovi sa
// svojim `usluge` mijenjaju oznaku, naslov i usluge te vrste. Cijene se ne izmišljaju: 'po m²' ili
// 'po dogovoru'. Isto čita i puni šablon, preko public/demoskica-vrste.js (scripts/skica-vrste.mjs).
const D = 'po dogovoru'
const M = 'po m²'
const posao = (kljuc, oznaka, naslov, usluge, jos = {}) => ({
  kljuc, vrsta: 'usluge', oznaka, naslov,
  usluge: usluge.map(([naziv, cijena, trajanje]) => ({ naziv, cijena, trajanje })),
  uslugeUvod: 'Cijenu javimo kad vidimo šta treba uraditi.',
  ...jos,
})

export const skicaPoslovi = [
  { kljuc: 'auto ?skol', vrsta: 'autoskola' },
  { kljuc: 'auto ?dijel|rezervni dijel', vrsta: 'autodijelovi' },
  { kljuc: 'auto ?(servis|limar|elektr|meh|klim|lakir|centar)|vulkaniz|mehanicar', vrsta: 'autoservis' },
  { kljuc: 'friz|berber|barber|\\bhair', vrsta: 'frizer' },
  { kljuc: 'kozmet|ljepot|beauty|\\bnokt|\\bnail|trepav|\\blash|\\bobrv|masaz|\\bspa\\b', vrsta: 'ljepota' },
  { kljuc: 'stomat|\\bdental|\\bdent\\b|\\bzuba', vrsta: 'stomatolog' },
  { kljuc: 'veterin|\\bpet ?shop|ljubim', vrsta: 'veterinar' },
  { kljuc: 'pekar|poslastic|slastic|\\btort|\\bkolac', vrsta: 'pekara' },
  { kljuc: 'restoran|pizz|picer|\\bkafic|\\bkafe\\b|\\bcaffe|\\bcafe|\\bgrill|cevab|rostilj|bistro|konob|fast ?food|burger', vrsta: 'restoran' },
  { kljuc: '\\bklim|grijanj|toplotn', vrsta: 'klima' },
  { kljuc: 'selidb|prijevoz|\\bprevoz|transport', vrsta: 'selidbe' },
  { kljuc: 'butik|boutique|odjec|\\bobuc|\\bmoda\\b|fashion', vrsta: 'odjeca' },

  posao('keramic|keramik|plocic', 'Keramičarske usluge', 'Pločice postavljene ravno, kupatilo gotovo na vrijeme.', [
    ['Postavljanje pločica', M, 'zidovi i podovi'],
    ['Kupatilo od početka do kraja', D, 'rušenje, instalacije, pločice'],
    ['Fugiranje i sitne popravke', D, 'i jedna napukla pločica'],
    ['Terase i stepenice', M, 'pločice za vanjski prostor'],
  ], { pitanje: 'Koliko kvadrata, koje mjesto i do kada?' }),
  posao('elektricar|elektroinst|elektro(?!nik)|elektricn', 'Električarske usluge', 'Struja sređena sigurno i bez čekanja.', [
    ['Popravka kvara', D, 'nestanak struje, osigurači, utičnice'],
    ['Instalacije u kući i stanu', D, 'nova gradnja i renoviranje'],
    ['Razvodni ormar', D, 'zamjena i proširenje'],
    ['Rasvjeta i utičnice', D, 'ugradnja i premještanje'],
  ], { pitanje: 'Šta ne radi i gdje se nalazite?' }),
  posao('vodoinst|vodovod|vodoterm|\\binstalater', 'Vodoinstalaterske usluge', 'Voda teče gdje treba, a nigdje drugdje.', [
    ['Curenje i začepljenje', D, 'pronalazak i popravka'],
    ['Zamjena slavine i bojlera', D, 'donesemo i ugradimo'],
    ['Ugradnja sanitarija', D, 'kupatilo i kuhinja'],
    ['Nove instalacije', D, 'gradnja i renoviranje'],
  ], { pitanje: 'Gdje curi ili šta treba ugraditi?' }),
  posao('\\bmoler|\\bkrecenj|soboslik|gipsar|\\bgips|fasad', 'Molerske usluge i fasade', 'Čisti zidovi, a namještaj pokriven.', [
    ['Krečenje stana ili kuće', M, 'uz zaštitu poda i namještaja'],
    ['Gletovanje zidova', M, 'priprema za boju'],
    ['Gipsani radovi', M, 'stropovi i pregrade'],
    ['Fasada', M, 'sa izolacijom ili bez nje'],
  ], { pitanje: 'Koliko kvadrata ili soba, i do kada?' }),
  posao('stolar|namjestaj|\\bdrvo', 'Stolarija i namještaj po mjeri', 'Namještaj napravljen baš za Vaš prostor.', [
    ['Kuhinje po mjeri', D, 'mjerenje, izrada i ugradnja'],
    ['Plakari i ormari', D, 'od poda do stropa'],
    ['Stolovi i police', D, 'drvo i boja po izboru'],
    ['Vrata i popravke', D, 'ugradnja i podešavanje'],
  ], { pitanje: 'Šta treba napraviti i koje su mjere?' }),
  posao('bravar|varilac|varenj|\\bmetal|\\bograd|kovan|\\bkapij', 'Bravarske usluge', 'Ograde i kapije po Vašoj mjeri.', [
    ['Ograde i gelenderi', D, 'dvorište, balkon, stepenice'],
    ['Kapije', D, 'krilne i klizne'],
    ['Nadstrešnice', D, 'za auto, ulaz ili terasu'],
    ['Varenje i popravke', D, 'na licu mjesta'],
  ], { pitanje: 'Šta treba napraviti i koje su mjere?' }),
  posao('\\bkrov|limar|\\btesar', 'Krovovi i limarija', 'Krov koji ne prokišnjava.', [
    ['Popravka krova', D, 'pronalazak i zatvaranje curenja'],
    ['Novi krov', M, 'konstrukcija i pokrov'],
    ['Oluci i opšavi', D, 'izrada i ugradnja'],
    ['Pregled poslije nevremena', D, 'sa slikama oštećenja'],
  ], { pitanje: 'Kakav je krov i gdje prokišnjava?' }),
  posao('parket|laminat|\\bpodov', 'Podovi i parket', 'Pod postavljen ravno, od zida do zida.', [
    ['Postavljanje laminata', M, 'sa podlogom i lajsnama'],
    ['Postavljanje parketa', M, 'lijepljenje i lakiranje'],
    ['Brušenje i lakiranje', M, 'stari parket kao nov'],
    ['Vinil i lajsne', M, 'za stan i poslovni prostor'],
  ], { pitanje: 'Koliko kvadrata i kakav je pod sada?' }),
  posao('\\bkamen(a|o|i|om)?\\b|mermer|granit|klesar', 'Obrada i ugradnja kamena', 'Kamen izrezan i ugrađen po mjeri.', [
    ['Radne ploče', D, 'kuhinja i kupatilo'],
    ['Stepenice i prozorske klupe', D, 'mjerenje i ugradnja'],
    ['Oblaganje zidova', M, 'unutra i vani'],
    ['Staze i terase', M, 'prirodni kamen'],
  ], { pitanje: 'Šta treba obložiti i koje su mjere?' }),
  posao('\\bgradn|\\bgrad(j)?ev|adaptacij|renovir|\\bbeton', 'Građevinske usluge', 'Od temelja do ključa, sa jednim izvođačem.', [
    ['Gradnja kuće', D, 'grubi radovi ili ključ u ruke'],
    ['Adaptacija stana', D, 'od rušenja do krečenja'],
    ['Betonski radovi', D, 'temelji, ploče, zidovi'],
    ['Dogradnja i nadogradnja', D, 'uz dogovor o dozvolama'],
  ], { pitanje: 'Šta gradite, gdje i do koje faze?' }),
  posao('ciscenj|cleaning|dubinsk', 'Usluge čišćenja', 'Čist prostor, bez Vašeg slobodnog dana.', [
    ['Čišćenje stana ili kuće', D, 'jednom ili svake sedmice'],
    ['Dubinsko pranje namještaja', D, 'kauči, dušeci, stolice'],
    ['Čišćenje poslije radova', M, 'prašina, folije, prozori'],
    ['Poslovni prostori', D, 'uz raspored koji odgovara Vama'],
  ], { pitanje: 'Koliki je prostor i kada Vam odgovara?' }),
  posao('vrtlar|hortikult|ozelenj|\\bkosenj|bastovan', 'Uređenje vrta i dvorišta', 'Dvorište u kojem poželite sjediti.', [
    ['Košenje i održavanje', D, 'jednom ili cijelu sezonu'],
    ['Orezivanje i živa ograda', D, 'sa odvozom granja'],
    ['Novi travnjak', M, 'sjeme ili tepih trava'],
    ['Uređenje dvorišta', D, 'biljke, staze i zalijevanje'],
  ], { pitanje: 'Koliko je dvorište i šta treba uraditi?' }),
  posao('fotograf|\\bfoto\\b|\\bfoto ?studio', 'Fotografske usluge', 'Slike koje ćete i za deset godina gledati.', [
    ['Vjenčanja', D, 'cijeli dan ili dio dana'],
    ['Rođendani i proslave', D, 'uz slike u dogovorenom roku'],
    ['Porodične i portreti', D, 'studio ili vani'],
    ['Slike proizvoda i firme', D, 'za web i društvene mreže'],
  ], { pitanje: 'Šta slikamo, kada i gdje?', uslugeUvod: 'Cijena zavisi od datuma i trajanja.' }),
  posao('knjigovod|racunovod', 'Knjigovodstvene usluge', 'Papiri u redu, a Vi se bavite poslom.', [
    ['Vođenje poslovnih knjiga', D, 'za firme i obrte'],
    ['Obračun plata', D, 'svaki mjesec na vrijeme'],
    ['Prijave i završni račun', D, 'rokove pratimo mi'],
    ['Otvaranje firme ili obrta', D, 'spisak papira unaprijed'],
  ], { pitanje: 'Kakvu firmu imate i šta Vam treba?', uslugeUvod: 'Cijena zavisi od veličine firme i broja dokumenata.' }),
  posao('advokat|odvjetn', 'Advokatska kancelarija', 'Recite nam o čemu se radi, dalje vodimo mi.', [
    ['Ugovori i savjeti', D, 'prije nego što potpišete'],
    ['Nekretnine i nasljedstvo', D, 'provjera i prijenos'],
    ['Radni sporovi', D, 'za radnike i firme'],
    ['Zastupanje na sudu', D, 'od tužbe do presude'],
  ], { pitanje: 'O čemu se radi, ukratko i bez povjerljivih podataka?', uslugeUvod: 'Prvo čujemo o čemu se radi, pa kažemo cijenu.' }),
  posao('apartman|smjestaj|prenocist|\\bhotel|\\bmotel|\\bvila\\b|vikendic', 'Smještaj', 'Odmor počinje kad stignete.', [
    ['Apartman za dvoje', 'po noći', 'na upit'],
    ['Porodični apartman', 'po noći', 'na upit'],
    ['Duži boravak', D, 'povoljnije za više noći'],
    ['Parking i preporuke', 'uključeno', 'šta posjetiti u blizini'],
  ], { pitanje: 'Koji datumi i koliko osoba?', uslugeUvod: 'Cijena zavisi od datuma i broja noći.', dugme: 'Provjerite datum', uvod: 'Pošaljite datume i broj osoba, a mi Vam javimo da li je slobodno i koliko košta.' }),

  { kljuc: 'majstor', vrsta: 'usluge' },
  { kljuc: '\\btrgovin|\\bshop|\\bmarket|prodavnic|cvjecar', vrsta: 'radnja' },
]

export const bezKvacica = (s) =>
  (s || '').toLowerCase().replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/đ/g, 'd')

export function prepoznajPosao(naziv) {
  const n = bezKvacica(naziv)
  return skicaPoslovi.find((p) => new RegExp(p.kljuc).test(n)) || null
}

// Vrsta dopunjena poslom iz naziva, ako posao pripada baš toj vrsti.
export function uzPosao(vrsta, naziv) {
  const p = prepoznajPosao(naziv)
  if (!p || p.vrsta !== vrsta.id || !p.usluge) return vrsta
  const { kljuc, vrsta: _, ...ostalo } = p
  return { ...vrsta, ...ostalo, ime: p.oznaka }
}
