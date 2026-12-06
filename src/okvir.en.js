// English text of the shared frame (header, menu, footer, phone bar, back to top).
// Same shape as okvir.js. The menu lists only pages that exist in English; the rest
// get English when they get the new design.
import { contact } from './data.js'
import { whatsappLink, podnozje } from './pocetna.en.js'

export { whatsappLink }

export const meni = [
  { naziv: 'Services', put: '/en/services' },
  { naziv: 'Work', put: '/en/work' },
  { naziv: 'Pricing', put: '/en/pricing' },
  { naziv: 'About', put: '/en/about' },
  { naziv: 'Contact', put: '/en/contact' },
]

export const okvir = {
  dugme: 'Message us on WhatsApp',
  dugmeKratko: 'Message us',
  glavniMeni: 'Main menu',
  otvoriMeni: 'Open menu',
  zatvoriMeni: 'Close menu',
  meniTelefon: 'Menu',
  podnozjeMeni: 'Footer',
  privatnost: { naziv: 'Privacy policy', put: '/en/privacy' },
  kontakt: { whatsapp: 'WhatsApp', viber: 'Viber', veznik: 'and', telefon: 'phone' },
  podnozje,
  logo: 'Hunar, home',
  pocetna: '/en',
  jezik: { oznaka: 'BS', naziv: 'Bosanski', kod: 'bs' },
  telefon: '+387 60 3000 751',
  email: contact.email,
  znakTekst: 'skill · craft · hunar · ',
  kopiraj: 'Copy',
  kopirano: 'Copied ✓',
  kopiranoDugo: 'Number copied. Paste it into WhatsApp or Viber.',
  viberKopirano: 'Number copied, in case Viber does not open.',
  nazadNaVrh: 'Back to top',
  izmjerite: 'Measure it yourself',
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
