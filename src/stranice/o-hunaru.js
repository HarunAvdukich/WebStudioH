// Tekst stranice O Hunaru (/o-nama). Engleska verzija je o-hunaru.en.js, istog oblika.
// Redom: ko vodi Hunar i kako mu se javiti (uz Google recenzije), kako radimo, radovi koji rade,
// pa kratko ime i podaci. Broj ljudi se ne navodi (PRODUCT.md).

import { contact, vlasnik, dostupnost } from '../data.js'
import { placanje } from '../placanje.js'
import { radovi } from './radovi.js'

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
  naslov: `Hunar vodi ${vlasnik}.`,
  uvod: 'Hunar je web studio iz Bosne i Hercegovine. Na poruke odgovaramo lično, a isto ime stoji iza skice, ponude, izrade i održavanja.',
  uvod2: `Dostupni smo ${dostupnost.bs}, i vikendom i praznikom.`,
  whatsapp: 'Pišite na WhatsApp',
}

export const kako = {
  naslov: 'Jedan broj, od prve skice do održavanja.',
  uvod: 'Dizajn, kod, hosting i održavanje radimo iz jedne ruke. Kad nazovete, javlja se onaj ko je pravio Vašu stranicu.',
  pravila: [
    { naslov: 'Prvo vidite, pa plaćate.', opis: placanje.bs.kratko, put: '/cijene', veza: 'Cijene' },
    { naslov: 'Kažemo i kad Vam nešto ne treba.', opis: 'Govorimo jezikom posla: pouzeće, zaliha, dobavljač, termin. Nudimo samo ono što Vam u poslu pomaže.' },
    { naslov: 'Brojke imaju datum.', opis: 'Kad kažemo da je stranica brza, kažemo i na kojem uređaju i kada je mjereno. Možete izmjeriti i sami.' },
  ],
}

export const rade = {
  naslov: 'Stranice koje danas rade.',
  lista: radovi.filter((r) => r.rijeseno).map((r) => ({ slug: r.slug, ime: r.ime, oznaka: r.oznaka, opis: r.rijeseno, put: `/radovi/${r.slug}` })),
  jos: 'I još dosta projekata.',
  svi: 'Svi radovi',
  sviPut: '/radovi',
}

// Činjenice o firmi na jednom mjestu, za ljude i za pretraživače; iste su i u JSON-LD (JsonLd.jsx).
// Dio opisa je niz: tekst ili link ({ tekst, href }).
export const ukratko = {
  naslov: 'Ukratko.',
  stavke: [
    { pojam: 'Ime', opis: ['Hunar znači vještina, umijeće. Ranije smo radili pod imenom WebStudioH.'] },
    { pojam: 'Šta radimo', opis: ['Web stranice, web shopove, zakazivanje termina, veze sa OLX-om i dobavljačima, B2B portale, AI chatbot, hosting i održavanje.'] },
    { pojam: 'Za koga', opis: ['Firme i radnje iz cijele BiH, a na engleskom i firme van BiH.'] },
    {
      pojam: 'Kontakt',
      opis: [{ tekst: contact.phoneDisplay, href: contact.phoneHref }, { tekst: contact.email, href: `mailto:${contact.email}` }],
    },
  ],
}

export const poziv = {
  naslov: 'Imate posao koji zaslužuje dobru stranicu?',
  opis: 'Napišite šta prodajete i šta Vam treba. Odgovaramo lično.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
}
