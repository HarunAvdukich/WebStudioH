// Vrste firmi za skicu uživo (početna i stranice po djelatnosti). Iste boje i ista ideja kao
// public/demoskica.html: svaka djelatnost ima svoju paletu, uslugu i akciju. Tekstovi su primjer.
export const skicaVrste = [
  { id: 'frizer', ime: 'Frizer', bg: '#efe7dc', fg: '#2a211b', ak: '#b4533a', naslov: 'Šišanje i njega kose, bez čekanja', usluge: ['Žensko šišanje', 'Farbanje', 'Pramenovi', 'Muško šišanje'], dugme: 'Zakažite termin' },
  { id: 'ljepota', ime: 'Salon ljepote', kratko: 'Salon', bg: '#f3e8ea', fg: '#3a2430', ak: '#a24b6b', naslov: 'Njega lica, noktiju i kože', usluge: ['Manikir', 'Njega lica', 'Depilacija', 'Masaža'], dugme: 'Zakažite termin' },
  { id: 'stomatolog', ime: 'Stomatolog', bg: '#e8f0f2', fg: '#142a33', ak: '#1f7a8c', naslov: 'Briga o zubima, bez straha od zubara', usluge: ['Pregled', 'Higijena', 'Bijeljenje', 'Hitni slučajevi'], dugme: 'Zakažite pregled' },
  { id: 'restoran', ime: 'Restoran', bg: '#2a1f18', fg: '#f2e6d4', ak: '#d9a441', naslov: 'Domaća kuhinja, svaki dan od 11 do 23', usluge: ['Meni dana', 'Roštilj', 'Deserti', 'Rezervacije'], dugme: 'Rezervišite stol' },
  { id: 'radnja', ime: 'Trgovina', bg: '#eceee3', fg: '#1d2615', ak: '#4c6b2f', naslov: 'Cijeli asortiman na jednom mjestu', usluge: ['Alat', 'Boje', 'Pribor', 'Dostava'], dugme: 'Pošaljite upit' },
  { id: 'usluge', ime: 'Majstor', bg: '#e8edf3', fg: '#17212e', ak: '#2f5d9a', naslov: 'Majstor kojeg zovete samo jednom', usluge: ['Popravke', 'Ugradnja', 'Procjena', 'Hitne intervencije'], dugme: 'Zatražite ponudu' },
]

export const slug = (s) =>
  (s || '')
    .toLowerCase()
    .replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'vasa-firma'
