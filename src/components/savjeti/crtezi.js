// Crteži u člancima (/savjeti/<slug>). U tekstu stoje kao red "[[crtez:ime]]", a posts.js ih
// zamijeni ovim HTML-om. Sve je tekst i CSS (crtezi.css), pa se čita i bez slika i u pretrazi.
// Svaki crtež pokazuje ono što piše u samom članku; cijene se čitaju sa Cijena.
import { narudzba, plus } from '../../stranice/cijene.js'
import { MJESECNO, GODISNJE } from '../../odrzavanje.js'

const km = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')} KM`
const broj = (t) => Number(t.replace(/\D/g, ''))
const cijena = (ime) => broj((narudzba.kartice.find((k) => k.ime === ime)?.cijena.od) ?? plus.paketi.find((p) => p.ime === ime).cijena)

const okvir = (ime, naslov, sadrzaj, opis = '') =>
  `<figure class="cr cr-${ime}" data-pokret="pojavi"><p class="cr__n">${naslov}</p>${sadrzaj}${opis ? `<figcaption>${opis}</figcaption>` : ''}</figure>`

const strelica = '<svg class="cr__str" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 4v15m0 0 6-6m-6 6-6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'

// Prva godina: izrada i održavanje kao dužine u istoj razmjeri, za osnovni i Plus paket.
function prvaGodina(usluga) {
  const redovi = [
    { ime: usluga, izrada: cijena(usluga), odrz: GODISNJE },
    { ime: `${usluga} Plus`, izrada: cijena(`${usluga} Plus`), odrz: MJESECNO * 9 },
  ]
  const max = Math.max(...redovi.map((r) => r.izrada + r.odrz))
  const red = (r) => `<div class="cr-red"><p><span>${r.ime}</span><b>od ${km(r.izrada + r.odrz)}</b></p>
<div class="cr-traka" style="width:${((100 * (r.izrada + r.odrz)) / max).toFixed(1)}%"><span class="je-izrada" style="flex:${r.izrada}">${km(r.izrada)}</span><span class="je-odrz" style="flex:${r.odrz}">${km(r.odrz)}</span></div></div>`
  return okvir('godina', 'Prva godina, sa održavanjem',
    `${redovi.map(red).join('')}<ul class="cr-legenda"><li class="je-izrada">Izrada, plaća se jednom</li><li class="je-odrz">Održavanje sa hostingom i domenom, ${MJESECNO} KM mjesečno, po želji</li></ul>`,
    `Kod paketa Plus prva 3 mjeseca održavanja su u cijeni. Svaka sljedeća godina sa održavanjem je ${km(GODISNJE)}.`)
}

