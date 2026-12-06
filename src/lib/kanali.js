// Izbor kanala za poruku (5. 12. 2026): klik na bilo koje WhatsApp dugme otvori izbor
// WhatsApp, Viber, Messenger ili Instagram, jer nemaju svi WhatsApp. Poruka iz WhatsApp linka
// (npr. "zanima me web shop") ide u WhatsApp i Viber (draft); za Messenger i Instagram se
// kopira, jer ti linkovi ne primaju tekst. Prikaz: components/okvir/IzborKanala.jsx.
import { contact } from '../data.js'

// Da li link treba otvoriti izbor (svaki wa.me link na stranicama sa okvirom).
export const otvaraIzbor = (href = '') => href.startsWith(contact.whatsapp)

// Tekst poruke iz WhatsApp linka (?text=), ili prazno.
export function tekstPoruke(href = '') {
  try {
    return new URL(href).searchParams.get('text') || ''
  } catch {
    return ''
  }
}

// WhatsApp link sa oznakom na kraju poruke (npr. posjetilac sa reklame), da kad poruka stigne
// znamo odakle je. Bez teksta u linku poruka je `zadano` plus oznaka. Mjerenje od 6. 12. 2026.
export function saOznakom(waHref = '', oznaka = '', zadano = '') {
  if (!oznaka || !otvaraIzbor(waHref)) return waHref
  const tekst = tekstPoruke(waHref) || zadano
  if (tekst.includes(oznaka)) return waHref
  const osnova = waHref.split('?')[0]
  return `${osnova}?text=${encodeURIComponent(tekst ? `${tekst} ${oznaka}` : oznaka)}`
}

// Četiri kanala, WhatsApp prvi. Viber dobije istu poruku kao draft. Link bez teksta (npr. traka
// na telefonu) za Messenger i Instagram koristi `zadano`, da posjetilac ima šta zalijepiti.
export function kanali(waHref = contact.whatsapp, zadano = '') {
  const tekst = tekstPoruke(waHref)
  const kopija = tekst || zadano
  const viber = tekst && contact.viber.startsWith('viber:') ? `${contact.viber}&draft=${encodeURIComponent(tekst)}` : contact.viber
  return [
    { id: 'whatsapp', ime: 'WhatsApp', href: waHref, kopiraj: false },
    { id: 'viber', ime: 'Viber', href: viber, kopiraj: false },
    { id: 'messenger', ime: 'Messenger', href: contact.messenger, kopiraj: Boolean(kopija) },
    { id: 'instagram', ime: 'Instagram', href: contact.instagramPoruka, kopiraj: Boolean(kopija) },
  ]
}
