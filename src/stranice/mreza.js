// Unutrašnje veze: koja stranica vodi na koju. Svaka stranica (grad, djelatnost, članak, usluga,
// provjera) pod tekstom dobije blok "Povezano" (components/stranica/Povezano.jsx): besplatna skica,
// besplatna provjera i nekoliko stranica iste teme. Veze su birane po temi, a gradovi i djelatnosti
// se vrte po rednom broju, da ne vode uvijek na iste. Bez DOM-a, provjerava ga tests/mreza.test.mjs.
import { gradovi } from './gradovi.js'
import { djelatnosti } from './djelatnosti.js'

export const SKICA = { put: '/skica', naslov: 'Besplatna skica', opis: 'Upišite naziv firme i odmah vidite svoju stranicu.' }
export const PROVJERA = { put: '/provjera', naslov: 'Besplatna provjera sajta', opis: 'Upišite adresu i vidite šta Vam odnosi upite.' }

// Članci po temi (slug iz src/content/posts).
export const TEME = {
  cijena: ['koliko-kosta-web-stranica', 'koliko-kosta-web-shop', 'sta-ulazi-u-cijenu-web-stranice'],
  priprema: ['sta-pripremiti-za-izradu-web-stranice', 'koliko-traje-izrada-web-stranice', 'domena-i-hosting-sta-kupiti'],
  pretraga: ['google-profil-firme', 'sta-mora-imati-web-stranica-firme', 'provjera-web-stranice-10-stvari'],
  brzina: ['brzina-web-stranice', 'provjera-web-stranice-10-stvari', 'odrzavanje-web-stranice'],
  shop: ['povezivanje-web-shopa-sa-olx-om', 'uvoz-artikala-od-dobavljaca', 'web-shop-ili-olx', 'koliko-kosta-web-shop', 'web-shop-sa-vise-dobavljaca', 'odrzavanje-web-shopa'],
  termini: ['online-zakazivanje-termina', 'besplatna-skica-web-stranice', 'google-profil-firme'],
  izbor: ['wordpress-ili-custom', 'besplatna-skica-web-stranice', 'odrzavanje-web-stranice'],
}

// Članci uz vrstu djelatnosti (skicaVrste id).
const PO_VRSTI = {
  veterinar: [...TEME.termini, 'sta-mora-imati-web-stranica-firme'],
  autoservis: [...TEME.termini, 'koliko-kosta-web-stranica'],
  autodijelovi: TEME.shop,
  odjeca: TEME.shop,
  pekara: ['google-profil-firme', 'sta-mora-imati-web-stranica-firme', 'brzina-web-stranice', 'besplatna-skica-web-stranice'],
  frizer: [...TEME.termini, 'koliko-kosta-web-stranica'],
  ljepota: [...TEME.termini, 'koliko-kosta-web-stranica'],
  stomatolog: [...TEME.termini, 'sta-mora-imati-web-stranica-firme'],
  restoran: ['google-profil-firme', 'sta-mora-imati-web-stranica-firme', 'brzina-web-stranice', 'besplatna-skica-web-stranice'],
  radnja: TEME.shop,
  usluge: ['google-profil-firme', 'koliko-kosta-web-stranica', 'sta-pripremiti-za-izradu-web-stranice', 'sta-mora-imati-web-stranica-firme'],
}

