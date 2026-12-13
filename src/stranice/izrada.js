import { cijeneOd } from './gradovi.js'
// Činjenice i primjeri: PRODUCT.md i javne studije radova.
export const izrada = [
  {
    put: '/izrada-web-stranica',
    ime: 'Izrada web stranica',
    naslov: 'Izrada web stranica za firme u BiH.',
    seo: {
      naslov: `Izrada web stranica u BiH ${cijeneOd.stranica}, za 2 dana · Hunar`,
      opis: `Izrada web stranica za firme u BiH: dizajn, sadržaj, telefon, SEO i održavanje. Web stranica ${cijeneOd.stranica}, gotova za 2 dana. Besplatna skica.`,
    },
    uvod: 'Kupac treba brzo shvatiti šta nudite, vidjeti da Vam može vjerovati i pronaći način da se javi. Pravimo web stranice koje ga vode od prvog ekrana do poziva, WhatsApp poruke ili upita.',
    poruka: 'Zdravo, zanima me izrada web stranice za firmu. Možemo li se čuti?',
  },
  {
    put: '/izrada-web-shopa',
    ime: 'Izrada web shopa',
    naslov: 'Izrada web shopa za trgovine u BiH.',
    seo: {
      naslov: `Izrada web shopa u BiH ${cijeneOd.shop}, za 2 dana · Hunar`,
      opis: `Izrada web shopa i web trgovine u BiH: WooCommerce, pouzeće, OLX veza i uvoz od dobavljača. Web shop ${cijeneOd.shop}. Primjeri: mrt.ba i SmartTime.`,
    },
    uvod: 'Pravimo web trgovine u kojima kupac pronađe artikal i naruči sa telefona, a Vi vodite katalog, cijene i narudžbe na jednom mjestu. Po potrebi povezujemo shop sa OLX-om, Ananasom i dobavljačima.',
    poruka: 'Zdravo, zanima me izrada web shopa. Možemo li se čuti?',
  },
]
