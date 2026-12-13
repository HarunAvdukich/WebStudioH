// Sav sadržaj demoa Vortexa. Izvori: katalog "Vortex 2026" i javne objave stranice
// "Vortex namještaj" na Facebooku (skinute 11. 12. 2026). Bez JSX-a, da ga testovi čitaju.

export const FIRMA = {
  ime: 'Vortex namještaj',
  slogan: 'Spavanje je zabavno.',
  adresa: 'Poslovna zona Vila 29, Bukva, 74260 Tešanj',
  mobiteli: [
    { prikaz: '062 595 151', e164: '38762595151' },
    { prikaz: '061 970 564', e164: '38761970564' },
  ],
  mail: 'Vortexdootesanj@gmail.com',
  radno: 'Radnim danima od 8:00 do 15:00',
  facebook: 'https://www.facebook.com/p/Vortex-namje%C5%A1taj-61585748004115/',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Vortex+namje%C5%A1taj+Poslovna+zona+Vila+29+Te%C5%A1anj',
}

// Boje su okvirne: prave uzorke štofa kupac gleda u showroomu.
export const STOFOVI = [
  { id: 'petrolej', ime: 'Petrolej', hex: '#1c4660' },
  { id: 'pijesak', ime: 'Pijesak', hex: '#b49c82' },
  { id: 'krem', ime: 'Krem', hex: '#d9cdb9' },
  { id: 'bronza', ime: 'Bronza', hex: '#9a5a22' },
  { id: 'puder', ime: 'Puder roza', hex: '#c08f8c' },
  { id: 'crvena', ime: 'Crvena', hex: '#8c1d24' },
  { id: 'cokolada', ime: 'Čokolada', hex: '#4b342a' },
  { id: 'plava', ime: 'Plava', hex: '#3b6489' },
  { id: 'siva', ime: 'Siva', hex: '#6c6b69' },
  { id: 'antracit', ime: 'Antracit', hex: '#33363b' },
]
export const stof = (id) => STOFOVI.find((s) => s.id === id) || STOFOVI[0]

export const DIMENZIJE = ['90×200', '120×200', '140×200', '160×200', '180×200', '200×200']

const dz = 'Madrac sa džepičastom jezgrom'
const kutija = 'Kutija za odlaganje'
const TEH_DIAMOND = ['Metalna konstrukcija', 'Latoflex lamelna podnica', 'Sanduk koji se diže na plinskim amortizerima', 'Madrac visine 22 cm', 'Džepičasta jezgra', 'Platno madraca 350 g/m²', 'Premium tkanina']

