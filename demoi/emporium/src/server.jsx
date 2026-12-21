import { renderToString } from 'react-dom/server'
import { App } from './App'
import { AGENTICE, PITANJA, MAIL, TEL } from './firma'
import { poc, naSajtu } from './podaci'

export const html = () => renderToString(<App />)

// Za Google i AI asistente: ko je firma, šta je u ponudi i odgovori na pitanja.
export const jsonld = () => JSON.stringify([
  {
    '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: 'Emporium Nekretnine', url: 'https://emporium-nekretnine.com/',
    telephone: TEL, email: MAIL, foundingDate: '2016', slogan: 'Mjesto gdje budućnost nije briga',
    address: { '@type': 'PostalAddress', streetAddress: 'Ive Andrića 11', addressLocality: 'Brčko', postalCode: '76100', addressCountry: 'BA' },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '14:00' },
    ],
    employee: AGENTICE.map((a) => ({ '@type': 'Person', name: a.ime, jobTitle: 'Savjetnik za nekretnine', telephone: a.tel, email: a.mail })),
    sameAs: ['https://www.facebook.com/emporium.brcko', 'https://www.instagram.com/emporiumnekretnine', 'https://www.tiktok.com/@emporiumnekretnine', 'https://www.linkedin.com/company/emporium-nekretnine'],
  },
  { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Najnovije nekretnine u Brčkom', itemListElement: poc.najnovije.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.n, url: naSajtu(x) })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: PITANJA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
]).replace(/</g, '\\u003c')
