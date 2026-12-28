// English About page (/en/about), same shape as o-hunaru.js. The owner's name is public since
// 27 Dec 2026; no headcount (PRODUCT.md).

import { contact, vlasnik, dostupnost } from '../data.js'
import { placanje } from '../placanje.js'
import { radovi } from './radovi.en.js'

export const jezik = 'en'
export const put = '/en/about'

export const seo = {
  naslov: 'About Hunar, a web studio in Bosnia · Hunar',
  opis: 'Hunar is a web studio from Bosnia and Herzegovina, formerly WebStudioH. Design, code, hosting and maintenance from one studio.',
}

export const vrh = {
  nad: 'About Hunar',
  naslov: `Hunar is run by ${vlasnik}.`,
  uvod: 'Hunar is a web studio from Bosnia and Herzegovina. You get a personal reply, and the same name stands behind everything, from sketch to maintenance.',
  uvod2: `We are available ${dostupnost.en}, weekends and holidays included.`,
  whatsapp: 'Message us on WhatsApp',
}

export const kako = {
  naslov: 'One number, from the first sketch to maintenance.',
  uvod: 'Design, code, hosting and maintenance all come from one place. When you call, you reach the one who built your website.',
  pravila: [
    { naslov: 'See it first, then pay.', opis: placanje.en.kratko, put: '/en/pricing', veza: 'Pricing' },
    { naslov: 'We also say what you do not need.', opis: 'We speak the language of business: stock, suppliers, cash on delivery, appointments. We offer only what helps your work.' },
    { naslov: 'Numbers come with dates.', opis: 'When we say a website is fast, we also say on which device and when it was measured. You can measure it yourself.' },
  ],
}

export const rade = {
  naslov: 'Websites that are live today.',
  lista: radovi.filter((r) => r.rijeseno).map((r) => ({ slug: r.slug, ime: r.ime, oznaka: r.oznaka, opis: r.rijeseno, put: `/en/work/${r.slug}` })),
  jos: 'And quite a few more projects.',
  svi: 'All work',
  sviPut: '/en/work',
}

// Company facts in one place, for people and search engines; the same as the JSON-LD (JsonLd.jsx).
export const ukratko = {
  naslov: 'In short.',
  stavke: [
    { pojam: 'The name', opis: ['Hunar means skill. We used to work under the name WebStudioH.'] },
    { pojam: 'What we build', opis: ['Websites, online stores, online booking, sync with marketplaces and suppliers, B2B portals, AI chatbots, hosting and maintenance.'] },
    { pojam: 'Who for', opis: ['Companies across Bosnia and Herzegovina, and companies abroad in English.'] },
    {
      pojam: 'Contact',
      opis: [{ tekst: '+387 60 3000 751', href: contact.phoneHref }, { tekst: contact.email, href: `mailto:${contact.email}` }],
    },
  ],
}

export const poziv = {
  naslov: 'Have a business that deserves a good website?',
  opis: 'Tell us what you sell and what you need. We answer personally.',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
}
