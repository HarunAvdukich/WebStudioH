import { cijeneOd } from './gradovi.js'
import { narudzba } from './cijene.js'
import { oglasiMrt, satoviSmarttime } from '../brojke.js'
import { placanje, PRVA, OSTATAK } from '../placanje.js'

// Prodajne stranice /izrada-web-stranica i /izrada-web-shopa. Redoslijed prati kupca: šta dobijem,
// koliko košta, dokaz, detalji, kako teče, pitanja, poziv. Svako WhatsApp dugme ima svoju poruku.
// Duži tekst i pitanja su u src/content/usluge/. Cijene, brojke, recenzije i plaćanje se čitaju
// iz svojih fajlova. Činjenice i primjeri: PRODUCT.md i javne studije radova.
const olx = oglasiMrt()
const satovi = satoviSmarttime()
const kartica = (ime) => narudzba.kartice.find((k) => k.ime === ime)
const uzPlacanje = { tekst: placanje.bs.kratko, ime: 'Sve cijene i troškovi poslije objave', put: '/cijene' }

export const izrada = [
  {
    put: '/izrada-web-stranica',
    ime: 'Izrada web stranica',
    naslov: 'Izrada web stranica za firme u BiH.',
    seo: {
      naslov: `Izrada web stranica u BiH ${cijeneOd.stranica}, za 2 dana · Hunar`,
      opis: `Izrada web stranica za firme u BiH: dizajn, sadržaj, telefon, SEO i održavanje. Web stranica ${cijeneOd.stranica}, gotova za 2 dana. Besplatna skica.`,
    },
    uvod: `Kupac za pola minute shvati šta radite i kako da Vas nazove. Stranica je ${cijeneOd.stranica}, gotova za 2 dana od kad pošaljete podatke i slike.`,
    dugme: 'Zatražite ponudu',
    poruka: 'Zdravo, zanima me izrada web stranice za firmu. Bavimo se: ',
    kartica: kartica('Web stranica'),
    paketi: {
      naslov: 'Cijena web stranice.',
      akcija: { oznaka: narudzba.akcija.oznaka, tekst: 'Prvo vidite skicu, pa odlučite.' },
      dokaz: uzPlacanje,
      vece: { ime: 'Niste sigurni šta Vam treba?', opis: 'Opišite posao u dvije rečenice, pa Vam kažemo i šta Vam ne treba.', dugme: 'Opišite svoj posao', poruka: 'Zdravo, ne znam koja stranica mi treba. Bavim se: ' },
    },
    dokaz: {
      naslov: ['Stranice koje', 'već rade.'],
      glavni: { slug: 'caneras' },
      drugi: { slug: 'pizzeria-toto', opis: 'Preuređena stranica restorana u Beču, sa jelovnikom na telefonu.' },
      jos: 'Pitajte nas za primjer iz Vaše branše.',
      dugme: 'Pokažite mi primjer',
      poruka: 'Zdravo, zanima me web stranica. Možete li mi pokazati primjer za moj posao? Bavim se: ',
    },
    koraci: {
      naslov: ['Prvo vidite,', 'pa platite.'],
      lista: [
        { ime: 'Skica', opis: 'Pošaljete naziv i djelatnost, a za 24 sata dobijete link sa skicom.', iznos: '0 KM' },
        { ime: 'Ponuda', opis: 'Cijena, rok i šta dobijate, napisano prije početka.', iznos: '0 KM' },
        { ime: 'Demo verzija', opis: 'Gledate svoju pravu stranicu i kažete šta da promijenimo. Dva kruga izmjena su u cijeni.', iznos: `${PRVA}%`, puno: true },
        { ime: 'Objava', opis: 'Podesimo domenu, hosting i Google. Sve je Vaše.', iznos: `${OSTATAK}%`, puno: true },
      ],
    },
    pitanja: { naslov: ['Pitanja', 'prije početka.'], opis: 'Nema Vašeg pitanja?', dugme: 'Pošaljite ga nama', poruka: 'Zdravo, imam pitanje o izradi web stranice: ' },
    poziv: { nad: 'Prvo besplatna skica', naslov: 'Kako bi izgledala Vaša stranica?', opis: 'Pošaljite naziv firme i čime se bavite. Skicu dobijete na telefon, besplatno i bez obaveze.', dugme: 'Želim besplatnu skicu', poruka: 'Zdravo, želim besplatnu skicu web stranice. Firma i djelatnost: ' },
  },
  {
    put: '/izrada-web-shopa',
    ime: 'Izrada web shopa',
    naslov: 'Izrada web shopa za trgovine u BiH.',
    seo: {
      naslov: `Izrada web shopa u BiH ${cijeneOd.shop}, za 2 dana · Hunar`,
      opis: `Izrada web shopa i online trgovine u BiH: pouzeće, OLX veza, uvoz od dobavljača. Web shop ${cijeneOd.shop}. Primjeri: mrt.ba i SmartTime.`,
    },
    uvod: `Kupac nađe artikal i naruči sa telefona, i kad ste zatvoreni. Osnovni shop košta ${cijeneOd.shop} i gotov je za 2 dana od kad pošaljete podatke i slike.`,
    dugme: 'Zatražite ponudu',
    poruka: 'Zdravo, zanima me izrada web shopa. Prodajem: ',
    kartica: kartica('Web shop'),
    paketi: {
      naslov: 'Cijena web shopa.',
      akcija: { oznaka: narudzba.akcija.oznaka, tekst: 'Prvo vidite skicu, pa odlučite.' },
      dokaz: uzPlacanje,
      vece: { ime: 'Više dobavljača ili veleprodaja?', opis: 'Veliki katalog i portal za veleprodajne kupce rade se po dogovoru. Cijenu i rok dobijete u ponudi.', dugme: 'Opišite svoj katalog', poruka: 'Zdravo, zanima me web shop za veći katalog. Broj artikala i dobavljači: ' },
    },
    dokaz: {
      naslov: ['Shopovi koji', 'već rade.'],
      glavni: { slug: 'mrt', broj: olx.o.broj, uz: `${olx.aktivni} na OLX-u (${olx.o.datum})` },
      drugi: { slug: 'smarttime', opis: `Trgovina satova sa ${satovi.s.broj} ${satovi.satovi} (${satovi.s.datum}). Kupac naruči sat, a servis ili graviranje sam zakaže.` },
      jos: 'Pitajte nas za primjer iz Vaše branše.',
      dugme: 'Želim ovakav shop',
      poruka: 'Zdravo, zanima me web shop kao ovi na Vašoj stranici. Prodajem: ',
    },
    vise: { naslov: ['Kad katalog', 'naraste.'], uvod: 'Kad prepisivanje cijena postane posao, shop povežemo sa OLX-om i dobavljačima.' },
    koraci: {
      naslov: ['Prvo vidite,', 'pa platite.'],
      lista: [
        { ime: 'Skica', opis: 'Pošaljete šta prodajete, a za 24 sata dobijete link sa skicom shopa.', iznos: '0 KM' },
        { ime: 'Ponuda', opis: 'Cijena, rok, plaćanje i dostava, napisano prije početka.', iznos: '0 KM' },
        { ime: 'Demo verzija', opis: 'Na svom telefonu prođete narudžbu do kraja.', iznos: `${PRVA}%`, puno: true },
        { ime: 'Objava i obuka', opis: 'Shop ide na Vašu domenu, a Vi naučite voditi narudžbe.', iznos: `${OSTATAK}%`, puno: true },
      ],
    },
    pitanja: { naslov: ['Pitanja', 'prije početka.'], opis: 'Nema Vašeg pitanja?', dugme: 'Pošaljite ga nama', poruka: 'Zdravo, imam pitanje o izradi web shopa: ' },
    poziv: { nad: 'Prvo besplatna skica', naslov: 'Kako bi izgledao Vaš shop?', opis: 'Pošaljite šta prodajete i okviran broj artikala. Dobijete besplatnu skicu, pa ponudu sa cijenom i rokom.', dugme: 'Želim skicu svog shopa', poruka: 'Zdravo, želim besplatnu skicu web shopa. Prodajem: ' },
  },
]
