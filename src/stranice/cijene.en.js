// English Pricing page (/en/pricing), same shape as cijene.js. Starting prices match the
// ads: Discounted (-40%) after Black Friday (from 5 Dec 2026, no end date); everything else is quoted.

import { MJESECNO, odrzavanjeCijena } from '../odrzavanje.js'
import { oglasiMrt } from '../brojke.js'
import { domena, olxVeza, prvaGodina, eur, ASISTENT, ASISTENT_MJESECNO, AUTOMATIZACIJA } from '../dodaci.js'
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
  naslov: 'Website and online store pricing.',
  uvod: 'Ready 2 days after you send your details and photos. ' + placanje.en.kratko,
  dugme: 'Message us on WhatsApp',
}

export const cjenik = {
  naslov: 'Starting prices',
  domena: { ime: 'Domain, e.g. yourcompany.com', cijena: domena.en },
  odrzavanje: { ime: 'Maintenance, with domain and hosting', uz: 'if you want it', cijena: odrzavanjeCijena.en.mjesecno },
  napomena: '1 EUR is about 1.96 KM.',
}

export const koraci = {
  naslov: 'From the first message to launch.',
  lista: [
    { naslov: 'You tell us what you need.', opis: 'WhatsApp, phone or email. We only ask what changes the job: products, marketplaces, bookings.' },
    { naslov: 'Within 24 hours you get a sketch and a quote.', opis: 'Free. The quote says what you get, what it costs and when it is ready.' },
    { naslov: `You see the demo version and pay the first ${PRVA}%.`, opis: 'The website is on a test link. Two rounds of changes are included.' },
    { naslov: `You pay the remaining ${OSTATAK}% and the site goes live.`, opis: 'We set up the domain, hosting and Google, and the access is yours.' },
  ],
}

export const narudzba = {
  naslov: 'Two packages for every service.',
  akcija: { oznaka: 'Discounted', tekst: 'A website from 399 KM instead of 669 KM (-40%). You get a free sketch before you decide.' },
  bilo: 'was',
  rok: 'ready in 2 days',
  dugme: 'I want this package',
  izbor: 'Package',
  poruka: 'Hi, I am interested in {usluga}, the {paket} package ({cijena}{odrzavanje}).',
  odrzavanje: { ime: `Add maintenance, hosting and a domain: ${MJESECNO} KM a month`, uPoruci: `, with maintenance at ${MJESECNO} KM a month`, uzCijenu: `+ ${MJESECNO} KM a month`, uzPlus: `+ ${MJESECNO} KM a month after the first 3 months` },
  kartice: [
    {
      ime: 'Website', paket: 'Basic', cijena: { od: 'from 399 KM', bilo: '669 KM' }, uPoruci: 'a website',
      opis: 'For companies and associations that need a clean, fast website. A redesign works too.',
      stavke: ['a one-page website: services, contact and a map in one flow', 'up to 10 photos of your work', 'we write the text, based on your answers', 'custom design, for phone and desktop', 'call and WhatsApp buttons', 'set up for Google', 'Google profile: set up with your basic details, so people find you on the map', 'a review link and QR code', 'we count clicks on call and WhatsApp', 'hosting included at no extra cost', '30 days of support'],
    },
    {
      ime: 'Online store', paket: 'Basic', cijena: { od: 'from 899 KM', bilo: '1,499 KM' }, uPoruci: 'an online store',
      opis: 'For retailers who want to sell online, even when the shop is closed.',
      stavke: ['a catalogue of up to 500 products and a cart', 'we enter the first 20 products', 'cash on delivery and bank transfer', 'every order alert on your phone and by email', 'you change products and prices yourself', 'a Google profile, if you also meet customers in person', 'a review link and QR code', 'we count clicks on call and WhatsApp', '30 days of support'],
    },
    {
      ime: 'Online booking', paket: 'Basic', cijena: { od: 'from 499 KM', bilo: '829 KM' }, uPoruci: 'online booking',
      opis: 'For salons, barbers and clinics that lose time on phone calls.',
      stavke: ['clients pick a service and a time themselves', 'booking around the clock, even while you work', 'you see the schedule on your phone', 'Google profile: set up with your basic details', 'a review link and QR code', 'we count clicks on call and WhatsApp', '30 days of support'],
    },
  ],
  vece: { ime: 'Need something bigger?', opis: 'A B2B portal, an AI chatbot, a mobile app or a custom system is quoted separately. The quote states the price and the deadline.', dugme: 'Tell us what you need', poruka: 'Hi, we need a custom system. In short:' },
}

export const plus = {
  oznaka: 'Plus',
  sve: 'Everything in basic, and:',
  dokaz: { tekst: `We built the OLX-linked online store for mrt.ba: ${olx.o.broj} ${olx.aktivni} (checked ${olx.o.datum}).`, ime: 'See the case study', put: '/en/work/mrt' },
  paketi: [
    { ime: 'Website Plus', cijena: 'from 799 KM', stavke: ['more pages, a larger gallery and news', 'an English or German version, for the diaspora and foreign buyers', 'a fully filled in Google profile (categories, services, photos), stronger SEO and visitor statistics', 'the domain for the first year, plus hosting', '3 months of maintenance'], odrPlus: true },
    { ime: 'Online store Plus', cijena: 'from 1,799 KM', stavke: ['OLX listings that update themselves', 'products ready for the Ananas marketplace too', 'product import from suppliers', 'card payments, once you have a contract with a bank', 'we enter the products for you', 'coupons and sales', 'order alerts on WhatsApp too', 'domain and hosting for the first year, 3 months of maintenance'], odrPlus: true },
    { ime: 'Online booking Plus', cijena: 'from 999 KM', stavke: ['more staff and chairs', 'a reminder to the client a day before', 'deposits and gift vouchers', 'booking statistics for the owner', 'a salon website along with booking'] },
  ],
}

