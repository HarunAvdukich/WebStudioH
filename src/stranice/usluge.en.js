// English Services page (/en/services), same shape as usluge.js. Written for companies
// outside Bosnia and Herzegovina, so local terms (OLX, Ananas, cash on delivery) are
// explained. Services without a finished example (mobile apps, redesign) are offered,
// never presented as done work. Every number carries its date.

import { odrzavanjeCijena } from '../odrzavanje.js'
import { olxVeza } from '../dodaci.js'
import { oglasiMrt } from '../brojke.js'

export const jezik = 'en'

const olx = oglasiMrt('en')
export const put = '/en/services'

export const seo = {
  naslov: 'Services · Websites, online stores, apps and SEO · Hunar',
  opis: 'Websites, online stores, SEO, online booking, AI chatbots, mobile apps, hosting and maintenance. One studio from design to upkeep.',
}

export const vrh = {
  nad: 'Services',
  naslov: 'From a first website to a system that runs itself.',
  uvod: 'Start with what you need today and add the rest when the business grows. Each service says what it starts from.',
}

export const stepenice = [
  {
    id: 'stranica',
    oznaka: 'Website',
    ime: 'Website and redesign',
    cijena: 'one page from 399 KM (about €204), more pages from 799 KM (about €409)',
    naslov: 'So customers find you and get it in thirty seconds.',
    stavke: [
      'Design made for your company, not a template',
      'Fast on phones, with a map and call and WhatsApp buttons',
      'You edit the text and images yourself',
      'Redesign: send us the link to your current site and we tell you what we would change and why',
    ],
    od: 'from 399 KM',
    korak: { dugme: 'I need a website', poruka: 'Hi, I am interested in a website. My business: ', put: '/en/work', vise: 'Our work' },
    slike: {
      vrsta: 'racunar',
      opis: 'caneras.ba, a brand website for electric bikes',
      lista: [{ src: '/project-caneras.webp', w: 1200, h: 769, alt: 'The caneras.ba home page on a desktop: electric bikes and scooters' }],
    },
  },
  {
    id: 'shop',
    oznaka: 'Online store',
    ime: 'Online store',
    cijena: 'from 899 KM (about €460)',
    naslov: 'A shop that stays open after you close.',
    stavke: [
      'Catalogue with filters and search, and a cart that works on phones',
      'Cash on delivery and bank transfer, cards with a payment processor contract',
      'Pages for delivery, returns and complaints',
    ],
    uzivo: { tekst: 'See it live:', linkovi: [{ ime: 'mrt.ba', url: 'https://mrt.ba' }, { ime: 'smarttime.ba', url: 'https://smarttime.ba' }] },
    od: 'from 899 KM',
    korak: { dugme: 'Ask about your store', poruka: 'Hi, I am interested in an online store. I sell: ', put: '/en/pricing', vise: 'Packages' },
    slike: {
      vrsta: 'telefon',
      opis: 'A product on mrt.ba and on smarttime.ba, captured on a phone',
      lista: [
        { src: '/radovi/mrt-artikal.webp', w: 780, h: 1688, alt: 'A Stiga lawn mower on mrt.ba with the price, stock and the cart button' },
        { src: '/radovi/smarttime-sat.webp', w: 780, h: 1688, alt: 'A Casio watch on smarttime.ba with a photo gallery' },
      ],
    },
  },
  {
    id: 'seo',
    oznaka: 'SEO and links',
    ime: 'SEO and marketplace links',
    cijena: `in Online store Plus from 1,799 KM (about €920); for an existing store the OLX link is ${olxVeza.en}`,
    naslov: 'Less typing, more time for customers.',
    stavke: [
      "Listings on OLX, Bosnia's largest classifieds site, update from your store",
      'Your products also go to Ananas, a regional marketplace, and stock comes from suppliers',
      'SEO: a fast website, set up so Google understands what you offer',
    ],
    od: 'with Store Plus',
    korak: { dugme: 'Connect your store', poruka: 'Hi, I am interested in marketplace links and SEO. My site: ', put: '/en/work/mrt', vise: 'mrt.ba story' },
    igra: 'olx',
  },
  {
    id: 'sistemi',
    oznaka: 'Systems',
    ime: 'Systems and apps',
    cijena: 'booking from 499 KM (about €255), the rest is quoted',
    naslov: 'When you need more than a store.',
    stavke: [
      'Online booking: customers pick a service and time (example: smarttime.ba)',
      'An AI chatbot on your site (example: the Kobi assistant on mrt.ba)',
      'Business automations: supplier import, enquiries and reminders',
      'A mobile app for Android and iPhone, for your customers or your team',
      'A portal for wholesale customers (example: b2b.mrt.ba)',
    ],
    od: 'from 499 KM',
    korak: { dugme: 'Describe your need', poruka: 'Hi, I am interested in a system for my company. We need: ', put: '/en/work/smarttime', vise: 'SmartTime' },
    igra: 'termin',
  },
]

