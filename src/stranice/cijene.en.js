// English Pricing page (/en/pricing), same shape as cijene.js. Starting prices match the
// ads: Discounted (-40%) after Black Friday (from 5 Dec 2026, no end date); everything else is quoted.

import { oglasiMrt } from '../brojke.js'
import { placanje, PRVA, OSTATAK } from '../placanje.js'

export const jezik = 'en'

const olx = oglasiMrt('en')
export const put = '/en/pricing'

export const seo = {
  naslov: 'Website from 399 KM, online store from 899 KM · Hunar',
  opis: 'A website from 399 KM, an online store from 899 KM, online booking from 499 KM. Ready in 2 days, with a free sketch first.',
}

export const vrh = {
  nad: 'Pricing',
  naslov: 'Clear starting prices. Ready in days, not months.',
  uvod: 'A website from 399 KM, an online store from 899 KM and online booking from 499 KM (1 EUR is about 1.96 KM). Ready 2 days after you send the text and photos. ' + placanje.en.kratko,
}

export const razgovor = {
  nad: 'How it goes',
  naslov: 'From the first message to launch.',
  koraci: [
    { naslov: 'You tell us what you need.', opis: 'WhatsApp, phone or email. We only ask what changes the job: products, marketplaces, bookings.' },
    { naslov: 'You get a sketch and a quote.', opis: 'Free. The quote says what you get, what it costs and when it is ready.' },
    { naslov: `You see the demo version and pay the first ${PRVA}%.`, opis: 'The website is on a test link. You tell us what to change.' },
    { naslov: `You pay the remaining ${OSTATAK}% and the site goes live.`, opis: 'We set up the domain, hosting and Google, and the access is yours.' },
  ],
  kontakt: { ime: 'Hunar', status: 'we answer personally' },
  pise: 'typing',
  poruke: [
    { od: 'vi', korak: 0, tekst: 'Hi, I sell tools and need an online store. I have about 500 products.' },
    { od: 'mi', korak: 0, tekst: 'Hi! Do you have marketplace listings, and do you get stock from suppliers?' },
    { od: 'vi', korak: 0, tekst: 'Yes, from two suppliers.' },
    { od: 'mi', korak: 1, dokument: { ime: 'Sketch and quote', opis: 'what you get, price, deadline' } },
    { od: 'vi', korak: 1, tekst: 'Deal.' },
    { od: 'mi', korak: 2, tekst: 'The demo version is ready, here is the link. Open it on your phone.' },
    { od: 'vi', korak: 2, tekst: 'Great. Just make the phone number bigger.' },
    { od: 'mi', korak: 3, tekst: 'Changed. The website is now on your domain.' },
  ],
  oznaka: 'An example conversation. Not a real client chat.',
}

export const narudzba = {
  nad: 'What you can order',
  naslov: 'Pick a package, see the website in 2 days.',
  akcija: { oznaka: 'Discounted', tekst: 'A website from 399 KM instead of 669 KM (-40%). You get a free sketch before you decide.' },
  bilo: 'was',
  rok: 'ready in 2 days',
  dugme: 'Order',
  poruka: 'Hi, I am interested in {usluga}. Can we talk?',
  kartice: [
    {
      ime: 'Website', paket: 'Basic', cijena: { od: 'from 399 KM', bilo: '669 KM' }, uPoruci: 'a website',
      opis: 'For companies and associations that need a clean, fast website. A redesign works too.',
      stavke: ['custom design, for phone and desktop', 'contact, map and WhatsApp messages', 'basic SEO, so Google finds you', '30 days of support'],
    },
    {
      ime: 'Online store', paket: 'Basic', cijena: { od: 'from 899 KM', bilo: '1,499 KM' }, uPoruci: 'an online store',
      opis: 'For retailers who want to sell online, even when the shop is closed.',
      stavke: ['catalogue and cart', 'cash on delivery and bank transfer', 'you change products and prices yourself', '30 days of support'],
    },
    {
      ime: 'Online booking', paket: 'Basic', cijena: { od: 'from 499 KM', bilo: '829 KM' }, uPoruci: 'online booking',
      opis: 'For salons, barbers and clinics that lose time on phone calls.',
      stavke: ['clients pick a service and a time themselves', 'booking around the clock, even while you work', 'you see the schedule on your phone', '30 days of support'],
    },
    { ime: 'Store with marketplace links', cijena: { od: 'quoted' }, opis: 'Everything in the online store, plus OLX listings that update themselves, a feed for Ananas and supplier import. A B2B portal if you need one.' },
    { ime: 'Custom system', cijena: { od: 'quoted' }, opis: 'An AI chatbot, a mobile app or a B2B portal built around how you work.' },
  ],
}

