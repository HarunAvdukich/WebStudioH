// Riječi klijenata, jedan tekst po klijentu za cijeli sajt (početna, radovi, studije, usluge,
// gradovi, engleski). Klijenti su odobrili recenzije (20. 11. 2026), a potpis je naziv firme.
// Bez brojki koje zastare: tačan broj oglasa i artikala, sa datumom, stoji uz rad (src/brojke.js).
export const recenzije = {
  mrt: {
    ime: 'mrt.ba', cime: 'Motorremont, alati i oprema', put: 'https://mrt.ba',
    bs: 'Prije smo svaku promjenu cijene i stanja prepisivali ručno na OLX. Sada artikal unesemo jednom u administraciji, a stranica i oglasi na OLX-u se ažuriraju sami. Prezadovoljni smo i sa Hunarom radimo i dalje.',
    en: 'We used to copy every price and stock change to OLX by hand. Now we enter a product once in the admin, and both the site and the OLX listings update themselves. We are very happy with it and still work with Hunar.',
  },
  smarttime: {
    ime: 'SmartTime', cime: 'Satovi, servis i graviranje', put: 'https://smarttime.ba',
    bs: 'Htjeli smo da kupac sa telefona za par minuta nađe sat i naruči ga. Sada bira između preko 500 modela, a termin za graviranje ili servis rezerviše sam, bez poziva. Prezadovoljni smo i svakome bismo ih preporučili.',
    en: 'We wanted customers to find a watch on their phone and order it within a couple of minutes. Now they choose from over 500 models and book engraving or repairs themselves, without a call. We are very happy and would recommend them to anyone.',
  },
  caneras: {
    ime: 'caneras.ba', cime: 'Električni bicikli i skuteri', put: 'https://caneras.ba',
    bs: 'Trebala nam je stranica na kojoj kupac uporedi naše modele i odmah vidi koji mu odgovara. Sada filtrira bicikle, skutere i tricikle i gleda ih jedan pored drugog u tabeli. Stranica izgleda tačno kako smo zamislili brend.',
    en: 'We needed a site where buyers compare our models and see right away which one suits them. Now they filter bikes, scooters and tricycles and see them side by side in a table. The site looks exactly the way we imagined the brand.',
  },
}

// Recenzije sa Google profila firme, od riječi do riječi (zato bez naših ispravki). Privatna osoba
// stoji imenom i početnim slovom. Kad se pojavi nova: dopuniti listu, broj, ocjenu i datum.
export const googleRecenzije = {
  ocjena: 5,
  broj: 3,
  datum: '2026-12-27',
  lista: [
    { ko: 'sarenii', bs: 'Svaka cast, vrhunski odradjeno sve i prije nego sto je obecano', en: 'Well done, everything done superbly, and sooner than promised' },
    { ko: 'Smart Time', bs: 'Pravi najbolje web stranice, svaka čast!', en: 'Makes the best websites, well done!' },
    { ko: 'Rahmedin I.', bs: 'Najbolji', en: 'The best' },
  ],
}
