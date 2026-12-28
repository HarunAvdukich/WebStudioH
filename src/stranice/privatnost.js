// Tekst Politike privatnosti (/politika-privatnosti). Engleska verzija je privatnost.en.js,
// istog oblika. Dijelovi su naslov i stavke: paragraf (p) ili spisak (ul). {email} se
// zamijeni adresom.

export const jezik = 'bs'
export const put = '/politika-privatnosti'

export const seo = {
  naslov: 'Politika privatnosti · Hunar',
  opis: 'Kako Hunar prikuplja, koristi i štiti Vaše lične podatke: obrazac, WhatsApp i mail, statistika bez kolačića i Meta kolačići samo uz Vaš pristanak.',
}

export const vrh = {
  nad: 'Pravno',
  naslov: 'Politika privatnosti',
  uvod: 'Kako prikupljamo, koristimo i štitimo Vaše lične podatke.',
  azurirano: 'Posljednje ažuriranje: 28. 12. 2026.',
}

export const dijelovi = [
  {
    naslov: 'Ukratko',
    p: ['Vaša privatnost nam je važna. Ova politika objašnjava koje podatke prikupljamo putem stranice hunar.ba, u koju svrhu i koja su Vaša prava. Voditelj obrade je Hunar.'],
  },
  {
    naslov: 'Koje podatke prikupljamo',
    ul: [
      'Podaci iz obrasca: ime, firma (nije obavezno), telefon ili mail, šta Vam treba i sadržaj poruke koju pošaljete.',
      'Komunikacija: poruke koje razmijenimo putem maila, telefona ili WhatsAppa.',
      'Statistika posjeta, bez ličnih podataka (vidi dio Statistika posjeta).',
    ],
  },
  {
    naslov: 'U koju svrhu koristimo podatke',
    ul: ['Da Vam odgovorimo na upit i pripremimo ponudu.', 'Za komunikaciju tokom projekta i pružanje usluga.'],
  },
  {
    naslov: 'Pravni osnov',
    p: ['Podatke obrađujemo na osnovu Vašeg pristanka (slanjem obrasca ili poruke) i legitimnog interesa za komunikaciju i pružanje traženih usluga.'],
  },
  {
    naslov: 'Dijeljenje s trećim stranama',
    p: ['Vaše podatke ne prodajemo. Obrazac prima i čuva naša hosting platforma Netlify (Netlify Forms), isključivo u gore navedene svrhe. Poruke na WhatsAppu idu preko usluge WhatsApp (Meta), prema njihovim pravilima. Statistiku posjeta, bez ličnih podataka, vodi Umami Software (Umami Cloud). Ako ste došli sa naše reklame i dozvolili Meta kolačiće, Meta Platforms dobija podatke opisane u dijelu Kolačići.'],
  },
  {
    naslov: 'Statistika posjeta',
    p: [
      'Da znamo koje stranice i usluge zanimaju posjetioce, posjete brojimo alatom Umami. Bilježi se koja je stranica otvorena, odakle ste došli (link ili pretraga), država, vrsta uređaja i preglednika, te klikovi na dugmad kao što su WhatsApp, poziv i „Pitajte za ovo“. Za skicu stranice brojimo samo da li je neko isprobao i za koju djelatnost, a naziv firme koji upišete ne šaljemo.',
      'Umami ne koristi kolačiće, ne čuva Vašu IP adresu i ne prati Vas na drugim sajtovima, pa iz tih podataka ne možemo saznati ko ste. Podatke čuvamo najviše šest mjeseci.',
    ],
  },
  {
    naslov: 'Kolačići',
    p: [
      'Za statistiku ne koristimo kolačiće. Jedini kolačići su Meta piksel (Meta Platforms), i to samo za posjetioce koji su došli sa naše reklame na Facebooku ili Instagramu i to dozvolili u traci na dnu stranice.',
      'Uz pristanak, Meta dobija da ste otvorili stranicu i da ste kliknuli WhatsApp, Viber, poziv, mail ili Instagram. Tako znamo da li reklama pomaže, a Meta reklamu pokazuje ljudima kojima je korisna. Ne šaljemo ime, telefon ni sadržaj poruka. Meta te podatke obrađuje prema svojim pravilima privatnosti.',
      'Bez pristanka se piksel ne učitava. Odluku možete promijeniti brisanjem podataka stranice u pregledniku; tada Vas traka pita ponovo kad opet dođete sa reklame.',
    ],
  },
  {
    naslov: 'Koliko dugo čuvamo podatke',
    p: ['Podatke iz upita čuvamo onoliko koliko je potrebno da odgovorimo i vodimo eventualnu saradnju, a nakon toga ih brišemo ili anonimiziramo.'],
  },
  {
    naslov: 'Vaša prava',
    p: ['Imate pravo na pristup svojim podacima, ispravku, brisanje i povlačenje pristanka u bilo kojem trenutku. Za bilo koji zahtjev pišite nam na {email}.'],
  },
  {
    naslov: 'Izmjene ove politike',
    p: ['Politiku možemo povremeno ažurirati. Datum posljednje izmjene stoji na vrhu stranice.'],
  },
  {
    naslov: 'Kontakt',
    p: ['Za sva pitanja o privatnosti pišite nam na {email}.'],
  },
]

export const citanje = { citanje: 'još {n} min', procitano: 'pročitano' }
