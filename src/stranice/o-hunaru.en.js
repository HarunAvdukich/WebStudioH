// English About page (/en/about), same shape as o-hunaru.js. The owner's name is public since
// 27 Dec 2026; no headcount (PRODUCT.md).

import { contact, vlasnik, dostupnost } from '../data.js'

export const jezik = 'en'
export const put = '/en/about'

export const seo = {
  naslov: 'About Hunar, a web studio in Bosnia · Hunar',
  opis: 'Hunar is a web studio from Bosnia and Herzegovina, formerly WebStudioH. Design, code, hosting and maintenance from one studio.',
}

export const vrh = {
  nad: 'About Hunar',
  naslov: 'Hunar means skill.',
  uvod: 'Hunar is a web studio from Bosnia and Herzegovina. We build websites, online stores and links with marketplaces and suppliers, and then we look after them.',
  uvod2: 'We speak the language of business: stock, suppliers, cash on delivery, appointments. If you do not need something, we tell you.',
}

export const ko = {
  naslov: `Hunar is run by ${vlasnik}.`,
  opis: [
    'You get a personal reply, and the same name stands behind the sketch, the quote, the build and the maintenance. So you never explain things twice.',
    `We are available ${dostupnost.en}, weekends and holidays included. Write or call whenever it suits you.`,
  ],
  whatsapp: 'Message us on WhatsApp',
}

export const ruka = {
  obicno: { nad: 'Usually', naslov: 'Four companies, four phone numbers.' },
  kodNas: { nad: 'With us', naslov: 'One number, from the first sketch to maintenance.' },
  kartice: [
    { ime: 'Designer', opis: 'sketch and look', ikona: 'dizajn' },
    { ime: 'Developer', opis: 'code and store', ikona: 'kod' },
    { ime: 'Hosting company', opis: 'server and domain', ikona: 'server' },
    { ime: 'Maintenance', opis: 'when something breaks', ikona: 'alat' },
  ],
  izmedju: ['hand-offs', 'waiting', 'a new number'],
  jedna: {
    naslov: 'Everything from one place.',
    opis: 'When you call us, you reach the one who built your website.',
    stavke: ['Design', 'Code', 'Hosting', 'Maintenance'],
  },
}

export const kako = {
  nad: 'How we work',
  naslov: 'Four rules we do not bend.',
  pravila: [
    { naslov: 'Proof before promises.', opis: 'We show stores that run and numbers with dates.' },
    { naslov: 'Speed is measured.', opis: 'When we say a website is fast, we also say on which device and when it was measured.' },
    { naslov: 'Honest.', opis: 'We promise nothing that you or your customers cannot check.' },
    { naslov: 'A short path.', opis: 'You message us on WhatsApp, we answer personally.' },
  ],
}

// Company facts in one place, for people and search engines; the same as the JSON-LD (JsonLd.jsx).
export const ukratko = {
  nad: 'In short',
  naslov: 'Hunar at a glance.',
  stavke: [
    { pojam: 'Who we are', opis: [`Hunar (hunar.ba), a web studio from Bosnia and Herzegovina, run by ${vlasnik}. We used to work under the name WebStudioH.`] },
    {
      pojam: 'What we build',
      opis: ['Websites, online stores and custom systems: sync with marketplaces (OLX, Ananas) and suppliers, online booking, B2B portals, SEO, AI chatbots, hosting and maintenance.'],
    },
    { pojam: 'Who for', opis: ['Companies across Bosnia and Herzegovina, and companies abroad in English.'] },
    { pojam: 'Clients', opis: ['Sites we built and still maintain today, for the same companies.'] },
    {
      pojam: 'Work',
      opis: [
        { tekst: 'mrt.ba', put: '/en/work/mrt' },
        ', a tool store synced with OLX, the largest classifieds site in Bosnia, ',
        { tekst: 'SmartTime', put: '/en/work/smarttime' },
        ', a watch store with online booking, ',
        { tekst: 'caneras.ba', put: '/en/work/caneras' },
        ', a brand site for electric bikes, and many more projects.',
      ],
    },
    {
      pojam: 'Contact',
      opis: [
        'WhatsApp and phone ',
        { tekst: '+387 60 3000 751', href: contact.phoneHref },
        ', email ',
        { tekst: contact.email, href: `mailto:${contact.email}` },
        `. Available ${dostupnost.en}.`,
      ],
    },
    { pojam: 'The mark', opis: ['Two identical letters from our name, u and n, joined in a loop: your company and your customers.'] },
  ],
}

export const poziv = {
  nad: 'Message us',
  naslov: 'Have a business that deserves a good website?',
  opis: 'Tell us what you sell and what you need. We answer personally.',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
}
