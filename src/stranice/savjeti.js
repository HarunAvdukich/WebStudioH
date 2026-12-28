// Tekst stranice Savjeti (/savjeti) i natpisi članaka (/savjeti/<slug>). Vodiči su pisani za
// firme u BiH (OLX, Ananas, pouzeće), pa su samo na bosanskom. Izvor je platno "Tekst sajta"
// (T-zajednicko, Savjeti), prebačeno u "mi". Članci su u src/content/posts/*.md.

export const seo = {
  naslov: 'Savjeti za firme koje idu online · Hunar',
  opis: 'Kratko i bez žargona: koliko košta web stranica, WordPress ili izrada po mjeri, kako prodavati uz OLX, uvoz od dobavljača i zakazivanje termina.',
}

export const vrh = {
  nad: 'Savjeti',
  naslov: 'Savjeti za firme koje idu online.',
  uvod: 'Pitanja koja nam firme najčešće postave, sa odgovorom odmah. Pišemo iz posla koji radimo, sa primjerima i datumima.',
}

// Ono što nas najčešće pitaju stoji prvo, sa cijenama odmah na kartici.
export const izdvojeno = {
  slug: 'koliko-kosta-web-stranica',
  nad: 'Najčešće pitanje',
  dugme: 'Pročitajte cijeli odgovor',
}

// Članci po temama, istim redom kojim se čitaju na stranici. Svaki članak je u tačno jednoj temi
// (tests/uskladjeno.test.mjs), pa nov članak ne može ostati van liste. Pitanje i kratak odgovor u listi su u samom članku.
export const teme = [
  {
    id: 'cijene', naslov: 'Cijene i rok', skok: 'Cijene i rok', opis: 'Koliko košta, šta je u cijeni i koliko se čeka.',
    clanci: ['koliko-kosta-web-stranica', 'koliko-kosta-web-shop', 'sta-ulazi-u-cijenu-web-stranice', 'koliko-traje-izrada-web-stranice', 'odrzavanje-web-stranice', 'odrzavanje-web-shopa'],
  },
  {
    id: 'prije-izrade', naslov: 'Prije izrade', skok: 'Prije izrade', opis: 'Šta odlučiti i pripremiti prije nego što naručite.',
    clanci: ['besplatna-skica-web-stranice', 'sta-pripremiti-za-izradu-web-stranice', 'sta-mora-imati-web-stranica-firme', 'domena-i-hosting-sta-kupiti', 'wordpress-ili-custom'],
  },
  {
    id: 'web-shop', naslov: 'Web shop i OLX', skok: 'Web shop i OLX', opis: 'Prodaja na dva mjesta, a unos na jednom.',
    clanci: ['web-shop-ili-olx', 'povezivanje-web-shopa-sa-olx-om', 'uvoz-artikala-od-dobavljaca', 'web-shop-sa-vise-dobavljaca'],
  },
  {
    id: 'kupci', naslov: 'Da Vas kupci nađu i jave se', skok: 'Google i upiti', opis: 'Google, brzina, provjera stranice i termini.',
    clanci: ['google-profil-firme', 'provjera-web-stranice-10-stvari', 'brzina-web-stranice', 'online-zakazivanje-termina'],
  },
]

export const clanak = {
  mrvice: { pocetna: 'Početna', savjeti: 'Savjeti' },
  svi: 'Svi savjeti',
  ukratko: 'Ukratko',
  sadrzaj: 'Sadržaj',
  dijelova: 'dijelova: {n}',
  objavljeno: 'Objavljeno',
  dopunjeno: 'dopunjeno',
  citanja: '{n} čitanja',
  citanje: 'još {n} min',
}

export const poziv = {
  nad: 'Pitajte nas',
  naslov: 'Imate pitanje o svojoj stranici?',
  opis: 'Napišite šta prodajete i šta Vam treba. Odgovaramo lično, bez obaveze.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
}
