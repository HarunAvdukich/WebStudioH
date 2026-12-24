// Brojevi, padeži i kratka imena, bez uvoza, da ih provjeri i tests/emporium.test.mjs.
export const broj = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.')
export const km = (n) => `${broj(n)}\u00a0KM`
export const mn = (n, jedna, dvije, pet) => {
  const d = n % 10, s = n % 100
  return d === 1 && s !== 11 ? jedna : d > 1 && d < 5 && (s < 10 || s > 20) ? dvije : pet
}
// vrsta: [natpis na dugmetu, 1 (nominativ), 2 do 4, 5 i više, akuzativ za rečenicu "tražim ..."]
export const VRSTE = {
  sve: ['Sve', 'nekretnina', 'nekretnine', 'nekretnina', 'nekretninu'],
  stan: ['Stanovi', 'stan', 'stana', 'stanova', 'stan'],
  kuca: ['Kuće', 'kuća', 'kuće', 'kuća', 'kuću'],
  zemljiste: ['Zemljišta', 'zemljište', 'zemljišta', 'zemljišta', 'zemljište'],
  poslovni: ['Poslovni', 'poslovni prostor', 'poslovna prostora', 'poslovnih prostora', 'poslovni prostor'],
  garaza: ['Garaže', 'garaža', 'garaže', 'garaža', 'garažu'],
}
export const rijec = (n, v) => mn(n, ...VRSTE[v].slice(1, 4))
export const kolicina = (n, v) => `${broj(n)} ${rijec(n, v)}`
export const kupatila = (n) => `${n} ${mn(n, 'kupatilo', 'kupatila', 'kupatila')}`
export const sobe = (n) => `${n}\u00a0${mn(n, 'spavaća\u00a0soba', 'spavaće\u00a0sobe', 'spavaćih\u00a0soba')}`

// Ime za prvi ekran: bez uzvika, oznaka spratnosti (Pr+1S) i kvadrature koja već piše ispod.
export function kratko(x) {
  let t = x.n.replace(/^(NOVA PONUDA|ZA INVESTITORE)[!:,]?\s*/, '').replace(/!(?=\s+\S)/g, ',').replace(/!/g, '').replace(/^Š naselje, R/, 'Š naselje, r')
    .replace(/\s*(spratnosti\s+)?\b(Sut|Pod|Po|Pr|P)(\+[\dA-Za-z]+)+/g, '')
  if (x.m) t = t.replace(new RegExp(`,?\\s+((ukupne|površine|površina|od|cca)\\s+)*${`(${x.m}|${broj(x.m)})`.replace(/\./g, '\\.')}(,\\d+)?\\u00a0m²(?! i )`), (c, _, __, ___, ____, i, cijelo) => (/\spo$/.test(cijelo.slice(0, i)) ? c : ''))
  return t.split(/, (?=odli|idea|sa urednim|parcela )/)[0].replace(/\s+,/g, ',').replace(/\s+/g, (r) => (r.includes('\u00a0') ? '\u00a0' : ' ')).replace(/[\s,]+$/, '').trim()
}
// Kvadratura i sobe ispod imena. Kvadratura se ne ponavlja ako već stoji u imenu.
export const mjere = (x, ime = '') => [
  x.m && !ime.includes(`${broj(x.m)}\u00a0m²`) && !ime.includes(`${x.m}\u00a0m²`) && `${broj(x.m)}\u00a0m²`,
  x.s && sobe(x.s),
].filter(Boolean).join(', ')
