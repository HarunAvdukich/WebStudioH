export const asset = (file) => import.meta.env.BASE_URL + file + '.webp'

export const services = [
  {
    id: 'prozor',
    title: 'Prozori i vrata',
    short: 'ALU, PVC i drvo-aluminij',
    photo: 'ulaz-plavi',
    caption: 'Ulazna vrata s bočnim staklom',
    copy: 'Prozori, ulazna i balkonska vrata po mjeri. Pri odabiru su bitni dimenzije otvora, način otvaranja i količina svjetla koju želite u prostoru.',
    ask: 'Broj otvora, približne mjere i mijenjate li postojeću stolariju.',
  },
  {
    id: 'staklo',
    title: 'Staklene stijene i IZO staklo',
    short: 'Klizne stijene i unutrašnje pregrade',
    photo: 'terasa-staklo',
    caption: 'Ostakljena terasa iz više uglova',
    copy: 'Klizne stijene povezuju prostor s terasom, a fiksne zatvaraju velike otvore. Izrađujemo i IZO staklo te staklene pregrade za enterijere.',
    ask: 'Širina i visina otvora te želite li prolaz kroz stijenu.',
  },
  {
    id: 'ograde',
    title: 'Ograde i rukohvati',
    short: 'Aluminij, staklo i kovano željezo',
    photo: 'kovana-ograda',
    caption: 'Kovana ograda na unutrašnjem stepeništu',
    copy: 'Ograde za balkone, terase i stepeništa. Materijal, rukohvat i način pričvršćivanja biraju se prema prostoru.',
    ask: 'Približna dužina, fotografija prostora i željena vrsta ograde.',
  },
  {
    id: 'rolete',
    title: 'Rolete, grilje i garažna vrata',
    short: 'Za dom i poslovni prostor',
    photo: 'garaza',
    caption: 'Garažna vrata na svijetloj fasadi',
    copy: 'Rolete i grilje za kontrolu svjetla i privatnosti. Za garaže nudimo rolo vrata s daljinskim otvaranjem.',
    ask: 'Mjere otvora i podatak o postojećim roletama ili vratima.',
  },
  {
    id: 'objekti',
    title: 'Fasade i poslovni ulazi',
    short: 'Staklene fasade, Alucobond i senzorska vrata',
    photo: 'katalog/staklenefasade',
    caption: 'Staklena fasada iz službenog kataloga',
    copy: 'U službenom katalogu su staklene i ventilirajuće fasade te automatska ulazna vrata sa senzorom. Za upit o poslovnom objektu pošaljite nam nacrt ili fotografiju postojeće fasade.',
    ask: 'Vrsta objekta, lokacija i približne dimenzije fasade ili ulaza.',
  },
]

export const filters = [
  ['sve', 'Svi radovi'],
  ['staklo', 'Ostakljenje'],
  ['vrata', 'Vrata'],
  ['ograde', 'Ograde i stepeništa'],
]

export const projects = [
  { id: 'klizne-stijene', type: 'staklo', name: 'Staklene stijene uz bazen', alt: 'Niz staklenih otvora uz bazen i porodičnu kuću', note: 'Vanjsko ostakljenje', detail: 'Niz ostakljenih otvora uz kamenu terasu i bazen.' },
  { id: 'ured', type: 'staklo', name: 'Staklena pregrada za ured', alt: 'Staklena pregrada s crnim okvirima u svijetlom uredu', note: 'Poslovni prostor', detail: 'Staklene plohe razdvajaju prostor i propuštaju dnevno svjetlo.' },
  { id: 'ulaz-plavi', type: 'vrata', name: 'Ulazna vrata s bočnim staklom', alt: 'Tamna ulazna vrata s bočnim staklom uz kameni zid', note: 'Ulazna vrata', detail: 'Puni tamni panel i usko bočno ostakljenje.' },
  { id: 'terasa-staklo', type: 'staklo', name: 'Ostakljena terasa', alt: 'Četiri pogleda na terasu sa staklenim stijenama u tamnim okvirima' },
  { id: 'ulaz-drvo', type: 'vrata', name: 'Ulazna vrata s dekorativnim linijama', alt: 'Smeđa ulazna vrata s horizontalnim linijama i dugom ručkom' },
  { id: 'kovana-ograda', type: 'ograde', name: 'Kovana ograda stepeništa', alt: 'Kovana ograda s ukrasnim motivima na unutrašnjem stepeništu' },
  { id: 'garaza', type: 'vrata', name: 'Garažna vrata', alt: 'Antracit garažna vrata na svijetloj fasadi' },
  { id: 'polukruzna-ograda', type: 'ograde', name: 'Polukružna ograda', alt: 'Polukružna metalna ograda s rukohvatom' },
  { id: 'ograda-crna', type: 'ograde', name: 'Crna ograda stepeništa', alt: 'Crna metalna ograda na svijetlom stepeništu' },
  { id: 'staklo-bazen', type: 'staklo', name: 'Ostakljenje prostora uz bazen', alt: 'Tamni okviri staklene stijene ispred bazena' },
  { id: 'ulaz-bijeli', type: 'vrata', name: 'Bijela vrata s matiranim staklom', alt: 'Bijela ulazna vrata s matiranim bočnim staklom' },
  { id: 'stepenice', type: 'ograde', name: 'Metalna konstrukcija stepenica', alt: 'Drvena gazišta na metalnoj konstrukciji unutrašnjih stepenica' },
  { id: 'ulaz-dekor-hrasta', type: 'vrata', name: 'Ulazna vrata u dekoru drveta', alt: 'Topli dekor drveta u crnom okviru s bočnim staklom' },
  { id: 'ulaz-svijetli', type: 'vrata', name: 'Svijetla vrata s bočnim staklom', alt: 'Svijetla ulazna vrata s dugom crnom ručkom i uskim bočnim staklom' },
  { id: 'ulaz-antracit', type: 'vrata', name: 'Antracit ulazna vrata', alt: 'Antracit vrata s uskim bočnim staklom na svijetloj fasadi' },
]