// Članci uz članak: dvije do tri bliske teme, bez samog sebe.
export const UZ_CLANAK = {
  'koliko-kosta-web-stranica': ['sta-ulazi-u-cijenu-web-stranice', 'koliko-traje-izrada-web-stranice', 'besplatna-skica-web-stranice'],
  'koliko-kosta-web-shop': ['web-shop-ili-olx', 'povezivanje-web-shopa-sa-olx-om', 'odrzavanje-web-shopa'],
  'odrzavanje-web-shopa': ['odrzavanje-web-stranice', 'koliko-kosta-web-shop', 'web-shop-sa-vise-dobavljaca'],
  'web-shop-sa-vise-dobavljaca': ['uvoz-artikala-od-dobavljaca', 'povezivanje-web-shopa-sa-olx-om', 'odrzavanje-web-shopa'],
  'sta-ulazi-u-cijenu-web-stranice': ['koliko-kosta-web-stranica', 'domena-i-hosting-sta-kupiti', 'odrzavanje-web-stranice'],
  'koliko-traje-izrada-web-stranice': ['sta-pripremiti-za-izradu-web-stranice', 'koliko-kosta-web-stranica', 'besplatna-skica-web-stranice'],
  'sta-pripremiti-za-izradu-web-stranice': ['koliko-traje-izrada-web-stranice', 'sta-mora-imati-web-stranica-firme', 'besplatna-skica-web-stranice'],
  'besplatna-skica-web-stranice': ['sta-pripremiti-za-izradu-web-stranice', 'koliko-kosta-web-stranica', 'provjera-web-stranice-10-stvari'],
  'domena-i-hosting-sta-kupiti': ['odrzavanje-web-stranice', 'sta-ulazi-u-cijenu-web-stranice', 'brzina-web-stranice'],
  'odrzavanje-web-stranice': ['odrzavanje-web-shopa', 'domena-i-hosting-sta-kupiti', 'brzina-web-stranice'],
  'brzina-web-stranice': ['provjera-web-stranice-10-stvari', 'odrzavanje-web-stranice', 'wordpress-ili-custom'],
  'provjera-web-stranice-10-stvari': ['brzina-web-stranice', 'google-profil-firme', 'sta-mora-imati-web-stranica-firme'],
  'sta-mora-imati-web-stranica-firme': ['google-profil-firme', 'provjera-web-stranice-10-stvari', 'sta-pripremiti-za-izradu-web-stranice'],
  'google-profil-firme': ['sta-mora-imati-web-stranica-firme', 'provjera-web-stranice-10-stvari', 'online-zakazivanje-termina'],
  'wordpress-ili-custom': ['koliko-kosta-web-stranica', 'odrzavanje-web-stranice', 'besplatna-skica-web-stranice'],
  'online-zakazivanje-termina': ['google-profil-firme', 'koliko-kosta-web-stranica', 'besplatna-skica-web-stranice'],
  'povezivanje-web-shopa-sa-olx-om': ['uvoz-artikala-od-dobavljaca', 'web-shop-ili-olx', 'koliko-kosta-web-shop'],
  'uvoz-artikala-od-dobavljaca': ['web-shop-sa-vise-dobavljaca', 'povezivanje-web-shopa-sa-olx-om', 'koliko-kosta-web-shop'],
  'web-shop-ili-olx': ['povezivanje-web-shopa-sa-olx-om', 'koliko-kosta-web-shop', 'uvoz-artikala-od-dobavljaca'],
}

// Djelatnosti uz članak (slug djelatnosti): koje stranice po djelatnosti su najbliže temi.
const DJ_UZ_CLANAK = {
  'online-zakazivanje-termina': ['frizere-i-berbernice', 'salone-ljepote', 'stomatologe'],
  'povezivanje-web-shopa-sa-olx-om': ['trgovine', 'autodijelove'],
  'uvoz-artikala-od-dobavljaca': ['trgovine', 'autodijelove'],
  'web-shop-sa-vise-dobavljaca': ['trgovine', 'autodijelove'],
  'odrzavanje-web-shopa': ['trgovine', 'odjecu-i-obucu'],
  'koliko-kosta-web-shop': ['trgovine', 'autodijelove'],
  'web-shop-ili-olx': ['trgovine', 'autodijelove'],
  'google-profil-firme': ['majstore', 'restorane'],
}

const rotiraj = (lista, od, n) => Array.from({ length: Math.min(n, lista.length) }, (_, i) => lista[(od + i) % lista.length])
const bezDuplih = (lista) => [...new Set(lista)]