export const troskovi = {
  naslov: 'After launch',
  stavke: [
    { ime: `Domain: ${domena.en}`, opis: `Your address, registered in your name. The price is for a .ba domain; others are in the quote. A 399 KM website with a domain comes to ${prvaGodina(399)} KM in the first year, and after that you pay only for the domain. The Plus packages for a website and an online store include the first year.` },
    { ime: 'Hosting: included with a website', opis: 'We do not charge extra for the place where your website lives. For a basic online store and online booking it is quoted, as it depends on the number of visits and products, and Online store Plus includes the first year.' },
    { ime: `OLX link for an existing store: ${olxVeza.en}`, opis: 'You pay once, with no monthly subscription. If we are building the store, the link is part of Online store Plus.' },
    { ime: `AI assistant: from ${ASISTENT} KM (about €${eur(ASISTENT)})`, opis: `Plus ${ASISTENT_MJESECNO} KM a month for usage and updates. Business automations start at ${AUTOMATIZACIJA} KM per task.` },
    { ime: 'Maintenance, if you want it', opis: `${odrzavanjeCijena.en.mjesecno}, or ${odrzavanjeCijena.en.godisnje}, hosting and domain included. It covers updates, backups, email and order monitoring, small changes and a monthly overview of call and WhatsApp clicks. If you cancel it, the website and the domain stay yours.` },
  ],
}

export const pitanja = {
  nad: 'Questions',
  naslov: 'What people ask us most.',
  lista: [
    { p: 'What does the 399 KM website include?', o: 'A custom one-page website: who you are, services, up to 10 photos, opening hours, contact and a map in one flow, for phone and desktop, with call and WhatsApp buttons. We also set up your Google profile, give you a review link and QR code, and count clicks on call and WhatsApp. The text and hosting are included. More pages, a larger gallery, news or a second language are in the Plus package, from 799 KM.' },
    { p: placanje.en.pitanje, o: placanje.en.odgovor },
    { p: 'Can every business have a Google profile?', o: 'Google gives it to businesses that meet customers in person: in a shop, a salon or on site. A store that trades only online cannot have one. You verify the profile yourself, and we walk you through it.' },
    { p: 'How many products can the 899 KM store have?', o: 'Up to 500. We enter the first 20, and you add the rest yourself after a short training. If you have more, or want them imported from suppliers, the exact price is in the quote.' },
    { p: 'How do I know an order has arrived?', o: 'You get an alert on your phone, through the free WooCommerce app, and an email as soon as a customer orders.' },
    { p: 'How long does it take?', o: 'A website, an online store or booking is ready in 2 days after you send your details and photos. A store with marketplace links and supplier import takes longer, and the deadline is in the quote.' },
    { p: 'Who writes the text?', o: 'We do, and it is part of the website price. We ask you a few questions about your business, and you check the text before launch.' },
    { p: 'What if I do not like the demo version?', o: 'You tell us what to change. Two rounds of changes are included, and you pay the rest only when the website is ready for launch.' },
    { p: 'What if something breaks after launch?', o: 'Let us know. In the first 30 days small changes and questions are part of the price, even without maintenance.' },
    { p: 'Do I pay anything every month?', o: `You do not have to. You pay for the build once, and ${domena.en} for the domain. Maintenance with hosting and a domain is ${odrzavanjeCijena.en.mjesecno}, or ${odrzavanjeCijena.en.godisnje}, and you sign up only if you need it. With the Plus package for a website or an online store, the first 3 months of maintenance are included.` },
    { p: 'What if I stop paying for maintenance?', o: 'The website stays yours. We hand over the website and the domain, so you can also keep it with someone else. From then on you pay for the domain yourself, and for a store or booking also for the hosting.' },
    { p: 'What do I get in writing?', o: 'A written quote before we start: the price, the deadline and a list of what we do. Until you accept it, you owe nothing.' },
    { p: 'Is the website mine?', o: 'Yes. The domain, content and website belong to you. We do not lock you into our platform.' },
    { p: 'Can I change the content myself?', o: 'Yes. You edit text, images and products yourself, and you get a short training at handover.' },
    { p: 'Do you redesign existing websites?', o: 'Yes. Send us the link and we tell you what we would change and why.' },
    { p: 'Can you connect a store to OLX?', o: `Yes. With a new store the link is part of Online store Plus, from 1,799 KM. If you already have a store, we add it ${olxVeza.en}, paid once. On mrt.ba this runs ${olx.o.broj} listings (checked ${olx.o.datum}).` },
  ],
}

export const poziv = {
  nad: 'Quote',
  naslov: 'Tell us what you need, and we tell you what it costs.',
  opis: 'Tell us what you sell and what you need. We answer personally.',
  dugme: 'Message us on WhatsApp',
  ili: 'or call',
}
