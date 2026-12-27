// Zadnje mjerenje početne hunar.ba (Lighthouse, računar, srednja od tri). Isti broj i datum
// stoje na početnoj, Cijenama, Uslugama i O Hunaru, na oba jezika. Poslije novog mjerenja
// mijenja se samo ovdje.
import { datum } from './brojke.js'

export const POCETNA = { brzina: 99, pristupacnost: 100, seo: 100, datum: '2026-11-19' }

export function mjeracPocetne(jezik = 'bs') {
  const en = jezik === 'en'
  return {
    vrijednost: POCETNA.brzina,
    opis: en ? 'Lighthouse, desktop, hunar.ba home page' : 'Lighthouse, računar, početna hunar.ba',
    datum: `${en ? 'measured' : 'mjereno'} ${datum(POCETNA.datum, jezik)}`,
    izmjeri: 'https://hunar.ba/',
  }
}