export const plus = {
  nad: 'Plus package',
  naslov: 'When you need more, there is Plus.',
  uvod: 'Every service also comes as a stronger package. You get everything in the basic package, and a lot more on top.',
  oznaka: 'Plus',
  sve: 'Everything in basic, and:',
  dokaz: { tekst: `We built the OLX-linked online store for mrt.ba: ${olx.o.broj} ${olx.aktivni} (checked ${olx.o.datum}).`, ime: 'See the case study', put: '/en/work/mrt' },
  paketi: [
    { ime: 'Website Plus', cijena: 'from 799 KM', stavke: ['more pages, a gallery and news', 'an English or German version, for the diaspora and foreign buyers', 'a set up Google profile, stronger SEO and visitor statistics', 'domain and hosting for the first year', '3 months of maintenance'] },
    { ime: 'Online store Plus', cijena: 'from 1,799 KM', stavke: ['OLX listings that update themselves and a feed for Ananas', 'product import from suppliers', 'card payments, once you have a contract with a bank', 'we enter the products for you', 'coupons and sales', 'order alerts on Viber or WhatsApp', 'domain and hosting for the first year, 3 months of maintenance'] },
    { ime: 'Online booking Plus', cijena: 'from 999 KM', stavke: ['more staff and chairs', 'a reminder to the client a day before', 'deposits and gift vouchers', 'booking statistics for the owner', 'a salon website along with booking'] },
  ],
}

// Calculator (/en/pricing): amounts are the same as in the cards and the Plus package above.
export const kalkulator = {
  nad: 'Work it out yourself',
  naslov: 'What will it cost you?',
  uvod: 'Pick a service and a package. The price is a starting price, and we give the exact amount before we begin.',
  usluge: [
    { id: 'stranica', ime: 'Website', osnovno: 399, plus: 799 },
    { id: 'shop', ime: 'Online store', osnovno: 899, plus: 1799 },
    { id: 'zakazivanje', ime: 'Online booking', osnovno: 499, plus: 999 },
  ],
  paketi: { osnovno: 'Basic', plus: 'Plus' },
  uslugaOznaka: 'Service',
  paketOznaka: 'Package',
  odrzavanje: { ime: 'Add maintenance and hosting', mjesecno: 99 },
  jednokratno: 'Build, once',
  mjesecno: 'Maintenance, monthly',
  nema: 'not needed',
  od: 'from',
  valuta: 'KM',
  napomena: 'The Plus packages for the website and the online store include hosting for the first year and 3 months of maintenance.',
  dugme: 'Send this choice on WhatsApp',
  poruka: 'Hello, I am interested in {usluga} ({paket}) from {cijena} KM{odrzavanje}. Can we talk?',
  uzOdrzavanje: ', with maintenance at {mj} KM a month',
}

export const troskovi = {
  nad: 'What you pay and when',
  naslov: 'No surprises after the build.',
  stavke: [
    { ime: `The build, ${PRVA}% then ${OSTATAK}%`, opis: `The first ${PRVA}% once you see the demo version, the remaining ${OSTATAK}% at the end, before launch. Until the demo you pay nothing.` },
    { ime: 'Domain and hosting, yearly', opis: 'The amount is in the quote up front, separate from the build. With Plus packages the first year is included, depending on the service.' },
    { ime: 'Maintenance, if you want it', opis: '99 KM a month, or 1,188 KM a year, hosting and domain included. It covers updates, backups, email and order monitoring, small changes and help when something gets stuck.' },
    { ime: 'The site is yours', opis: 'The domain, content and site belong to you. We do not lock you into our platform.' },
  ],
}

export const pitanja = {
  nad: 'Questions',
  naslov: 'What people ask us most.',
  lista: [
    { p: 'What does the 399 KM website include?', o: 'A custom website for phone and desktop, contact, map and WhatsApp messages, with a free sketch first. If you need more, we tell you the price before we start, with no hidden costs.' },
    { p: placanje.en.pitanje, o: placanje.en.odgovor },
    { p: 'What is the Plus package?', o: 'A stronger package for each service: everything in basic, plus a second language, more pages, OLX links, reminders, domain and hosting for the first year and 3 months of maintenance, depending on the service. Website Plus is from 799 KM, online store Plus from 1,799 KM and booking Plus from 999 KM.' },
    { p: 'How long does it take?', o: 'A website, an online store or booking is ready in 2 days after you send the text and photos. A store with marketplace links and supplier import takes longer, and the deadline is in the quote.' },
    { p: 'Do I pay anything every month?', o: 'You pay for the build once. Maintenance with hosting is 99 KM a month (1,188 KM a year) and you sign up only if you need it. With the Plus package for a website or an online store, the first year of hosting and 3 months of maintenance are included.' },
    { p: 'Is the website mine?', o: 'Yes. The website and the materials are yours.' },
    { p: 'Can I change the content myself?', o: 'Yes. You edit text, images and products yourself, and you get a short training at handover.' },
    { p: 'Do you redesign existing websites?', o: 'Yes. Send us the link and we tell you what we would change and why.' },
    { p: 'Can you connect a store to OLX?', o: `Yes. On mrt.ba this runs ${olx.o.broj} listings (checked ${olx.o.datum}). OLX is the largest classifieds site in Bosnia and Herzegovina, and OLX.ba is now called PIK.ba. We connect stores to both names.` },
  ],
}

export const poziv = {
  nad: 'Quote',
  naslov: 'Tell us what you need, and we tell you what it costs.',
  opis: 'Tell us what you sell and what you need. We answer personally.',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
}
