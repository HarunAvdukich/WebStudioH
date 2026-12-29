// Tekst stranice /skica: besplatna skica stranice za firmu. Spaja dvije stvari:
// osnovnu skicu odmah (SkicaUzivo, a cijela je šablon public/demoskica.html sa ?ime=&vrsta=) i kratku formu
// (Netlify Forms, ime "skica") za jaču skicu po mjeri, koju radi vlasnik. Na nju vode dugmad
// "Besplatna skica" sa početne, meni i reklame. Samo na bosanskom, kao /olx. Bez cijena.

import { skicaVrste } from '../skicaVrste.js'
import { placanje } from '../placanje.js'

export const jezik = 'bs'
export const put = '/skica'
export const sablon = '/demoskica.html'

export const seo = {
  naslov: 'Besplatna skica web stranice za firme u BiH · Hunar',
  opis: 'Hunar besplatno pravi skicu web stranice za firme u BiH, prije nego išta platite. Upišite naziv firme pa odmah vidite skicu. Bez obaveze.',
}

export const vrh = {
  nad: 'Besplatna skica',
  naslov: 'Pogledajte svoju stranicu prije nego što išta platite.',
  uvod: 'Upišite naziv firme i izaberite djelatnost, pa odmah vidite osnovnu skicu. Ako Vam se smjer sviđa, napravimo skicu po mjeri Vaše firme za 24 sata, besplatno i bez obaveze.',
}
export const trazi = 'Tražite skicu po mjeri'

// Djelatnosti za koje šablon zna boje, usluge i tekst.
export const odmah = { vrste: skicaVrste.map((v) => ({ v: v.id, ime: v.izbor })) }

export const razlika = {
  nad: 'Dvije skice',
  naslov: 'Šablon pokaže ideju. Skica po mjeri pokaže Vašu firmu.',
  osnovna: {
    naslov: 'Osnovna skica',
    stavke: ['Odmah, ovdje na stranici', 'Šablon za Vašu vrstu firme', 'Vaše ime i grad, ostalo je primjer'],
  },
  mjera: {
    nad: 'Preporučujemo',
    naslov: 'Skica po mjeri',
    stavke: [
      'Radimo je mi, posebno za Vašu firmu',
      'Vaše usluge, tekst i slike, sa Instagrama ili stare stranice',
      'Liči na stranicu koju poslije dobijete',
      'Stiže za 24 sata, besplatno i bez obaveze',
    ],
  },
}

// Šta bude poslije forme, uz samu formu.
export const koraci = [
  { naslov: 'Pogledamo šta radite.', opis: 'Usluge i slike uzmemo sa Instagrama, Facebooka ili stare stranice.' },
  { naslov: 'Pošaljemo link.', opis: 'Skicu otvorite na telefonu kao pravu stranicu i pokažete je kome hoćete.' },
  { naslov: 'Vi odlučite.', opis: 'Ako Vam se sviđa, dogovorimo šta stranica treba imati. Ako ne, ništa ne dugujete.' },
]

export const obrazac = {
  nad: 'Skica po mjeri',
  naslov: 'Pošaljite nam svoju firmu.',
  uvod: 'Dovoljno je par riječi. Za 24 sata se javimo na kontakt koji ostavite, sa linkom na skicu.',
  polja: {
    firma: 'Naziv firme',
    djelatnost: 'Djelatnost',
    grad: 'Grad',
    kontakt: 'Telefon, Viber ili email',
    link: 'Instagram ili stara stranica (ako imate)',
    napomena: 'Šta Vam je najvažnije? (nije obavezno)',
  },
  primjer: 'Na primjer: da mušterije vide cjenovnik i zakažu termin.',
  dugme: 'Tražim besplatnu skicu',
  saljem: 'Šaljem',
  ispod: 'Besplatno i bez obaveze. Podatke koristimo samo da Vam odgovorimo.',
  hvala: {
    naslov: 'Hvala, stiglo je.',
    opis: 'Pogledamo Vašu firmu i za 24 sata se javimo sa skicom na kontakt koji ste ostavili.',
  },
  greska: { tekst: 'Forma nije otišla. Provjerite internet i pokušajte ponovo, ili', whatsapp: 'pošaljite isti tekst preko WhatsAppa.' },
  fali: {
    firma: 'Upišite naziv firme, stoji na vrhu skice.',
    djelatnost: 'Upišite čime se bavite, od toga zavisi izgled skice.',
    kontakt: 'Upišite telefon ili mail, da Vam pošaljemo link na skicu.',
    kontaktKriv: 'Provjerite telefon ili mail, čini se da nešto fali.',
  },
  zamka: 'Ne popunjavati:',
}

export const pitanja = {
  nad: 'Česta pitanja',
  naslov: 'Prije nego što pošaljete.',
  lista: [
    {
      p: 'Ko u BiH pravi besplatnu skicu web stranice?',
      o: 'Hunar, web studio iz Bosne i Hercegovine, besplatnu skicu pravi svakoj firmi iz BiH prije nego išta platite. Dobijete link koji otvorite na telefonu kao pravu stranicu. Ako Vam se ne sviđa, ništa ne dugujete.',
    },
    {
      p: 'Je li skica zaista besplatna?',
      o: 'Jeste. Skicu ne plaćate i ne potpisujete ništa. Ako Vam se ne sviđa, ništa ne dugujete.',
    },
    {
      p: 'Po čemu se skica po mjeri razlikuje od osnovne?',
      o: 'Osnovna je isti šablon za sve firme iste vrste. Skicu po mjeri radimo mi, sa Vašim uslugama, tekstom i slikama, pa liči na stranicu koju poslije dobijete.',
    },
    {
      p: 'Šta ako skica nije ono što tražim?',
      o: 'Recite nam šta Vam ne odgovara, pa je doradimo. Ako ne želite dalje, i to je u redu.',
    },
    {
      p: 'Imam samo Instagram. Može li skica?',
      o: 'Može. Iz Instagrama uzmemo slike i usluge, a stranicu poslije povežete sa profilom.',
    },
    {
      p: 'Koliko košta stranica?',
      o: `Početne cijene su na stranici Cijene, a tačan iznos dobijete u ponudi, kad kroz skicu vidimo šta Vam treba. ${placanje.bs.kratko}`,
    },
  ],
}

export const vise = {
  nad: 'Detaljnije',
  linkovi: [
    { tekst: 'Cijene i paketi', put: '/cijene' },
    { tekst: 'Već imate stranicu? Provjerite je besplatno', put: '/provjera' },
    { tekst: 'Radovi i studije slučaja', put: '/radovi' },
    { tekst: 'Šta sve radimo', put: '/usluge' },
  ],
}

export const poziv = {
  nad: 'Radije pišete?',
  naslov: 'Skicu možete tražiti i na WhatsApp.',
  opis: 'Pošaljite naziv firme i šta radite, pa Vam skicu pošaljemo i tako. Odgovaramo lično.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
  poruka: 'Zdravo, želim besplatnu skicu stranice za svoju firmu.',
}
