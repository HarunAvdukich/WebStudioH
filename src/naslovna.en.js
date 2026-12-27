// English home page (/en), same shape as naslovna.js. Written for companies outside Bosnia and
// Herzegovina, so local terms (OLX, KM) are explained. No long dashes.
import { contact, vlasnik, dostupnost } from './data.js'
import { narudzba } from './stranice/cijene.en.js'
import { oglasiMrt, satoviSmarttime, datum } from './brojke.js'
import { odrzavanjeCijena } from './odrzavanje.js'
import { placanje, PRVA, OSTATAK } from './placanje.js'

const olx = oglasiMrt('en')
const satovi = satoviSmarttime('en')
const wa = (tekst) => `${contact.whatsapp}?text=${encodeURIComponent(tekst)}`

// "from 399 KM (about €204)": the KM is pegged at 1.95583 to the euro.
const cijena = (ime) => narudzba.kartice.find((k) => k.ime === ime).cijena.od
const eur = (km) => Math.round(Number(km.replace(/\D/g, '')) / 1.95583)
const od = (ime) => `${cijena(ime)} (about €${eur(cijena(ime))})`

export const jezik = 'en'
export const put = '/en'
export const telefon = '+387 60 3000 751'
export const WA = wa('Hi, I run a company and I am interested in a website. Can we talk?')

export const meni = [
  { ime: 'Services', link: '/en/services' },
  { ime: 'Work', link: '/en/work' },
  { ime: 'Pricing', link: '/en/pricing' },
  { ime: 'About', link: '/en/about' },
  { ime: 'Contact', link: '/en/contact' },
]

const SKICA = wa('Hi, I would like a free sketch of a website for my company.')

export const ui = {
  pocetna: 'Hunar, home', glavniMeni: 'Main menu', meni: 'Menu', otvori: 'Open menu', zatvori: 'Close menu', jezik: 'Language',
  skica: { tekst: 'Get a free sketch of your website', link: SKICA, van: true },
  whatsapp: 'Message us on WhatsApp',
}

export const hero = {
  znacka: 'Web studio from Bosnia and Herzegovina',
  naslov: ['See your website', 'before you', 'pay anything'],
  uvod: ['Websites and online stores for companies in Bosnia and abroad.', 'Type in your company name and see right away what your website could look like. We make the real sketch for free.'],
  rade: 'Already live:',
  kuke: [
    { b: `From 399 KM`, s: `a one-page website, about €${eur('399')}` },
    { b: 'Ready in 2 days', s: 'once you send the text and photos' },
  ],
}

export const radovi = {
  naslov: ['Websites that', 'already sell.'],
  opis: 'Open them on your phone. Under each one is what the company we built it for says about it.',
  studija: 'How we built it',
  otvori: 'Open',
  lista: [
    {
      id: 'mrt', nad: 'Tools and equipment', ime: 'mrt.ba', put: '/en/work/mrt',
      opis: 'An online store synced with OLX, the biggest marketplace in Bosnia, with a separate portal for trade customers and an assistant that answers at night too.',
      broj: olx.o.broj, uz: `${olx.aktivni} on OLX`, datum: olx.o.datum,
      slika: { src: '/radovi/mrt-artikal.webp', w: 780, h: 1688, alt: 'A Stiga lawn mower on mrt.ba with the price and the cart button, a phone screenshot' },
    },
    {
      id: 'smarttime', nad: 'Watches', ime: 'smarttime.ba', put: '/en/work/smarttime',
      opis: 'An online store where customers order a watch and book repairs or engraving themselves, without a call.',
      broj: satovi.s.broj, uz: `${satovi.satovi} in the catalogue`, datum: satovi.s.datum,
      slika: { src: '/radovi/smarttime-sat.webp', w: 780, h: 1688, alt: 'A Casio watch on smarttime.ba with a photo gallery, a phone screenshot' },
    },
    {
      id: 'caneras', nad: 'E-bikes and scooters', ime: 'caneras.ba', put: '/en/work/caneras', siroko: true,
      opis: 'A brand website where customers filter the models and compare them in a table.',
      broj: '4', uz: 'models in the catalogue', datum: datum('2026-11-20', 'en'),
      slika: { src: '/project-caneras.webp', w: 1200, h: 769, alt: 'The caneras.ba home page on a desktop: Caneras e-bikes and scooters' },
    },
  ],
  jos: ['And quite a few more.', 'Ask us for an example from your line of business.'],
  svi: { tekst: 'All work', link: '/en/work' },
}

export const usluge = {
  naslov: ['You know the price', 'before we talk.'],
  opis: 'Starting prices are the same for everyone. The exact amount goes into the quote, before we start. KM is the Bosnian mark, pegged to the euro.',
  lista: [
    { ime: 'Website', opis: 'Customers see in half a minute what you do and how to reach you.', cijena: od('Website'), link: '/en/services' },
    { ime: 'Online store', opis: 'Catalogue, cart and payment. Orders come in even when you are closed.', cijena: od('Online store'), link: '/en/services' },
    { ime: 'Online booking', opis: 'Clients pick a service and a time themselves, around the clock.', cijena: od('Online booking'), link: '/en/services' },
    { ime: 'Marketplace and supplier links', opis: 'Enter a product once, and listings, prices and stock update themselves.', cijena: 'quoted', link: '/en/services' },
    { ime: 'AI chatbot, app, B2B portal', opis: 'For when you need more than a website.', cijena: 'quoted', link: '/en/services' },
    { ime: 'Maintenance and hosting', opis: 'Only if you want it. Without it you pay just the domain and hosting.', cijena: odrzavanjeCijena.en.mjesecno, link: '/en/pricing' },
  ],
  sve: { tekst: 'All packages and prices', link: '/en/pricing' },
}

