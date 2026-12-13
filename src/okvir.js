// Tekst zajedničkog okvira ostalih stranica: zaglavlje, meni, podnožje, traka na telefonu,
// dugme za vrh i 404. Meni i WhatsApp poruka su isti kao na početnoj (pocetna.js).
// Glas studija (mi), kupcu "Vi". Bez dugih crta.
import { meni, whatsappLink, ui, podnozje } from './pocetna.js'
import { contact } from './data.js'

export { meni, whatsappLink }

export const okvir = {
  dugme: ui.dugme,
  dugmeKratko: ui.dugmeKratko,
  glavniMeni: ui.glavniMeni,
  otvoriMeni: ui.otvoriMeni,
  zatvoriMeni: ui.zatvoriMeni,
  meniTelefon: ui.meniTelefon,
  podnozjeMeni: ui.podnozjeMeni,
  privatnost: ui.privatnost,
  kontakt: ui.kontakt,
  podnozje,
  logo: 'Hunar, početna',
  pocetna: '/',
  jezik: { oznaka: 'EN', naziv: 'English', kod: 'en' },
  telefon: contact.phoneDisplay,
  email: contact.email,
  znakTekst: 'vještina · umijeće · hunar · ',
  kopiraj: 'Kopiraj',
  kopirano: 'Kopirano ✓',
  kopiranoDugo: 'Broj je kopiran. Zalijepite ga u Viber ili poruku.',
  viberKopirano: 'Broj je kopiran, ako se Viber ne otvori.',
  nazadNaVrh: 'Nazad na vrh',
  // P2: uz brojku brzine, otvara PageSpeed Insights za tu stranicu.
  izmjerite: 'Izmjerite sami',
  traka: { pisite: 'Pišite nam', licno: 'odgovaramo lično', pozovite: 'Pozovite' },
  // Izbor kanala kad se klikne WhatsApp dugme (IzborKanala.jsx, lib/kanali.js).
  kanali: {
    naslov: 'Gdje Vam je lakše da pišete?',
    podnaslov: 'Odgovaramo lično, gdje god nam pišete.',
    kopirano: 'Za Messenger i Instagram poruku kopiramo, samo je zalijepite u razgovor.',
    zadano: 'Pozdrav, zanima me izrada web stranice ili web shopa.',
    gotovo: 'Poruka je kopirana.',
    oznakaReklame: 'Javljam se preko Vaše reklame.',
    gotovoUput: 'Otvorite razgovor, dugo dodirnite polje za pisanje, pa „Zalijepi“ i pošaljite.',
    pozovite: 'Ili nas pozovite:',
    zatvori: 'Zatvori',
  },
  // Traka za Meta piksel, samo za posjetioce sa reklame (Pristanak.jsx, lib/metaPiksel.js).
  pristanak: {
    oznaka: 'Kolačići za reklame',
    tekst: 'Došli ste sa naše reklame. Dozvoljavate li Meta kolačiće, da znamo da li Vam je reklama pomogla?',
    vise: 'Više',
    put: '/politika-privatnosti',
    da: 'Dozvoljavam',
    ne: 'Ne, hvala',
  },
}

export const naslovKartice = {
  bs: 'Vratite se kad stignete · Hunar',
  en: 'Come back when you can · Hunar',
}

export const nePostoji = {
  seo: 'Stranica nije pronađena',
  naslov: 'Ova stranica ne postoji.',
  podnaslov: 'Ali Vaša može.',
  nazad: 'Nazad na početnu',
  pisite: 'Pišite nam',
}