const crtezi = {
  'cijena-stranice': () => prvaGodina('Web stranica'),
  'cijena-shopa': () => prvaGodina('Web shop'),

  // Šta ulazi u cijenu: ponuda razdvojena po tome kad se plaća.
  ponuda: () => {
    const grupa = (kad, stavke) => `<div class="cr-pon__g"><p class="cr__g">${kad}</p><ul>${stavke.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>`
    return okvir('ponuda', 'Ponuda iz koje se sve vidi',
      grupa('Jednom', [['Izrada', 'dizajn, sadržaj, telefon, osnova za Google'], ['Tekstovi i slike', 'piše da li ih šaljete Vi ili ih radi studio']])
      + grupa('Svake godine', [['Domena', 'iznos i datum obnove'], ['Hosting', 'iznos i datum obnove']])
      + grupa('Svaki mjesec, samo ako želite', [['Održavanje', 'ažuriranja, sigurnosne kopije, manje izmjene']]),
      'Ako neka od ovih stavki ne piše u ponudi, pitajte za nju prije nego što prihvatite.')
  },

  // Rok: na čijoj strani je koji korak.
  rok: () => {
    const koraci = [
      ['Dogovor', 'šta stranica treba da uradi', 1, 1],
      ['Skica', 'besplatno, prije plaćanja', 0, 1],
      ['Tekst, cijene i slike', 'ovdje se najčešće čeka', 1, 0],
      ['Izrada', '2 dana od kad sve stigne', 0, 1],
      ['Pregled na telefonu', 'javite šta da promijenimo', 1, 0],
      ['Izmjene i objava', 'na Vašoj domeni', 0, 1],
    ]
    const tacka = (da, ko) => `<td>${da ? `<i><span class="sr-only">${ko}</span></i>` : ''}</td>`
    return okvir('rok', 'Na kome je red',
      `<table><thead><tr><th scope="col">Korak</th><th scope="col">Vi</th><th scope="col">Hunar</th></tr></thead><tbody>${koraci.map(([a, b, vi, mi]) => `<tr${vi && mi ? ' class="je-oba"' : ''}><th scope="row">${a}<small>${b}</small></th>${tacka(vi, 'na Vama')}${tacka(mi, 'na nama')}</tr>`).join('')}</tbody></table>`,
      'Dva dana važe za stranicu, osnovni web shop i zakazivanje. Trgovina sa OLX vezom i uvozom traje duže, a rok piše u ponudi.')
  },

  // Više dobavljača: četiri oblika podataka, jedan katalog.
  dobavljaci: () => okvir('dobavljaci', 'Četiri oblika podataka, jedan katalog',
    `<div class="cr-dob">
<ul class="cr-dob__izvori"><li><b>API</b><span>najpouzdaniji</span></li><li><b>Feed</b><span>XML ili CSV</span></li><li><b>Tabela</b><span>neko je šalje</span></li><li><b>Web stranica</b><span>traži provjeru</span></li></ul>
<svg class="cr-dob__spoj" viewBox="0 0 64 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C40 30 24 120 64 120M0 90c36 0 28 30 64 30M0 150c36 0 28-30 64-30M0 210c40 0 24-90 64-90" vector-effect="non-scaling-stroke"/></svg>
<svg class="cr-dob__spoj je-dole" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true"><path d="M60 0c0 26 60 14 60 40M180 0c0 26-60 14-60 40" vector-effect="non-scaling-stroke"/></svg>
<div class="cr-dob__katalog"><b>Isti oblik za sve</b><ul><li>naziv</li><li>cijena</li><li>zaliha</li><li>slike</li><li>EAN barkod</li></ul></div>
<div class="cr-dob__izlaz">${strelica}<p><b>Vaš web shop</b><span>a iz njega OLX i Ananas</span></p></div>
</div>`,
    'Svaki dobavljač ima svoju vezu, a trgovina vidi samo jedan, uredan oblik.'),

  // Isti artikal kod dva dobavljača: spaja ih barkod, a cijenu bira pravilo.
  'isti-artikal': () => {
    const dob = (ime, naziv, nabavna, zaliha, bira) => `<div class="cr-ist__d${bira ? ' je-bira' : ''}"><p>${ime}</p><b>${naziv}</b><dl><div><dt>EAN</dt><dd>2005310000045</dd></div><div><dt>Nabavna</dt><dd>${nabavna}</dd></div><div><dt>Zaliha</dt><dd>${zaliha}</dd></div></dl></div>`
    return okvir('isti', 'Dva spiska, jedna kartica u trgovini',
      `<div class="cr-ist">${dob('Dobavljač A', 'KOSILICA BENZ. 53CM', '580 KM', 'nema', false)}${dob('Dobavljač B', 'Motorna kosilica 53 cm', '600 KM', '4 komada', true)}</div>
<div class="cr-ist__spoj">${strelica}<span>isti barkod, pa je to isti artikal</span></div>
<div class="cr-ist__k"><div><b>Motorna kosilica, 53 cm</b><span>Na stanju</span></div><strong>749 KM</strong></div>`,
      'Izmišljen primjer. Dobavljač A je jeftiniji, ali nema robu, pa pravilo uzima dobavljača B. Kupac ne vidi ni jednog ni drugog.')
  },

  // Uvoz: jedan red iz tabele, šta se mijenja samo, a šta ostaje vlasnikovo.
  uvoz: () => okvir('uvoz', 'Jedan red iz kataloga, dva pravila',
    `<div class="cr-uv__red" role="img" aria-label="Red iz tabele dobavljača: šifra K-5310, naziv KOSILICA BENZ. 53CM, cijena 600,00, zaliha 4"><span>K-5310</span><span>KOSILICA BENZ. 53CM</span><span>600,00</span><span>4</span></div>
<div class="cr-uv">
<div class="cr-uv__k"><p>Mijenja se pri svakom uvozu</p><ul><li><b>Cijena</b><span>po Vašem pravilu za maržu</span></li><li><b>Zaliha</b><span>da ne prodate ono čega nema</span></li></ul></div>
<div class="cr-uv__k je-vase"><p>Uvezeno jednom, dalje je Vaše</p><ul><li><b>Naziv i opis</b><span>da ne budu isti kao kod drugih</span></li><li><b>Slike</b><span>ista pozadina i isti kadar</span></li><li><b>Kategorija</b><span>nova čeka Vašu odluku</span></li></ul></div>
</div>`,
    'Red je izmišljen. Po dobavljačevoj šifri uvoz sljedeći put nađe isti artikal, pa ne napravi duplikat.'),

  // OLX: promjena u trgovini, provjera na serveru, dvije mogućnosti.
  olx: () => okvir('olx', 'Šta se desi kad promijenite cijenu',
    `<ol class="cr-olx">
<li><b>Promijenite je u trgovini</b><span>samo na jednom mjestu</span></li>
<li><b>Server provjeri artikal</b><span>kategorija, atributi i obavezni podaci za OLX</span>
<div class="cr-olx__dva"><p><b>Sve je tu</b><span>OLX oglas dobije novu cijenu</span></p><p class="je-ceka"><b>Nešto fali</b><span>artikal čeka, uz poruku šta mu nedostaje</span></p></div></li>
<li><b>Svakih 15 minuta još jedna provjera</b><span>uporedi trgovinu i OLX i pošalje ono što je promaklo</span></li>
</ol>`,
    'Tako radi veza na mrt.ba.'),

  // Održavanje: ko šta radi sa ugovorom i bez njega.
  odrzavanje: () => {
    const red = (sta, sa, bez) => `<tr><th scope="row">${sta}</th><td>${sa}</td><td>${bez}</td></tr>`
    return okvir('odrz', 'Ko šta radi',
      `<table><thead><tr><th scope="col"><span class="sr-only">Posao</span></th><th scope="col">Sa održavanjem</th><th scope="col">Bez njega</th></tr></thead><tbody>${
        red('Domena i hosting', 'u cijeni', 'plaćate sami')
        + red('Ažuriranja i kopije', 'mi', 'Vi')
        + red('Provjera da sve radi', 'mi', 'Vi')
        + red('Manje izmjene', 'mi, u cijeni', 'sami ili po dogovoru')
        + red('Mjesečno', `<b>${MJESECNO} KM</b>`, '<b>0 KM</b>')}</tbody></table>`,
      'U oba slučaja domena, sadržaj i stranica pripadaju Vama.')
  },

  // Put narudžbe: mjesto na kojem kvar niko ne primijeti.
  narudzba: () => okvir('narudzba', 'Gdje narudžba može stati, a da ne primijetite',
    `<ol class="cr-nar"><li><b>Kupac naruči</b><span>dobije poruku da je sve u redu</span></li><li><b>Shop upiše narudžbu</b><span>stoji u administraciji</span></li><li class="je-kvar"><b>Mail ne stigne</b><span>stranica i dalje radi, ništa ne izgleda pokvareno</span></li><li class="je-posljedica"><b>Vi ne znate, a kupac čeka</b><span>saznate tek kad se kupac javi</span></li></ol>`,
    'Zato se uz održavanje prate i mailovi i narudžbe, a ne samo da li se stranica otvara.'),

  // Folder koji je dovoljan za početak.
  folder: () => {
    const f = (ime, sta) => `<li><b>${ime}</b><span>${sta}</span></li>`
    return okvir('folder', 'Folder koji je dovoljan za početak',
      `<div class="cr-fol"><p class="cr-fol__ime"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.6l2 2.2h8.4A1.5 1.5 0 0 1 21 9.7V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>Vaša firma</p><ul>${
        f('o-firmi.docx', 'dvije, tri rečenice, kao kupcu na vratima')
        + f('usluge-i-cijene.xlsx', 'naziv, kratak opis, cijena ili početna cijena')
        + f('pitanja-kupaca.docx', 'ono što Vas stalno pitaju')
        + f('logo.svg', 'ili PDF, ili velika PNG slika')
        + f('slike', 'izlog, prostor, tim, gotovi radovi, prije i poslije')
        + f('primjeri.txt', 'dva, tri linka i šta Vam se tu sviđa')}</ul></div>`,
      'Pristupe i šifre ne stavljajte u folder. Za njih dogovorimo siguran način.')
  },

  // Domena i hosting: adresa i prostor.
  domena: () => okvir('domena', 'Adresa i prostor nisu isto',
    `<div class="cr-dom">
<div class="cr-dom__d"><p class="cr-dom__adresa"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>vasafirma.ba</p><p class="cr__g">Domena</p><p>Ime koje kupac ukuca. Obnavlja se svake godine i mora glasiti na Vas.</p></div>
<div class="cr-dom__h"><div class="cr-dom__ploce" aria-hidden="true"><i></i><i></i><i></i></div><p class="cr__g">Hosting</p><p>Računar na kojem stranica stoji. Možete ga promijeniti, a adresa ostane ista.</p></div>
</div>`,
    'Kad mijenjate studio ili hosting, domenu nosite sa sobom samo ako je upisana na Vas.'),

  // Google profil: šta kupac vidi i odakle to dolazi.
  profil: () => okvir('profil', 'Šta kupac vidi na mapi',
    `<div class="cr-pro">
<div class="cr-pro__k"><div class="cr-pro__slika">Slike izloga, prostora i radova</div>
<ul><li><b>Vaša firma</b><span>naziv, tačno kao na tabli</span></li><li><b>Recenzije</b><span>prvo što kupac poredi, i odgovori na njih</span></li><li><b>Glavna kategorija</b><span>odlučuje na koju pretragu izlazite</span></li><li><b>Radno vrijeme</b><span>i za praznike</span></li></ul>
<p class="cr-pro__dugmad"><span>Poziv</span><span>Put do radnje</span><span>Web stranica</span></p></div>
</div>`,
    'Dugme „Web stranica“ treba da vodi na Vašu stranicu, a ne na Facebook.'),

  // Rezultat pretrage: loš i dobar naslov i opis.
  rezultat: () => {
    const r = (ocjena, adresa, naslov, opis, dobar) => `<div class="cr-rez__r${dobar ? ' je-dobar' : ''}"><p class="cr-rez__o">${ocjena}</p><p class="cr-rez__a">${adresa}</p><p class="cr-rez__n">${naslov}</p><p class="cr-rez__t">${opis}</p></div>`
    return okvir('rezultat', 'Ista firma u rezultatima pretrage',
      `<div class="cr-rez">${r('Ne kaže ništa', 'salonaida.ba', 'Početna', 'Dobrodošli na našu stranicu. Početna, O nama, Galerija, Kontakt, Copyright')}${r('Kaže šta, gdje i kako', 'salonaida.ba', 'Frizerski salon Aida, Mostar', 'Šišanje, farbanje i feniranje u centru Mostara. Cijene na stranici, termin zakažete porukom ili telefonom.', true)}</div>`,
      'Izmišljen primjer. Naslov je do oko 60, a opis do oko 160 znakova.')
  },

  // PageSpeed: boje ocjene i tri mjere ispod nje.
  brzina: () => okvir('brzina', 'Kako čitati PageSpeed',
    `<div class="cr-brz" role="img" aria-label="Ocjena od 0 do 49 je crvena, od 50 do 89 narandžasta, a od 90 do 100 zelena"><span style="flex:50"><b>0 do 49</b>crveno</span><span style="flex:40"><b>50 do 89</b>narandžasto</span><span style="flex:14"><b>90+</b>zeleno</span></div>
<dl class="cr-brz__m"><div><dt>LCP</dt><dd><b>do 2,5 s</b>da se vidi najveći dio prvog ekrana</dd></div><div><dt>INP</dt><dd><b>do 200 ms</b>da stranica odgovori na dodir</dd></div><div><dt>CLS</dt><dd><b>do 0,1</b>koliko sadržaj smije poskočiti</dd></div></dl>`,
    'Granice koje Google smatra dobrim, za telefon i računar iste.'),
}

export function saCrtezima(html) {
  return html.replace(/<p>\[\[crtez:([a-z-]+)\]\]<\/p>/g, (m, ime) => {
    if (!crtezi[ime]) throw new Error(`Crtež "${ime}" ne postoji u crtezi.js`)
    return crtezi[ime]()
  })
}