export const koraci = {
  naslov: ['You pay only', 'after you see it.'],
  opis: placanje.en.kratko,
  placate: 'You pay',
  lista: [
    { ime: 'Sketch', opis: 'Send your company name and what you do. You get a link with the sketch and open it on your phone.', iznos: '€0' },
    { ime: 'Quote', opis: 'The price, the deadline and a list of what you get, in writing before we start.', iznos: '€0' },
    { ime: 'Demo version', opis: 'You look at your real website on a test link and tell us what to change.', iznos: `${PRVA}%`, puno: true },
    { ime: 'Launch', opis: 'We set up the domain, hosting and Google. The site, the content and the domain are yours.', iznos: `${OSTATAK}%`, puno: true },
    { ime: '30 days of support', opis: 'Small changes and questions in the first month are part of the price.', iznos: '€0' },
  ],
  uz: [
    { naslov: 'Already have a website?', tekst: 'Send us the link and we tell you what slows it down.', dugme: 'Send the link', link: wa('Hi, I have a website and I would like a free review: '), van: true },
    { naslov: 'Not in Bosnia?', tekst: 'We work in English, by message and by call, in Central European Time.', dugme: 'Write to us', link: '/en/contact' },
    { naslov: 'Not sure what you need?', tekst: 'Describe your business in two sentences, and we tell you what you do not need too.', dugme: 'Describe it', link: wa('Hi, here is what my company does: '), van: true },
  ],
}

export const ko = {
  naslov: ['You talk to the one', 'who builds it.'],
  ime: vlasnik,
  uloga: 'runs Hunar',
  tekst: 'Design, code, hosting and maintenance happen in the same studio. So you have one number for everything, and we still look after the websites you saw above.',
  vrijeme: `We are available ${dostupnost.en}, weekends and holidays included. Write whenever it suits you.`,
  vise: { tekst: 'More about Hunar', link: '/en/about' },
}

export const mjerenja = {
  naslov: 'You can measure our home page yourself.',
  opis: 'Google Lighthouse on desktop and Qualys SSL Labs, {datum}',
  stavke: { brzina: 'speed', pristupacnost: 'accessibility', seo: 'SEO', veza: 'secure connection' },
  dugme: 'Measure it',
}

// Industry and city pages exist only in Bosnian.
export const djelatnosti = null
export const gradovi = null

export const pitanja = {
  naslov: ['Before you', 'message us.'],
  opis: 'If your question is not here, send it on WhatsApp.',
  dugme: 'Ask a question',
  lista: [
    { q: 'How much does a website cost?', a: `A one-page website is ${od('Website')}, a website with more pages from 799 KM, an online store ${od('Online store')} and online booking ${od('Online booking')}. The exact amount depends on the number of pages, marketplace links and supplier imports. It goes into the quote before we start.` },
    { q: placanje.en.pitanje, a: placanje.en.odgovor },
    { q: 'How long does it take?', a: 'A website, a store or a booking page is ready 2 days after you send the text and photos. A store with marketplace links and supplier imports takes longer, and the deadline is in the quote.' },
    { q: 'Do you work with companies outside Bosnia and Herzegovina?', a: 'Yes. We agree everything in English, by message or by call, and the website can be in the language of your customers.' },
    { q: 'Do I pay anything every month?', a: `You pay for the build once. Maintenance with hosting and a domain is ${odrzavanjeCijena.en.mjesecno} and you take it only if you need it. A domain and hosting without maintenance are listed separately in the quote.` },
    { q: 'Can I change the content myself?', a: 'Yes. You change text, photos and products yourself, and we help when you need it. The website, the domain and the materials are yours.' },
  ],
}

export const poziv = {
  naslov: 'Tell us what you need. We tell you what it costs.',
  opis: 'Write what your company does. After a short talk we send a plan and a price, no strings attached.',
  kanali: [
    { vrsta: 'skica', ime: 'Get a free sketch', opis: 'Before you pay anything', link: SKICA, van: true },
    { vrsta: 'whatsapp', ime: 'WhatsApp', opis: 'The fastest way to reach us', link: WA, van: true },
    { vrsta: 'viber', ime: 'Viber', opis: telefon, link: contact.viber },
    { vrsta: 'mail', ime: 'Email', opis: contact.email, link: `mailto:${contact.email}` },
  ],
}

export const podnozje = {
  opis: 'Websites, online stores and custom systems, from Bosnia and Herzegovina.',
  ko: `Hunar is run by ${vlasnik}.`,
  vrijeme: dostupnost.en,
  stupci: [
    { ime: 'Hunar', linkovi: [['Services', '/en/services'], ['Work', '/en/work'], ['Pricing', '/en/pricing'], ['About', '/en/about']] },
    { ime: 'Work', linkovi: [['mrt.ba', '/en/work/mrt'], ['SmartTime', '/en/work/smarttime'], ['Caneras', '/en/work/caneras']] },
  ],
  kontakt: 'Contact',
  privatnost: ['Privacy', '/en/privacy'],
}
