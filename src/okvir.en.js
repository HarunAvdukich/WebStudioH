// English text of the shared frame (header, menu, footer, phone bar, back to top).
// Same shape as okvir.js. The menu lists only pages that exist in English; the rest
// get English when they get the new design.
import { contact, dostupnost, vlasnik } from './data.js'

export const whatsappPoruka = 'Hi, I run a company and I am interested in a website. Can we talk?'
export const whatsappLink = `${contact.whatsapp}?text=${encodeURIComponent(whatsappPoruka)}`

export const meni = [
  { naziv: 'Services', put: '/en/services' },
  { naziv: 'Work', put: '/en/work' },
  { naziv: 'Pricing', put: '/en/pricing' },
  { naziv: 'About', put: '/en/about' },
  { naziv: 'Contact', put: '/en/contact' },
]

export const okvir = {
  glavniMeni: 'Main menu',
  otvoriMeni: 'Open menu',
  zatvoriMeni: 'Close menu',
  meniTelefon: 'Menu',
  podnozjeMeni: 'Footer',
  privatnost: { naziv: 'Privacy', put: '/en/privacy' },
  // There is no /skica page in English, so the button opens a chat with the message ready.
  skica: {
    tekst: 'Get a free sketch of your website',
    link: `${contact.whatsapp}?text=${encodeURIComponent('Hi, I would like a free sketch of a website for my company.')}`,
    van: true,
  },
  podnozje: {
    opis: 'Websites, online stores and custom systems, from Bosnia and Herzegovina.',
    ko: `Hunar is run by ${vlasnik}.`,
    vrijeme: `We are available ${dostupnost.en}.`,
    kontakt: 'Contact',
    stupci: [
      {
        ime: 'Hunar',
        linkovi: [
          { naziv: 'Services', put: '/en/services' },
          { naziv: 'Work', put: '/en/work' },
          { naziv: 'Pricing', put: '/en/pricing' },
          { naziv: 'About', put: '/en/about' },
        ],
      },
      {
        ime: 'Work',
        linkovi: [
          { naziv: 'mrt.ba', put: '/en/work/mrt' },
          { naziv: 'SmartTime', put: '/en/work/smarttime' },
          { naziv: 'Caneras', put: '/en/work/caneras' },
          { naziv: 'Pizzeria Toto', put: '/en/work/pizzeria-toto' },
        ],
      },
    ],
  },
  logo: 'Hunar, home',
  pocetna: '/en',
  jezik: 'Language',
  jezici: { bs: 'BS bosanski', en: 'EN English' },
  telefon: '+387 60 3000 751',
  email: contact.email,
  znakTekst: 'skill · craft · hunar · ',
  kopiraj: 'Copy',
  kopirano: 'Copied ✓',
  kopiranoDugo: 'Number copied. Paste it into WhatsApp or Viber.',
  viberKopirano: 'Number copied, in case Viber does not open.',
  nazadNaVrh: 'Back to top',
  izmjerite: 'Measure it yourself',
  poruka: 'Send a message',
  traka: { pisite: 'Message us', licno: 'we answer personally', pozovite: 'Call' },
  kanali: {
    naslov: 'Where would you rather message us?',
    podnaslov: 'We answer personally, wherever you write.',
    kopirano: 'For Messenger and Instagram we copy your message, just paste it into the chat.',
    zadano: 'Hello, I am interested in a website or an online shop.',
    gotovo: 'Message copied.',
    oznakaReklame: 'I found you through your ad.',
    gotovoUput: 'Open the chat, long-press the message field, tap Paste and send.',
    pozovite: 'Or call us:',
    zatvori: 'Close',
  },
  pristanak: {
    oznaka: 'Ad cookies',
    tekst: 'You came from our ad. Do you allow Meta cookies, so we know whether the ad helped you?',
    vise: 'More',
    put: '/en/privacy',
    da: 'Allow',
    ne: 'No, thanks',
  },
}

export const naslovKartice = {
  bs: 'Vratite se kad stignete · Hunar',
  en: 'Come back when you can · Hunar',
}
