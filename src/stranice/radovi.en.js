// English Work page (/en/work) and case studies (/en/work/<slug>), same shape as radovi.js.
// Local terms are explained: OLX is the largest classifieds site in Bosnia and Herzegovina,
// Ananas a large online marketplace in the region. Every number carries its date.

import { katalogMrt, oglasiMrt, satoviSmarttime } from '../brojke.js'
import { recenzije } from '../recenzije.js'

export const jezik = 'en'

// Store figures (P1): refreshed at build time, each with the date it was checked.
const kat = katalogMrt('en')
const olx = oglasiMrt('en')
const st = satoviSmarttime('en')
export const put = '/en/work'

export const seo = {
  naslov: 'Work · mrt.ba, SmartTime and caneras.ba · Hunar',
  opis: 'Work you can check: mrt.ba linked to OLX, SmartTime with online booking, caneras.ba and Pizzeria Toto in Vienna, with its menu on a phone.',
}

export const vrh = {
  nad: 'Work',
  naslov: 'Work you can open and check yourself.',
  uvod: 'Open them on your phone, browse the catalogue, look at the cart. We have worked on many more, so ask us for an example from your line of business.',
}

export const kartica = {
  kursor: 'See the work',
  kako: 'How it was built',
  vise: 'More about it',
  otvori: 'Open {ime}',
  listajte: 'Scroll',
}

