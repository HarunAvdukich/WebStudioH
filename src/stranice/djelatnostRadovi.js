// Stvaran rad na stranici djelatnosti (RadZaDjelatnost.jsx). `nemamo` stoji tamo gdje među
// objavljenim radovima nema firme iz te djelatnosti: tada to piše prvo, a ispod je rad koji je
// najsličniji i u čemu je sličan. Bez `nemamo` rad je iz iste djelatnosti. Kad se objavi rad iz
// neke od ovih djelatnosti, ovdje se mijenja `rad`, a `nemamo` se briše.
// Činjenice su iz radovi.js, studija i brojke.js.
import { BROJEVI as B } from './gradRadovi.js'

const RASPORED = { put: '/zakazivanje', ime: 'Isprobajte raspored za salon' }

export const djelatnostRadovi = {
  'frizere-i-berbernice': {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Frizerski salon još nemamo među objavljenim radovima.', veza: RASPORED,
    tekst: 'Najbliži je SmartTime, radnja satova: kupac sam bira uslugu, dan i sat, a nudi mu se samo slobodan termin. Salonu treba isto, samo sa šišanjem i farbanjem umjesto graviranja. Kako raspored izgleda na telefonu berbera možete vidjeti na probnom salonu.',
  },
  'salone-ljepote': {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Salon ljepote još nemamo među objavljenim radovima.', veza: RASPORED,
    tekst: 'Najbliži je SmartTime, jer na istoj stranici ima i usluge i prodaju: kupac zakaže graviranje i kupi sat. Kod Vas su to tretmani i kozmetika, sa cijenom uz svaku uslugu.',
  },
  stomatologe: {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Ordinaciju još nemamo među objavljenim radovima.',
    tekst: 'Najbliži je SmartTime: graviranje i servis imaju svoju stranicu sa objašnjenjem i cijenama, termin se bira bez poziva, a recenzije sa Googlea stoje na početnoj. Ordinaciji na to dodajemo predstavljanje tima i hitne slučajeve.',
  },
  restorane: {
    rad: 'pizzeria-toto', broj: B.jelovnik, naslov: ['Restoran koji smo uradili,', 'otvorite ga na telefonu.'],
    tekst: 'Pizzeria Toto u Beču je stranicu već imala, a mi smo je preuredili oko onoga što gost traži: jelovnika sa cijenama i alergenima, radnog vremena i broja telefona. Naručivanje je objašnjeno u tri koraka, sa linkovima na tri servisa za dostavu.',
  },
  trgovine: {
    rad: 'mrt', broj: B.olx, naslov: ['Trgovina koju smo napravili,', 'otvorite je na telefonu.'],
    tekst: 'mrt.ba prodaje alate, mašine i vrtnu opremu iz Brčkog. Katalog stiže od više dobavljača, cijena se mijenja samo u shopu, a OLX oglasi je prate sami. Prodavnice i servisi imaju svoj ulaz sa veleprodajnim cijenama.',
  },
  majstore: {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Majstorsku radnju još nemamo među objavljenim radovima.',
    tekst: 'Najbliži je SmartTime, jer uz prodaju radi i servis: na stranici za popravku stoji cjenovnik najčešćih usluga, a kupac se javi odmah ispod njega. Vama na to dodajemo slike urađenih poslova i obrazac u kojem kupac pošalje fotografiju problema.',
  },
  autoskole: {
    rad: 'caneras', broj: B.modeli, nemamo: 'Autoškolu još nemamo među objavljenim radovima.',
    tekst: 'Najbliža je stranica caneras.ba, na kojoj kupac uporedi modele u jednoj tabeli prije nego što se javi. Kandidat na isti način može uporediti kategorije, cijenu kursa i datume novih grupa.',
  },
  veterinare: {
    rad: 'smarttime', broj: B.satovi, nemamo: 'Ambulantu ni pet shop još nemamo među objavljenim radovima.',
    tekst: 'Najbliži je SmartTime, jer na istoj stranici ima i prodaju i termine. Kod Vas su to hrana i oprema u katalogu, a pregled i vakcinacija u kalendaru.',
  },
  autoservise: {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Autoservis još nemamo među objavljenim radovima.', veza: { put: '/zakazivanje', ime: 'Isprobajte zakazivanje' },
    tekst: 'Najbliži je SmartTime: stranica za popravku ima cjenovnik najčešćih usluga, a termin kupac bira sam, među slobodnima. Isti red treba servisu i vulkanizeru kad krene sezona guma.',
  },
  autodijelove: {
    rad: 'mrt', broj: B.olx, nemamo: 'Trgovinu autodijelovima još nemamo među objavljenim radovima.', veza: { put: '/olx', ime: 'Pogledajte snimak OLX veze' },
    tekst: 'Najbliži je mrt.ba, trgovina alata sa istim problemom: hiljade artikala, više dobavljača i OLX. Kupac artikal nađe i po barkodu sa kutije, a promjena cijene u shopu ode na oglas. Za dijelove dodajemo pretragu po marki, modelu i kataloškom broju.',
  },
  'klima-servise': {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Klima servis još nemamo među objavljenim radovima.',
    tekst: 'Najbliži je SmartTime, gdje servis ima svoju stranicu, sa cijenama i obrascem na dnu. Kod Vas obrazac pita još mjesto, vrstu uređaja i sliku natpisne pločice, pa majstor krene spreman.',
  },
  'odjecu-i-obucu': {
    rad: 'smarttime', broj: B.satovi, nemamo: 'Butik još nemamo među objavljenim radovima.',
    tekst: 'Najbliži je SmartTime: kupac satove filtrira po brendu, cijeni i spolu i naruči sa telefona. Za odjeću i obuću dodajemo veličine i boje, sa stanjem za svaku.',
  },
  pekare: {
    rad: 'pizzeria-toto', broj: B.jelovnik, nemamo: 'Pekaru ni poslastičarnicu još nemamo među objavljenim radovima.',
    tekst: 'Najbliža je Pizzeria Toto u Beču: ponuda sa slikom, cijenom i alergenima čita se na telefonu, a broj se zove jednim dodirom. Pekari i poslastičarnici na to dodajemo narudžbu torte za određeni datum.',
  },
  'prijevoz-i-selidbe': {
    rad: 'smarttime', broj: B.recenzije, nemamo: 'Firmu za prijevoz i selidbe još nemamo među objavljenim radovima.',
    tekst: 'Najbliži je SmartTime: kupac izabere uslugu, dan i sat i ostavi podatke, pa radnja unaprijed zna šta je čeka. Kod selidbe su ti podaci adresa polaska i dolaska, spratovi i slike stvari.',
  },
}