// recolor: true znači da se na prvoj fotografiji štof prebojava (maske.py).
export const KREVETI = [
  { slug: 'diamond', ime: 'Diamond', recolor: true, crta: 'Luksuz koji se vidi, udobnost koja se osjeća.',
    opis: 'Prošiveno uzglavlje sa šestouglovima i dvije kutije za odlaganje.', spec: TEH_DIAMOND,
    slike: ['diamond', 'diamond-soba', 'diamond-kutija', 'diamond-uzglavlje', 'diamond-noge'], kutije: true, od: 140,
    akcija: { stara: 1200, nova: 960, do: '2026-12-12' } },
  { slug: 'square', ime: 'Square', recolor: true, crta: 'Savršen spoj udobnosti i praktičnosti.',
    opis: 'Uzglavlje od šest polja. Boja po želji kupca.', spec: [dz, 'Krevet sa ramom', kutija, 'Vlastiti dizajn i proizvodnja'],
    slike: ['square', 'square-soba'], kutije: true },
  { slug: 'rino', ime: 'Rino', recolor: true, crta: 'Za snove bez kompromisa.',
    opis: 'Dva velika polja na uzglavlju, mirne linije.', spec: ['Madrac visine 20 cm sa džepičastom jezgrom', 'Čvrst i stabilan ram', kutija],
    slike: ['rino', 'rino-soba'], kutije: true },
  { slug: 'kosmos', ime: 'Kosmos', recolor: true, novo: true, crta: 'Tri kruga na uzglavlju, kao planete.',
    opis: 'Tapacirani krevet sa visokim madracem i spremnikom.', spec: ['Madrac visine 30 cm', 'Spremnik za odlaganje', 'Tapacirano uzglavlje'],
    slike: ['kosmos'], kutije: true },
  { slug: 'luna', ime: 'Luna', recolor: true, novo: true, crta: 'Asimetrično, valovito uzglavlje.',
    opis: 'Madrac je uvučen u tapacirani ram, pa linija kreveta ostaje uredna.', spec: ['Madrac s memory pjenom, visine 28 cm', 'Upadajući ram', 'Tapacirana kutija visine 35 cm'],
    slike: ['luna'] },
  { slug: 'aria', ime: 'Aria', recolor: true, novo: true, crta: 'Više od kreveta.',
    opis: 'Zatvoreno ležište i prošiveno uzglavlje. Štof, boja i obrada po želji.', spec: ['Fiksno ležište', 'Madrac visine 30 cm', 'Dostupan u svim dimenzijama'],
    slike: ['aria', 'aria-2'] },
  { slug: 'bravo', ime: 'Bravo', crta: 'Sanjajte u krevetu Bravo.',
    opis: 'Visoko uzglavlje sa okomitim štepom. Može i u dvije odvojene kutije, lakše za unošenje.', spec: [dz, 'Dvije kutije sa spremnikom', 'Tapacirano uzglavlje', 'Različite boje i dimenzije'],
    slike: ['bravo', 'bravo-soba'], kutije: true },
  { slug: 'king', ime: 'King', crta: 'Kraljevski komfor. Savršen san.',
    opis: 'Čipkano prošiveno uzglavlje i madrac koji dolazi uz krevet.', spec: ['Džepičasto jezgro 14 cm', 'VH 32/36 pjena 5 cm', 'VH 30/50 pjena 5 cm', 'Platno 450 g sa skidivom navlakom', 'Latoflex', kutija],
    slike: ['king', 'king-soba'] },
  { slug: 'butterfly', ime: 'Butterfly', crta: 'Otvara se kao leptir.',
    opis: 'Dvije kutije koje se dižu svaka za sebe, po jedna za svaku stranu kreveta.', spec: TEH_DIAMOND,
    slike: ['butterfly', 'butterfly-pola', 'butterfly-otvoren', 'butterfly-presjek'], kutije: true, od: 140 },
  { slug: 'cloud', ime: 'Cloud', crta: 'Mekane forme. Miran san.',
    opis: 'Zaobljeni ram bez oštrih ivica, sa podnicom koja se diže.', spec: [dz, 'Latoflex podnica', kutija],
    slike: ['cloud-soba', 'cloud', 'cloud-otvoren'] },
  { slug: 'castle', ime: 'Castle', crta: 'Spavaj kao kralj.',
    opis: 'Visoko uzglavlje sa uskim okomitim poljima i svijetli porub.', spec: ['Vrhunski materijali', 'Vlastita proizvodnja'],
    slike: ['castle'] },
  { slug: 'hellena', ime: 'Hellena', crta: 'Neka svaka noć bude odmor.',
    opis: 'Visoko uzglavlje i dva ležišta jedno uz drugo.', spec: ['Vlastita proizvodnja', 'Boja i dimenzija po dogovoru'],
    slike: ['hellena'] },
  { slug: 'laura', ime: 'Laura', crta: 'Udobnost koja traje.',
    opis: 'Uzak krevet sa kutijom, za dječiju sobu ili samca. Dječiji komplet u istoj boji: krevet, fotelja i lazy bag.', spec: [dz, kutija, 'Vlastiti dizajn i proizvodnja'],
    slike: ['laura', 'laura-roza', 'laura-plava', 'laura-radionica'], doDimenzije: 120,
    komad: { tekst: 'Posljednji komad, 120×200', cijena: 440 } },
]

