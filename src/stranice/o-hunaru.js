// Tekst stranice O Hunaru (/o-nama). Engleska verzija je o-hunaru.en.js, istog oblika.
// Od 27. 12. 2026 stoji ko vodi Hunar i Google recenzije (odluka vlasnika). Broj ljudi se i dalje
// ne navodi (PRODUCT.md).

import { contact, vlasnik, dostupnost } from '../data.js'

export const jezik = 'bs'
export const put = '/o-nama'

// Opis i uvod počinju sa "Hunar je web studio", da ga Google i AI asistenti čitaju kao firmu,
// a ne kao riječ (9. 10. 2026 je Googleov AI odgovor za "hunar.ba" rekao da takva firma ne postoji).
export const seo = {
  naslov: 'O Hunaru, web studiju iz BiH · Hunar',
  opis: 'Hunar je web studio iz Bosne i Hercegovine, ranije WebStudioH. Dizajn, kod, hosting i održavanje radimo iz jedne ruke, za firme u BiH.',
}

export const vrh = {
  nad: 'O Hunaru',
  naslov: 'Hunar znači vještina.',
  uvod: 'Hunar je web studio iz Bosne i Hercegovine. Pravimo web stranice, web shopove i veze sa OLX-om i dobavljačima, pa ih poslije i održavamo.',
  uvod2: 'Govorimo jezikom posla: pouzeće, zaliha, dobavljač, termin. Ako Vam nešto ne treba, to Vam i kažemo.',
}

export const ko = {
  naslov: `Hunar vodi ${vlasnik}.`,
  opis: [
    'Na poruke odgovara lično, a isto ime stoji iza skice, ponude, izrade i održavanja. Zato ništa ne objašnjavate dvaput.',
    `Dostupni smo ${dostupnost.bs}, i vikendom i praznikom. Pišite ili zovite kad Vama odgovara.`,
  ],
  whatsapp: 'Pišite na WhatsApp',
}

// Veliki trenutak "Iz jedne ruke".
export const ruka = {
  obicno: { nad: 'Obično', naslov: 'Četiri firme, četiri broja telefona.' },
  kodNas: { nad: 'Kod nas', naslov: 'Jedan broj, od prve skice do održavanja.' },
  kartice: [
    { ime: 'Dizajner', opis: 'skica i izgled', ikona: 'dizajn' },
    { ime: 'Programer', opis: 'kod i trgovina', ikona: 'kod' },
    { ime: 'Hosting firma', opis: 'server i domena', ikona: 'server' },
    { ime: 'Održavanje', opis: 'kad nešto zapne', ikona: 'alat' },
  ],
  izmedju: ['prebacivanje', 'čekanje', 'novi broj'],
  jedna: {
    naslov: 'Sve iz jedne ruke.',
    opis: 'Kad nas zovete, javlja se onaj ko je pravio Vašu stranicu.',
    stavke: ['Dizajn', 'Kod', 'Hosting', 'Održavanje'],
  },
}

export const kako = {
  nad: 'Kako radimo',
  naslov: 'Četiri pravila koja ne mijenjamo.',
  pravila: [
    { naslov: 'Dokaz ispred obećanja.', opis: 'Pokazujemo trgovine koje rade i brojke sa datumom.' },
    { naslov: 'Brzina se mjeri.', opis: 'Kad kažemo da je stranica brza, kažemo i na kojem uređaju i kada je mjereno.' },
    { naslov: 'Iskreno.', opis: 'Ne obećavamo ništa što Vi ili Vaši kupci ne možete provjeriti.' },
    { naslov: 'Kratak put.', opis: 'Pišete na WhatsApp, odgovaramo lično.' },
  ],
}

// Činjenice o firmi na jednom mjestu, za ljude i za pretraživače; iste su i u JSON-LD (JsonLd.jsx).
// Dio opisa je niz: tekst ili link ({ tekst, put } za stranicu sajta, { tekst, href } za ostalo).
export const ukratko = {
  nad: 'Ukratko',
  naslov: 'Hunar na jednom mjestu.',
  stavke: [
    { pojam: 'Ko smo', opis: [`Hunar (hunar.ba), web studio iz Bosne i Hercegovine. Vodi ga ${vlasnik}. Ranije smo radili pod imenom WebStudioH.`] },
    {
      pojam: 'Šta radimo',
      opis: ['Web stranice, web trgovine i sisteme po mjeri: veze sa OLX-om, Ananasom i dobavljačima, zakazivanje termina, B2B portale, SEO, AI chatbot, hosting i održavanje.'],
    },
    { pojam: 'Za koga', opis: ['Firme i radnje iz cijele BiH, a na engleskom i firme van BiH.'] },
    { pojam: 'Klijenti', opis: ['Stranice koje smo napravili i danas održavamo, za iste firme.'] },
    {
      pojam: 'Radovi',
      opis: [
        { tekst: 'mrt.ba', put: '/radovi/mrt' },
        ', trgovina alata povezana sa OLX-om, ',
        { tekst: 'SmartTime', put: '/radovi/smarttime' },
        ', trgovina satova sa zakazivanjem termina, ',
        { tekst: 'caneras.ba', put: '/radovi/caneras' },
        ', stranica brenda električnih bicikala, i još dosta projekata.',
      ],
    },
    {
      pojam: 'Kontakt',
      opis: [
        'WhatsApp i telefon ',
        { tekst: contact.phoneDisplay, href: contact.phoneHref },
        ', mail ',
        { tekst: contact.email, href: `mailto:${contact.email}` },
        `. Dostupni smo ${dostupnost.bs}.`,
      ],
    },
    { pojam: 'Znak', opis: ['Dva ista slova iz imena, u i n, spojena u petlju: Vaša firma i Vaši kupci.'] },
  ],
}

export const poziv = {
  nad: 'Pišite nam',
  naslov: 'Imate posao koji zaslužuje dobru stranicu?',
  opis: 'Napišite šta prodajete i šta Vam treba. Odgovaramo lično.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
}