export const radovi = [
  {
    slug: 'mrt',
    ime: 'mrt.ba',
    oznaka: 'Tools, machines and equipment',
    opis: 'A catalogue from several suppliers, OLX listings that update themselves, a feed for Ananas, a B2B portal and the Kobi assistant.',
    // The problem solved, in one sentence (Work and About), from the client quote and the case text.
    rijeseno: 'They enter a product once, so prices and stock are no longer copied to OLX by hand.',
    url: 'https://mrt.ba',
    seo: {
      naslov: 'mrt.ba: a tool store linked to OLX · Hunar',
      opis: 'How we built mrt.ba: a tool store with thousands of products, OLX listings that update themselves, supplier import, a marketplace feed and a B2B portal.',
    },
    naslov: 'mrt.ba: thousands of products, and OLX keeps itself up to date.',
    uvod: `Motor Remont Trade sells tools, machines, garden and farm equipment in Bosnia and Herzegovina. We linked almost the entire catalogue to OLX. They had ${olx.o.broj} ${olx.aktivni} on ${olx.o.datum}, and manage prices, stock and descriptions from the online store.`,
    napravili: [
      'A WooCommerce store with a theme written only for mrt.ba',
      'Import of catalogue, prices and stock from several suppliers',
      'An OLX link: products are posted and updated by themselves',
      'A feed for Ananas, a large online marketplace in the region',
      'A B2B portal for wholesale, b2b.mrt.ba',
      'An AI editor in the admin and the Kobi assistant on the site',
      'Hosting, caching and maintenance',
    ],
    brojke: [
      { do: kat.a.vrijednost, opis: kat.imenica, datum: `checked ${kat.a.datum}` },
      { do: olx.o.vrijednost, opis: `${olx.imenica} that update themselves`, datum: `checked ${olx.o.datum}` },
      { do: 14, poslije: ' s', opis: 'from a new price in the store to the OLX listing', datum: 'tested 6 Oct 2026' },
    ],
    citat: {
      tekst: recenzije.mrt.en,
      ko: 'mrt.ba (translated from Bosnian)',
    },
    slika: { src: '/project-mrt.webp', width: 1200, height: 769, alt: 'The mrt.ba home page on a desktop: a catalogue of tools, machines and equipment' },
    snimci: [
      { src: '/radovi/mrt-artikal.webp', width: 780, height: 1688, alt: 'The Stiga Combi 53 SQ lawn mower on mrt.ba at 799 KM, a phone screenshot', opis: 'Product on mrt.ba' },
      { src: '/radovi/mrt-olx.webp', width: 780, height: 1688, alt: 'The same Stiga Combi 53 SQ lawn mower as an OLX listing from Brčko, 799 KM, a phone screenshot', opis: 'The same product as an OLX listing' },
    ],
    snimciNaslov: 'Same product, same price, on mrt.ba and on OLX.',
    snimciOpis: 'Same product, same price: the Stiga Combi 53 SQ mower on mrt.ba and as an OLX listing. Captured on a phone on 29 Sep 2026.',
    igra: 'olx',
    poziv: { naslov: 'Do you also sell on marketplaces?', opis: 'We can link your store so that listings run by themselves.' },
  },
  {
    slug: 'smarttime',
    ime: 'SmartTime',
    oznaka: 'Watches, engraving and repairs',
    opis: 'Customers pick a watch on their phone and book an engraving or repair slot themselves.',
    rijeseno: 'Customers order a watch on their phone and book a service or engraving without calling.',
    url: 'https://smarttime.ba',
    seo: {
      naslov: 'SmartTime: a watch store with online booking · Hunar',
      opis: 'How we built SmartTime: a store with over 500 watches, pages for engraving and repairs, and appointment booking right on the site, no phone calls.',
    },
    naslov: 'SmartTime: a watch on your phone, a booking without a phone call.',
    uvod: 'SmartTime sells wristwatches and does engraving and repairs. They needed a store where customers easily find a watch on their phone and book an appointment themselves.',
    napravili: [
      'A WooCommerce store with a catalogue and filters',
      'Appointment booking for engraving and watch repair',
      'Dedicated pages for engraving and repairs',
      'Google reviews on the home page',
      'Secure checkout and maintenance',
    ],
    brojke: [
      { do: st.a.vrijednost, opis: `products, ${st.s.broj} of them wristwatches`, datum: `checked ${st.a.datum}` },
      { do: 17, opis: 'watch brands', datum: 'checked 1 Oct 2026' },
      { do: 35, opis: 'Google reviews on the home page', datum: 'checked 1 Oct 2026' },
    ],
    mjerac: { vrijednost: 89, poslije: '', udio: 0.89, opis: 'PageSpeed, desktop, smarttime.ba', datum: 'Lighthouse, median of three runs, 27 Sep 2026', izmjeri: 'https://smarttime.ba/' },
    citat: {
      tekst: recenzije.smarttime.en,
      ko: 'SmartTime (translated from Bosnian)',
    },
    slika: { src: '/project-smarttime.webp', width: 1200, height: 769, alt: 'The smarttime.ba home page on a desktop: a catalogue of wristwatches' },
    snimci: [
      { src: '/radovi/smarttime-sat.webp', width: 780, height: 1688, alt: 'The Casio F-91W watch on smarttime.ba, a product page on a phone', opis: 'Product page' },
      { src: '/radovi/smarttime-termin.webp', width: 780, height: 1688, alt: 'Appointment booking on smarttime.ba: choosing a service, e.g. a watch battery change', opis: 'Appointment booking' },
    ],
    snimciNaslov: 'A watch and a booking, both on a phone.',
    snimciOpis: 'A product page and appointment booking on smarttime.ba. Captured on a phone on 29 Sep 2026.',
    igra: 'termin',
    poziv: { naslov: 'Do you sell services, not only products?', opis: 'Appointment booking can work for you too.' },
  },
  {
    slug: 'caneras',
    ime: 'caneras.ba',
    oznaka: 'Electric bikes and scooters',
    opis: 'A brand site with model filters, a page for each model and a comparison table. Buying happens on mrt.ba.',
    rijeseno: 'Buyers compare the models in a table and see right away which one suits them. The brand is represented by Motor Remont Trade, the same client as mrt.ba.',
    url: 'https://caneras.ba',
    seo: {
      naslov: 'caneras.ba: a brand site for electric bikes · Hunar',
      opis: 'How we built caneras.ba: the Caneras brand site with model filters and a comparison table, custom built without a database.',
    },
    naslov: 'caneras.ba: four models, one comparison table.',
    uvod: 'Caneras makes electric bikes, scooters and tricycles, represented in Bosnia and Herzegovina by Motor Remont Trade. They needed a brand site where buyers compare models and find support, then buy on mrt.ba.',
    napravili: [
      'A custom brand site, without a database',
      'Model filters: bikes, scooters and tricycles',
      'A view of each model with its details',
      'A model comparison table',
      'Support and service questions',
      'A link to buy on mrt.ba',
    ],
    brojke: [
      { do: 4, opis: 'models in the catalogue', datum: 'checked 20 Nov 2026' },
      { do: 3, opis: 'vehicle types in the filters', datum: 'checked 20 Nov 2026' },
    ],
    citat: {
      tekst: recenzije.caneras.en,
      ko: 'caneras.ba',
    },
    slika: { src: '/project-caneras.webp', width: 1200, height: 769, alt: 'The caneras.ba home page on a computer: Caneras electric bikes and scooters' },
    snimci: [
      { src: '/radovi/caneras-modeli.webp', width: 780, height: 1688, alt: 'Caneras models with filters on caneras.ba, phone screenshot', opis: 'Models with filters' },
      { src: '/radovi/caneras-poredjenje.webp', width: 780, height: 1688, alt: 'Model comparison table on caneras.ba, phone screenshot', opis: 'Model comparison' },
    ],
    snimciNaslov: 'Models and comparison, both on a phone.',
    snimciOpis: 'Models with filters and the comparison table on caneras.ba. Captured on a phone on 20 Nov 2026.',
    poziv: { naslov: 'Representing a brand?', opis: 'We can build a site where buyers compare models and know where to buy.' },
  },
  {
    slug: 'pizzeria-toto',
    ime: 'Pizzeria Toto',
    koga: 'Pizzeria Toto',
    oznaka: 'Restaurant in Vienna',
    opis: 'We reworked an existing restaurant site: a menu you can read on a phone, delivery through three services and booking with one call.',
    rijeseno: 'The printed menu now reads well on a phone, with prices and allergens.',
    url: 'https://pizzeria-toto-wien.com',
    seo: {
      naslov: 'Pizzeria Toto: a restaurant site with its menu · Hunar',
      opis: 'How we reworked the site of Pizzeria Toto in Vienna: a 90-item menu with prices and allergens, delivery links and booking by phone.',
    },
    naslov: 'Pizzeria Toto: the printed menu, now on a phone.',
    uvod: 'Pizzeria Toto is a restaurant in Vienna. They already had a site, and in December 2026 we reworked it around what guests look for: the menu, the opening hours and the phone number.',
    napravili: [
      'The printed menu moved online, with prices, descriptions and allergens',
      'A new home page with photos of their pizzas',
      'Ordering explained in three steps, with links to Wolt, foodora and Lieferando',
      'Booking with one tap: the button calls the restaurant',
      'The same content in German and English',
      'Titles, descriptions and restaurant data for Google',
    ],
    brojke: [
      { do: 90, opis: 'items on the menu', datum: 'checked 27 Dec 2026' },
      { do: 3, opis: 'delivery services', datum: 'checked 27 Dec 2026' },
    ],
    slika: { src: '/project-pizzeria-toto.webp', width: 1200, height: 769, alt: 'The Pizzeria Toto home page on a computer: booking and menu buttons, opening hours and address' },
    snimci: [
      { src: '/radovi/pizzeria-toto-jelovnik.webp', width: 780, height: 1688, alt: 'The Pizzeria Toto menu on a phone: pizzas with a photo, price, ingredients and allergens', opis: 'The menu' },
      { src: '/radovi/pizzeria-toto-pizze.webp', width: 780, height: 1688, alt: 'The Pizzeria Toto home page on a phone: a Margherita with its photo and price, and a call button below', opis: 'Pizzas on the home page' },
    ],
    snimciNaslov: 'The menu and the pizzas, both on a phone.',
    snimciOpis: 'The menu and the home page on pizzeria-toto-wien.com. Captured at phone size on 27 Dec 2026.',
    poziv: { naslov: 'Running a restaurant or a café?', opis: 'Send us a photo of your menu and we will show you how it would look on a phone.' },
  },
  {
    slug: 'urez',
    ime: 'urez.ba',
    oznaka: 'Custom engraving',
    opis: 'Our own store for personalised engravings. In progress, online soon.',
    uIzradi: 'In progress',
    seo: {
      naslov: 'urez.ba: an engraving store in progress · Hunar',
      opis: 'urez.ba is the Hunar studio’s own store for personalised engraved products, currently in progress.',
    },
    naslov: 'urez.ba: our engraving store, in progress.',
    uvod: 'urez.ba is our own store for personalised engraved products. We are building it now; once it is online, its story and numbers will be here, like with the other work.',
    napravili: ['Personalised engraved products', 'The Hunar studio’s own store', 'Online soon'],
    poziv: { naslov: 'The next card could be your company.', opis: 'Tell us what you sell and what you need. We answer personally.' },
  },
]