// Slojevi odozgo prema dolje, u centimetrima (katalog 2026). Razlika do ukupne visine su navlaka i štep.
export const MADRACI = [
  { slug: 'basic', ime: 'Basic', visina: 16, crta: 'Udobnost za miran san, svake noći.', tvrdoca: 'Pjena, bez opruga',
    slojevi: [['pjena', 'Spužva 30/50', 16]],
    spec: ['Skidiva navlaka, periva na 30 °C', 'Navlaka Aloe Vera 230 g', 'Jezgro od spužve 30/50', 'Rajfešlus na pola', 'Nosivost do 80 kg'] },
  { slug: 'comfort', ime: 'Comfort', visina: 20, crta: 'Vrhunska udobnost za kvalitetan san.', tvrdoca: 'Opruge i HR pjena sa obje strane',
    slojevi: [['hr', 'Pjena HR 35/36', 3], ['opruge', 'Džepičasto jezgro', 14], ['hr', 'Pjena HR 35/36', 3]],
    spec: ['Skidiva navlaka', 'Štepana s vatelinom 200 g', 'Termofilc 2×800 g', 'Džepičasto jezgro 14 cm', 'Kajle 8×14 cm', 'Nosivost do 80 kg'] },
  { slug: 'royal', ime: 'Royal', visina: 22, crta: 'Mekši gornji sloj, čvrsta osnova.', tvrdoca: 'Opruge, mekša gornja ploča',
    slojevi: [['vh', 'Pjena VH 32/36', 3], ['opruge', 'Džepičasto jezgro', 14], ['pu', 'Pjena 30/40', 2]],
    spec: ['Skidiva navlaka', 'Štepana s vatelinom 200 g', 'Džepičasto jezgro 14 cm', 'Kajle PU 30, 14×8 cm', 'Rajfešlus sa tri strane', 'Nosivost do 80 kg'] },
  { slug: 'prestige', ime: 'Prestige', visina: 25, crta: 'Viši madrac sa debelom donjom pločom.', tvrdoca: 'Opruge i 5 cm VH pjene',
    slojevi: [['pu', 'Pjena PU 30', 3], ['opruge', 'Džepičasto jezgro', 14], ['vh', 'Pjena VH 32/36', 5]],
    spec: ['Skidiva navlaka', 'Štepana s vatelinom 230 g', 'Termofilc 2×800 g', 'Džepičasto jezgro 14 cm', 'Kajle 14×8 PU', 'Nosivost do 80 kg'] },
  { slug: 'majestic', ime: 'Majestic Elite', visina: 29, crta: 'Mekana i tvrda strana u jednom madracu.', tvrdoca: 'Dvije strane: mekša i tvrđa',
    slojevi: [['memory', 'Memory pjena', 3], ['pu', 'Pjena PU 30', 3], ['opruge', 'Džepičasto jezgro', 18], ['pu', 'Pjena PU 30', 2]],
    spec: ['Skidiva navlaka 300 g', 'Gornja ploča memory 3 cm', 'Džepičasto jezgro 18 cm', 'Filc 2×800 g', 'Okreće se: dvije udobnosti'] },
]

export const NADMADRAC = {
  slug: 'nadmadrac', ime: 'Nadmadrac memory 5 cm', crta: 'Memory pjena 40/50, urolan za prijevoz.',
  spec: ['Visina 5 cm', 'Memory pjena 40/50', 'Skidiva navlaka 300 g, periva na 40 °C', 'Dolazi urolan i komprimiran'],
  cijene: { '90×200': 70, '120×200': 80, '140×200': 90, '160×200': 120, '180×200': 140, '200×200': 180 },
}

export const FOTELJE = [
  { slug: 'relax', ime: 'Relax', crta: 'Udobnost koja se prilagođava Vama.', koraci: ['relax-1', 'relax-2', 'relax-3'], slika: 'relax' },
  { slug: 'cosy', ime: 'Cosy', crta: 'Rebrasti štof, isti trik.', koraci: ['cosy-1', 'cosy-2', 'cosy-3'], slika: 'cosy' },
].map((f) => ({ ...f, spec: ['Spužva visoke udobnosti', 'Skidiva navlaka, periva u mašini na 30 °C', 'Razvlači se u ležaj', 'Dodatni jastuk uključen'] }))

