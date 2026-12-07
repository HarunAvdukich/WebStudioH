// Sve činjenice su iz objava Master Fitnessa (Instagram, Facebook, masterfitness.ba)
// i njihovog Google profila, preuzeto 7. 12. 2026.
export const FIRMA = {
  adresa: 'Put za Aluminij bb, 88000 Mostar',
  tel: '063 595 793',
  wa: '38763595793',
  mail: 'master.fitness.mostar@gmail.com',
  ig: 'https://www.instagram.com/master.fitness.mostar/',
  fb: 'https://www.facebook.com/masterfitnessmostar/',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Master+Fitness+Mostar',
  ocjena: '4,9',
  recenzija: 114,
}

export const wa = (poruka) => `https://wa.me/${FIRMA.wa}?text=${encodeURIComponent(poruka)}`

export const ZONE = [
  { id: 'sala', br: '01', ime: 'Sala' },
  { id: 'kardio', br: '02', ime: 'Kardio' },
  { id: 'grupni', br: '03', ime: 'Grupni treninzi' },
  { id: 'treneri', br: '04', ime: 'Prvi termin' },
  { id: 'clanarine', br: '05', ime: 'Članarine' },
  { id: 'moj', br: '06', ime: 'Moj Master' },
  { id: 'dolazak', br: '07', ime: 'Dolazak' },
]

// popust: da li se na tu članarinu računa popust za 3, 6 i 12 mjeseci
export const CLANARINE = [
  { id: 'puna', ime: 'Bez ograničenja', kad: '0–24 h', km: 85, popust: true },
  { id: 'dnevna8', ime: 'Svaki dan', kad: '08–22 h', km: 75, popust: true },
  { id: 'jutarnja', ime: 'Jutarnja', kad: '06–14 h', km: 60, popust: true },
  { id: 'studentska', ime: 'Studentska', kad: '08–22 h', km: 60, popust: true },
  { id: 'dvijesedmice', ime: '14 dana', kad: 'dva tjedna', km: 45 },
  { id: 'dvadeset', ime: '20 treninga', kad: 'po dolasku', km: 90 },
  { id: 'jedan', ime: 'Dnevna', kad: 'jedan dan', km: 15 },
]

export const TRAJANJA = [
  { mj: 1, p: 0 },
  { mj: 3, p: 10 },
  { mj: 6, p: 20 },
  { mj: 12, p: 25 },
]

export const cijena = (clanarina, mj) => {
  const t = TRAJANJA.find((x) => x.mj === mj)
  if (!clanarina.popust) return { ukupno: clanarina.km, mjesecno: null, usteda: 0 }
  const puno = clanarina.km * t.mj
  const ukupno = Math.round(puno * (100 - t.p)) / 100
  return { ukupno, mjesecno: Math.round((ukupno / t.mj) * 100) / 100, usteda: Math.round((puno - ukupno) * 100) / 100 }
}

export const km = (n) => `${n.toLocaleString('de-DE', { maximumFractionDigits: 2 })} KM`

export const DANI = ['Pon', 'Uto', 'Sri', 'Čet', 'Pet']

export const PROGRAMI = [
  { id: 'training', ime: 'Training Camp', dani: [0, 2, 3], sat: '18:00', trener: 'Marinko Martinović', km: 200, za: 'za ciklus od 8 tjedana', grupa: 'pocetnici',
    opis: 'Strukturiran program za početnike: opterećenje raste postepeno, mjerenje na početku i na kraju, savjeti za prehranu.' },
  { id: 'bestrong', ime: 'BeStrong Camp', dani: [0, 2, 3], sat: '19:00', trener: 'Marinko Martinović', km: 200, za: 'za ciklus od 8 tjedana', grupa: 'svi',
    opis: 'Grupni treninzi uz neograničeno korištenje teretane i individualan program za svakog polaznika.' },
  { id: 'masterfit', ime: 'Master Fit', dani: [0, 2, 4], sat: '20:00', trener: 'Vencel Kožul', km: 100, za: '', grupa: 'muskarci',
    opis: 'Za muškarce koji žele snagu, kondiciju i izdržljivost. Uz to možeš koristiti teretanu.' },
  { id: 'move', ime: 'Move Better', dani: [0, 3], sat: '20:00', trener: 'Antonija Martinović', km: 80, za: '', grupa: 'zene',
    opis: 'Za žene svih godina: pilates i funkcionalni trening, za tijelo koje bolje radi i manje boli.' },
]

export const FILTERI = [
  { id: 'svi', ime: 'Svi programi' },
  { id: 'pocetnici', ime: 'Za početnike' },
  { id: 'zene', ime: 'Za žene' },
  { id: 'muskarci', ime: 'Za muškarce' },
]

export const MAMA = [
  { ime: 'Priprema za porod', opis: 'Dvodnevni tečaj sa ginekologom, babicom, bobath terapeutom i postnatalnim trenerom.', km: 150 },
  { ime: 'Rehabilitacija poslije poroda, uživo', opis: '8 tjedana: mišići zdjeličnog dna, trbuh, leđa i disanje.', km: 300 },
  { ime: 'Rehabilitacija poslije poroda, online', opis: 'Isti program od kuće, u terminu koji ti odgovara.', km: 155 },
]

export const KORACI = [
  'Provede te kroz teretanu i objasni sprave',
  'Napravi početno mjerenje',
  'Sasluša tvoje ciljeve, želje i iskustvo',
  'Uzme u obzir tvoje stanje i mogućnosti',
  'S tobom napravi plan treninga',
]

// Google recenzije, samo imena
export const RECENZIJE = [
  { tekst: 'Super energija, čisto, uredno, dobro opremljeno i zabavno.', ko: 'Emira' },
  { tekst: 'Divna atmosfera, odlični ljudi na pultu i uvijek tu za pomoć.', ko: 'Esma' },
  { tekst: 'Vrhunski inovativni treninzi i stručno vodstvo trenera Marinka!', ko: 'Nela' },
]

// Dio 06: izmišljeni članovi, samo da se vidi kako radi
export const ISTICU = [
  { ime: 'Član 1042', clanarina: 'Bez ograničenja', dana: 1 },
  { ime: 'Član 0917', clanarina: 'Jutarnja', dana: 3 },
  { ime: 'Član 1186', clanarina: 'Studentska', dana: 4 },
  { ime: 'Član 0764', clanarina: 'Svaki dan', dana: 6 },
]

export const NAGRADE = [
  { bodova: 200, ime: 'Dnevna ulaznica za prijatelja' },
  { bodova: 400, ime: 'Termin s trenerom' },
  { bodova: 800, ime: '20% na sljedeću članarinu' },
]