const iGrad = (g) => gradovi.findIndex((x) => x.slug === g.slug)
const iDjelatnost = (d) => djelatnosti.findIndex((x) => x.slug === d.slug)
const poSlugu = (lista, slugovi) => slugovi.map((s) => lista.find((x) => x.slug === s)).filter(Boolean)

// Šta stranica pokazuje u bloku "Povezano". kontekst: { tip: 'grad', g } | { tip: 'djelatnost', d, vrsta }
// | { tip: 'clanak', slug } | { tip: 'izrada', shop } | { tip: 'provjera' } | { tip: 'cijene' }.
export function povezano(k) {
  switch (k.tip) {
    case 'grad': {
      const i = iGrad(k.g)
      return {
        bezSkice: true, // skica je već na stranici grada
        clanci: rotiraj(bezDuplih([...TEME.cijena.slice(0, 2), ...TEME.pretraga.slice(0, 1), ...TEME.priprema]), i, 3),
        djelatnosti: rotiraj(djelatnosti, i, 3),
        gradovi: [],
      }
    }
    case 'djelatnost': {
      const i = iDjelatnost(k.d)
      return {
        clanci: (PO_VRSTI[k.d.vrsta] || PO_VRSTI.usluge).filter((s, j, a) => a.indexOf(s) === j).slice(0, 3),
        djelatnosti: rotiraj(djelatnosti.filter((d) => d.slug !== k.d.slug), i, 3),
        gradovi: rotiraj(gradovi, i * 3, 4),
      }
    }
    case 'clanak': {
      const i = Math.max(0, Object.keys(UZ_CLANAK).indexOf(k.slug))
      return {
        clanci: (UZ_CLANAK[k.slug] || ['koliko-kosta-web-stranica', 'besplatna-skica-web-stranice', 'sta-mora-imati-web-stranica-firme']).filter((s) => s !== k.slug),
        djelatnosti: poSlugu(djelatnosti, DJ_UZ_CLANAK[k.slug] || []).concat(rotiraj(djelatnosti, i, 2)).filter((d, j, a) => a.indexOf(d) === j).slice(0, 3),
        // Vodiči o cijeni i web shopu vode i na Cazin, koji ima svoj dio o web shopu.
        gradovi: [...(/cijen|kosta|web-shop|dobavljac/.test(k.slug) ? poSlugu(gradovi, ['cazin']) : []), ...rotiraj(gradovi, i * 2, 4)]
          .filter((g, j, a) => a.indexOf(g) === j).slice(0, 4),
      }
    }
    case 'provjera':
      return { clanci: [...TEME.brzina.slice(0, 2), ...TEME.pretraga.slice(0, 1)], djelatnosti: rotiraj(djelatnosti, 0, 3), gradovi: [], bezProvjere: true }
    // Na prodajnoj stranici je skica već na vrhu i u završnom pozivu, pa se ovdje ne ponavlja.
    case 'izrada':
      return {
        bezSkice: true,
        ...(k.shop
          ? { clanci: ['koliko-kosta-web-shop', 'web-shop-ili-olx', 'povezivanje-web-shopa-sa-olx-om'], djelatnosti: poSlugu(djelatnosti, ['trgovine', 'autodijelove', 'odjecu-i-obucu', 'pekare', 'veterinare']), gradovi: poSlugu(gradovi, ['cazin', 'bihac', 'brcko', 'gracanica', 'tuzla', 'sarajevo']) }
          : { clanci: [...TEME.cijena.slice(0, 1), ...TEME.priprema.slice(0, 2)], djelatnosti: djelatnosti.slice(0, 8), gradovi }),
      }
    default:
      return { clanci: [...TEME.cijena.slice(0, 2), ...TEME.pretraga.slice(0, 1)], djelatnosti: rotiraj(djelatnosti, 0, 3), gradovi: [] }
  }
}