export const odrzavanje = {
  id: 'odrzavanje',
  oznaka: 'Maintenance',
  ime: 'Hosting and maintenance',
  cijena: `${odrzavanjeCijena.en.mjesecno}, only if you want it`,
  naslov: 'A website is finished only when it still works tomorrow.',
  stavke: [
    'Hosting, domain and business email',
    'Updates and regular backups',
    'Monitoring of email and orders, and small content changes',
    'Help when something gets stuck, from the studio that built the site',
  ],
  od: odrzavanjeCijena.en.mjesecno,
  korak: { dugme: 'Ask about maintenance', poruka: 'Hi, I am interested in hosting and maintenance. My site: ', put: '/en/contact', vise: 'Contact us' },
}

export const igre = {
  olx: {
    nad: 'Try it',
    naslov: 'Change the price, and the listing updates itself.',
    trgovina: 'Your store',
    oglas: 'Listing on OLX',
    artikal: 'Lawn mower, 53 cm',
    alt: 'Stiga petrol lawn mower from the mrt.ba store',
    cijena: 'Price',
    zaliha: 'Stock',
    valuta: '€',
    naStanju: 'In stock: {n}',
    nema: 'Out of stock',
    azurirano: 'updated just now',
    manje: 'Decrease',
    vise: 'Increase',
    napomena: `Illustration. On mrt.ba this runs ${olx.o.broj} listings (checked ${olx.o.datum}).`,
  },
  termin: {
    nad: 'Try it',
    naslov: 'Click a free time slot.',
    usluga: 'Engraving',
    dani: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    daniPuni: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    sati: ['09:00', '10:00', '11:00', '13:00'],
    zakazano: 'Booked ✓',
    zauzeto: 'taken',
    napomena: 'Illustration. This is how customers book engraving on smarttime.ba.',
  },
}

export const vodic = {
  nad: 'Guide',
  naslov: 'Not sure where to start?',
  uvod: 'Two questions, and we tell you what you need.',
  prvo: {
    pitanje: 'What do you sell?',
    odgovori: [
      { id: 'usluge', tekst: 'Services (repairs, salons, trades)', uPoruci: 'I sell services' },
      { id: 'proizvode', tekst: 'Products', uPoruci: 'I sell products' },
    ],
  },
  usluge: {
    pitanje: 'Do you book appointments with customers?',
    odgovori: [
      { id: 'da', tekst: 'Yes, every day', uPoruci: 'I book appointments with customers' },
      { id: 'ne', tekst: 'No', uPoruci: 'I do not book appointments' },
    ],
  },
  proizvode: {
    pitanje: 'Do you also sell on marketplaces or buy stock from suppliers?',
    odgovori: [
      { id: 'da', tekst: 'Yes', uPoruci: 'I also sell on marketplaces or buy from suppliers' },
      { id: 'ne', tekst: 'No, only in the shop', uPoruci: 'I sell only in the shop' },
    ],
  },
  preporuke: {
    termini: { stepenica: 4, ime: 'online booking', opis: 'Customers pick the service and time themselves, even when you are closed. Like smarttime.ba.' },
    stranica: { stepenica: 1, ime: 'a website', opis: 'So customers find you and get it in thirty seconds. Booking can be added later.' },
    olx: { stepenica: 3, ime: 'an online store with marketplace links', opis: 'A store that keeps listings and stock up to date by itself. Like mrt.ba.' },
    shop: { stepenica: 2, ime: 'an online store', opis: 'Start with the store, and add the links when the business grows.' },
  },
  vama: 'You need:',
  posalji: 'Send the answers on WhatsApp',
  ponovo: 'Start over',
  korak: 'Question {n} of 2',
  poruka: 'Hi! {odgovori}. The guide on hunar.ba suggested: {preporuka}. Can we talk?',
}

export const poziv = {
  nad: 'Message us',
  naslov: 'Describe your business in two sentences.',
  opis: 'We suggest where to start. We answer personally.',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
}
