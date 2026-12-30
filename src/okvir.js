// Tekst zajedničkog okvira svih stranica, i početne: zaglavlje, meni, podnožje, traka na telefonu,
// dugme za vrh i 404. Glas studija (mi), kupcu "Vi". Bez dugih crta.
import { meni, whatsappLink, ui } from './pocetna.js'
import { contact, dostupnost, vlasnik } from './data.js'

export { meni, whatsappLink }

export const okvir = {
  glavniMeni: ui.glavniMeni,
  otvoriMeni: ui.otvoriMeni,
  zatvoriMeni: ui.zatvoriMeni,
  meniTelefon: ui.meniTelefon,
  podnozjeMeni: ui.podnozjeMeni,
  privatnost: { naziv: 'Privatnost', put: '/politika-privatnosti' },
  skica: { tekst: 'Besplatna skica Vaše stranice', link: '/skica', van: false },
  podnozje: {
    opis: 'Web stranice, web shopovi i sistemi za firme iz cijele Bosne i Hercegovine.',
    ko: `Hunar vodi ${vlasnik}.`,
    vrijeme: `Dostupni smo ${dostupnost.bs}.`,
    kontakt: 'Kontakt',
    stupci: [
      {
        ime: 'Usluge',
        linkovi: [
          { naziv: 'Izrada web stranica', put: '/izrada-web-stranica' },
          { naziv: 'Izrada web shopa', put: '/izrada-web-shopa' },
          { naziv: 'Online zakazivanje', put: '/zakazivanje' },
          { naziv: 'AI asistent', put: '/ai-asistent' },
          { naziv: 'Veza sa OLX-om', put: '/olx' },
        ],
      },
      {
        ime: 'Hunar',
        linkovi: [
          { naziv: 'Radovi', put: '/radovi' },
          { naziv: 'Cijene', put: '/cijene' },
          { naziv: 'O Hunaru', put: '/o-nama' },
          { naziv: 'Savjeti', put: '/savjeti' },
        ],
      },
    ],
  },
  logo: 'Hunar, početna',
  pocetna: '/',
  jezik: 'Jezik',
  jezici: { bs: 'BS bosanski', en: 'EN English' },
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
  poruka: 'Pošaljite poruku',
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