export const LAZY = {
  slug: 'lazy-bag', ime: 'Lazy Bag', crta: 'Udobnost koja se prilagođava Vama.',
  boje: [['bez', 'Bež'], ['siva', 'Siva'], ['crvena', 'Crvena'], ['crna', 'Crna']],
  spec: ['Punjen mljevenom spužvom', 'Periva navlaka, 30 °C', 'Nosivost do 150 kg', 'Više boja i dezena'],
}
export const PUF = {
  slug: 'puf', ime: 'Puf', crta: 'Savršen dodatak za svaki prostor.',
  boje: [['bez', 'Bež'], ['braon', 'Braon'], ['crvena', 'Crvena'], ['crna', 'Crna']],
  spec: ['60 × 60 × 40 cm', 'I u dimenzijama po želji', 'Čvrsta konstrukcija', 'Lako se čisti'],
}

export const KATEGORIJE = [
  { id: 'kreveti', ime: 'Kreveti' },
  { id: 'madraci', ime: 'Madraci' },
  { id: 'dnevni', ime: 'Fotelje i pufovi' },
]

export const krevet = (slug) => KREVETI.find((k) => k.slug === slug)
export const madrac = (slug) => MADRACI.find((m) => m.slug === slug)

// Svaki proizvod u istom obliku, za stranicu proizvoda i upit.
export const PROIZVODI = [
  ...KREVETI.map((k) => ({ ...k, vrsta: 'krevet' })),
  ...MADRACI.map((m) => ({ ...m, vrsta: 'madrac', slike: [m.slug, `${m.slug}-presjek`] })),
  { ...NADMADRAC, vrsta: 'nadmadrac', slike: ['nadmadrac'] },
  ...FOTELJE.map((f) => ({ ...f, vrsta: 'fotelja', ime: `Fotelja ${f.ime}`, slike: [f.slika, ...f.koraci] })),
  { ...LAZY, vrsta: 'lazy', slike: ['lazy-soba', 'lazy-par', ...LAZY.boje.map(([b]) => `lazy-${b}`)] },
  { ...PUF, vrsta: 'puf', slike: ['puf-soba', ...PUF.boje.map(([b]) => `puf-${b}`)] },
  { slug: 'tabure', ime: 'Tabure 45×45', vrsta: 'tabure', crta: 'Više boja, visina 40 cm.', slike: ['tabure'],
    spec: ['45 × 45 cm, visina 40 cm', 'Sjedište obloženo memory spužvom 30/50', 'Više boja'] },
]
export const proizvod = (slug) => PROIZVODI.find((p) => p.slug === slug)

export const KM = (n) => `${n.toLocaleString('de-DE')} KM`

// Akcija vrijedi do navedenog dana uključivo; poslije se pokazuje samo redovna cijena.
export const akcijaTraje = (a, danas = new Date()) => danas <= new Date(`${a.do}T23:59:59`)

// PROBNE cijene (odluka vlasnika Hunara, 11. 12. 2026), dok Vortex ne pošalje cjenovnik.
// Objavljene su samo: nadmadraci, Diamond (1.200 KM, akcija 960) i Laura posljednji komad.
const KREVET_160 = { diamond: 1200, butterfly: 1300, king: 1250, castle: 1200, cloud: 1150, aria: 1100, kosmos: 1050, bravo: 990, luna: 990, square: 950, hellena: 950, rino: 890, laura: 800 }
const POMAK = { '90×200': -300, '120×200': -180, '140×200': -80, '160×200': 0, '180×200': 120, '200×200': 220 }
const MADRAC_160 = { basic: 250, comfort: 390, royal: 450, prestige: 520, majestic: 690 }
const FAKTOR = { '90×200': 0.62, '120×200': 0.8, '140×200': 0.9, '160×200': 1, '180×200': 1.15, '200×200': 1.3 }
export const DOPLATA = { basic: 0, comfort: 90, royal: 150, prestige: 220, majestic: 390 }
const OSTALO = { relax: 320, cosy: 340, 'lazy-bag': 90, puf: 70, tabure: 50 }
export const DOSTAVA = 30

