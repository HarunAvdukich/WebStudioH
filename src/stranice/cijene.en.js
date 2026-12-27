// English Pricing page (/en/pricing), same shape as cijene.js. Starting prices match the
// ads: Discounted (-40%) after Black Friday (from 5 Dec 2026, no end date); everything else is quoted.

import { MJESECNO, odrzavanjeCijena } from '../odrzavanje.js'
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

export const koraci = {
  naslov: 'From the first message to launch.',
  lista: [
    { naslov: 'You tell us what you need.', opis: 'WhatsApp, phone or email. We only ask what changes the job: products, marketplaces, bookings.' },
    { naslov: 'You get a sketch and a quote.', opis: 'Free. The quote says what you get, what it costs and when it is ready.' },
    { naslov: `You see the demo version and pay the first ${PRVA}%.`, opis: 'The website is on a test link. You tell us what to change.' },
    { naslov: `You pay the remaining ${OSTATAK}% and the site goes live.`, opis: 'We set up the domain, hosting and Google, and the access is yours.' },
  ],
}

export const narudzba = {
  naslov: 'Two packages for every service.',
  akcija: { oznaka: 'Discounted', tekst: 'A website from 399 KM instead of 669 KM (-40%). You get a free sketch before you decide.' },
  bilo: 'was',
  rok: 'ready in 2 days',
  dugme: 'Order',
  izbor: 'Package',
  poruka: 'Hi, I am interested in {usluga}, the {paket} package ({cijena}{odrzavanje}).',
  odrzavanje: { ime: `Add maintenance, hosting and a domain: ${MJESECNO} KM a month`, uPoruci: `, with maintenance at ${MJESECNO} KM a month` },
  kartice: [
    {
      ime: 'Website', paket: 'Basic', cijena: { od: 'from 399 KM', bilo: '669 KM' }, uPoruci: 'a website',
      opis: 'For companies and associations that need a clean, fast website. A redesign works too.',
      stavke: ['a one-page website: services, photos, contact and a map in one flow', 'custom design, for phone and desktop', 'call and WhatsApp buttons', 'basic SEO, so Google finds you', '30 days of support'],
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
  ],
  vece: { ime: 'Need something bigger?', opis: 'A B2B portal, an AI chatbot, a mobile app or a custom system is quoted separately. The quote states the price and the deadline.', dugme: 'Tell us what you need', poruka: 'Hi, we need a custom system. In short:' },
}

export const plus = {
  oznaka: 'Plus',
  sve: 'Everything in basic, and:',
  dokaz: { tekst: `We built the OLX-linked online store for mrt.ba: ${olx.o.broj} ${olx.aktivni} (checked ${olx.o.datum}).`, ime: 'See the case study', put: '/en/work/mrt' },
  paketi: [
    { ime: 'Website Plus', cijena: 'from 799 KM', stavke: ['more pages, a gallery and news', 'an English or German version, for the diaspora and foreign buyers', 'a set up Google profile, stronger SEO and visitor statistics', 'domain and hosting for the first year', '3 months of maintenance'] },
    { ime: 'Online store Plus', cijena: 'from 1,799 KM', stavke: ['OLX listings that update themselves and a feed for Ananas', 'product import from suppliers', 'card payments, once you have a contract with a bank', 'we enter the products for you', 'coupons and sales', 'order alerts on Viber or WhatsApp', 'domain and hosting for the first year, 3 months of maintenance'] },
    { ime: 'Online booking Plus', cijena: 'from 999 KM', stavke: ['more staff and chairs', 'a reminder to the client a day before', 'deposits and gift vouchers', 'booking statistics for the owner', 'a salon website along with booking'] },
  ],
}

export const troskovi = {
  naslov: 'After launch',
  stavke: [
    { ime: 'Domain and hosting, yearly', opis: 'The amount is in the quote up front, separate from the build. With Plus packages the first year is included, depending on the service.' },
    { ime: 'Maintenance, if you want it', opis: `${odrzavanjeCijena.en.mjesecno}, or ${odrzavanjeCijena.en.godisnje}, hosting and domain included. It covers updates, backups, email and order monitoring, small changes and help when something gets stuck.` },
    { ime: 'The site is yours', opis: 'The domain, content and site belong to you. We do not lock you into our platform.' },
  ],
}

export const pitanja = {
  nad: 'Questions',
  naslov: 'What people ask us most.',
  lista: [
    { p: 'What does the 399 KM website include?', o: 'A custom one-page website: who you are, services, photos, opening hours, contact and a map in one flow, for phone and desktop, with call and WhatsApp buttons. More pages, a gallery, news or a second language are in the Plus package, from 799 KM.' },
    { p: placanje.en.pitanje, o: placanje.en.odgovor },
    { p: 'What is the Plus package?', o: 'A stronger package for each service: everything in basic, plus a second language, more pages, OLX links, reminders, domain and hosting for the first year and 3 months of maintenance, depending on the service. Website Plus is from 799 KM, online store Plus from 1,799 KM and booking Plus from 999 KM.' },
    { p: 'How long does it take?', o: 'A website, an online store or booking is ready in 2 days after you send the text and photos. A store with marketplace links and supplier import takes longer, and the deadline is in the quote.' },
    { p: 'Do I pay anything every month?', o: `You pay for the build once. Maintenance with hosting and a domain is ${odrzavanjeCijena.en.mjesecno}, or ${odrzavanjeCijena.en.godisnje}, and you sign up only if you need it. With the Plus package for a website or an online store, the first year of hosting and 3 months of maintenance are included.` },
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