export const studija = {
  kako: 'How we did it',
  mrvice: { pocetna: 'Home', radovi: 'Work' },
  napravili: 'What we built',
  brojke: 'Numbers',
  klijent: 'In the client’s words',
  snimci: 'Phone screenshots',
  povucite: 'Drag',
  lupa: 'Move the mouse over a screenshot',
  uvecaj: 'Enlarge screenshot',
  zatvori: 'Close',
  probajte: 'Try it',
  svi: 'All work',
  otvori: 'Open {ime}',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
  nad: 'Your business',
}

// Working trial systems with an invented company and data. Screens by scripts/snimci-djelatnosti.py.
export const probe = {
  naslov: 'Try these systems too.',
  uvod: 'We built them so you can see how they work before you order anything. The companies, clients and timetable are invented, everything can be clicked, and the text is in Bosnian.',
  lista: [
    { slika: '/radovi/proba-raspored.webp', alt: 'Barber schedule on a phone: appointments by the hour, free slots and takings of the day, invented data', naslov: 'Schedule for a salon', tekst: 'Clients book on their own, and the barber sees the day, free slots and takings on a phone.', link: { put: '/demo-termini.html#raspored', ime: 'Open the schedule' } },
    { slika: '/radovi/proba-karte.webp', alt: 'Bus tickets on a phone: departures, choice of day and ticket price, invented carrier', naslov: 'Tickets for a bus line', tekst: 'Passengers pick a departure and a seat, and the carrier sees the passenger list.', link: { put: '/demo-prevoz.html', ime: 'Buy a trial ticket' } },
    { slika: '/radovi/proba-kalkulator.webp', alt: 'Vehicle registration calculator on a phone: choice of region and vehicle details', naslov: 'Registration calculator', tekst: 'Drivers enter the vehicle details and see every item they pay, for all of Bosnia and Herzegovina.', link: { put: '/kalkulator-registracije.html', ime: 'Calculate' } },
  ],
}

export const poziv = {
  nad: 'Your work',
  naslov: 'The next card could be your company.',
  opis: 'Tell us what you sell and what you need. We answer personally.',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
}