const na10 = (n) => Math.round(n / 10) * 10

export const zadanaMjera = (p) => {
  const d = dimenzijeZa(p)
  return d.includes('160×200') ? '160×200' : d[d.length - 1]
}

// izbor: { dim: '160×200' | 'po-mjeri', svoja: [s, d], madrac: slug }
export function cijena(p, izbor = {}, danas = new Date()) {
  if (p.vrsta !== 'krevet' && p.vrsta !== 'madrac' && p.vrsta !== 'nadmadrac') return { iznos: OSTALO[p.slug], probna: true }
  const poMjeri = izbor.dim === 'po-mjeri'
  // po mjeri: sljedeća veća standardna širina, uz 10% više
  const dim = poMjeri
    ? DIMENZIJE.find((d) => parseInt(d, 10) >= (izbor.svoja?.[0] ?? 160)) || '200×200'
    : izbor.dim || zadanaMjera(p)
  const vise = poMjeri ? 1.1 : 1
  if (p.vrsta === 'nadmadrac') return { iznos: p.cijene[dim], probna: false }
  if (p.vrsta === 'madrac') return { iznos: na10(MADRAC_160[p.slug] * FAKTOR[dim] * vise), probna: true }
  const doplata = DOPLATA[izbor.madrac] || 0
  const redovna = na10((KREVET_160[p.slug] + POMAK[dim]) * vise)
  const probna = !(p.slug === 'diamond' && dim === '160×200' && !doplata && !poMjeri)
  if (p.akcija && akcijaTraje(p.akcija, danas)) {
    return { iznos: na10(redovna * (p.akcija.nova / p.akcija.stara)) + doplata, stara: redovna + doplata, napomena: 'Akcija do 12. 12.', probna }
  }
  return { iznos: redovna + doplata, probna }
}

export const zbir = (stavke) => stavke.reduce((z, x) => z + x.jed * x.kol, 0)
export const ukupno = (stavke, nacin) => zbir(stavke) + (nacin === 'dostava' && stavke.length ? DOSTAVA : 0)
export const opisStavke = (x) => [x.mjera, x.madrac && `madrac ${x.madrac}`, x.stof && `štof ${x.stof}`, x.boja, x.kutije].filter(Boolean).join(' · ')
export const brojNarudzbe = (d = new Date(), n = Math.floor(Math.random() * 900) + 100) =>
  `VX-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${n}`
export const STATUSI = ['Nova', 'Potvrđena', 'U izradi', 'Isporučena']
export const PLACANJA = { pouzece: 'Pouzećem', racun: 'Uplatom na račun' }

export function dimenzijeZa(p) {
  return DIMENZIJE.filter((d) => {
    const s = parseInt(d, 10)
    return (!p.od || s >= p.od) && (!p.doDimenzije || s <= p.doDimenzije)
  })
}

// "165 x 210" -> [165, 210]; null ako nisu dva razumna broja.
export function mjera(tekst) {
  const m = String(tekst || '').match(/^\s*(\d{2,3})\s*[×x*\/]\s*(\d{2,3})\s*$/i)
  if (!m) return null
  const [s, d] = [Number(m[1]), Number(m[2])]
  return s >= 60 && s <= 220 && d >= 140 && d <= 230 ? [s, d] : null
}

// Slobodan prostor oko kreveta u sobi. Ram je okvirno 8 cm širi, uzglavlje dodaje 12 cm dužine.
export function prostor(soba, dim, pomak) {
  const [s, d] = dim
  const sirina = s + 8
  const duzina = d + 12
  const x = Math.max(0, Math.min(pomak, soba.s - sirina))
  return { sirina, duzina, x, lijevo: x, desno: soba.s - sirina - x, dno: soba.d - duzina, stane: sirina <= soba.s && duzina <= soba.d }
}

