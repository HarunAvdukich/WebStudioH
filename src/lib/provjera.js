// Besplatna provjera sajta (/provjera): račun bez mreže i bez DOM-a, da ga provjeri test.
// Netlify funkcija (netlify/functions/provjera.mjs) dohvati stranicu i pozove `analiziraj`.
// Provjerava se ono što se vidi iz samog HTML-a i odgovora servera; stvarna ocjena brzine
// na telefonu ostaje na Googleovom PageSpeedu (link na stranici), jer njegov besplatni
// zajednički kvota ne podnosi pozive sa našeg servera.

const SLOBODNI_PORTOVI = ['', '80', '443']
const ZABRANJENI_KRAJ = ['.local', '.internal', '.lan', '.localhost', '.home', '.corp', '.intranet']

// Unos posjetioca u adresu koju smijemo dohvatiti, ili '' ako ne smijemo. Brojčane adrese,
// lokalna imena i neobični portovi se odbijaju, da funkcija ne bi služila za zaviranje u mrežu.
export function normalizirajAdresu(unos) {
  const t = String(unos || '').trim()
  if (!t || t.length > 300) return ''
  let u
  try {
    u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`)
  } catch {
    return ''
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return ''
  if (u.username || u.password || !SLOBODNI_PORTOVI.includes(u.port)) return ''
  const h = u.hostname.toLowerCase()
  if (!h.includes('.') || h.startsWith('[') || /^[\d.]+$/.test(h)) return ''
  if (h === 'localhost' || ZABRANJENI_KRAJ.some((k) => h.endsWith(k))) return ''
  u.hash = ''
  return u.toString()
}

// Da li je IP adresa javna (smijemo se spojiti), a ne kućna, privatna ili rezervisana.
export function jeJavnaIp(ip) {
  const s = String(ip || '').toLowerCase()
  const v4 = s.match(/^(?:::ffff:)?(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])]
    if (a === 0 || a === 10 || a === 127 || a >= 224) return false
    if (a === 100 && b >= 64 && b <= 127) return false
    if (a === 169 && b === 254) return false
    if (a === 172 && b >= 16 && b <= 31) return false
    if (a === 192 && (b === 168 || (b === 0 && Number(v4[3]) === 0))) return false
    if (a === 198 && (b === 18 || b === 19)) return false
    return true
  }
  if (s.includes(':')) {
    if (s === '::' || s === '::1') return false
    if (/^f[cd]/.test(s) || /^fe[89ab]/.test(s) || s.startsWith('ff')) return false
    return true
  }
  return false
}

const uTekst = (html) =>
  html
    .replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const meta = (html, ime) => {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0]
    const naziv = (tag.match(/\b(?:name|property)\s*=\s*["']([^"']+)["']/i) || [])[1]
    if (naziv && naziv.toLowerCase() === ime) return (tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i) || [])[1] ?? ''
  }
  return null
}

const kb = (b) => `${Math.round(b / 1024)} KB`

// Težina: koliko je nalaz važan za upite (3 najvažnije, 1 sitnica). Služi za redoslijed popravki.
// `nalazi` imaju stanje 'ok' ili 'popravi'; 'info' se ne računa u ocjenu.
export function analiziraj(html, ctx = {}) {
  const { url = '', ms = null, bajtova = null, kompresija = null, sitemap = null } = ctx
  const nalazi = []
  const dodaj = (id, tezina, ok, naslov, nalaz, savjet) =>
    nalazi.push({ id, tezina, stanje: ok ? 'ok' : 'popravi', naslov, nalaz: ok ? nalaz : savjet })

  // 1. Sigurna veza
  dodaj('https', 3, url.startsWith('https://'), 'Sigurna veza (https)',
    'Stranica se otvara preko sigurne veze.',
    'Stranica se otvara bez sigurne veze. Preglednici pokazuju upozorenje, a Google je slabije rangira.')

  // 2. Indeksiranje
  const roboti = (meta(html, 'robots') || '').toLowerCase()
  dodaj('indeksiranje', 3, !/noindex/.test(roboti), 'Google smije pokazati stranicu',
    'Stranica nije zabranjena za pretragu.',
    'Stranica ima oznaku noindex, pa je Google ne prikazuje u rezultatima. Ako to nije namjerno, odmah je uklonite.')

  // 3. Telefon
  const viewport = meta(html, 'viewport')
  dodaj('telefon', 3, !!viewport && /width\s*=\s*device-width/i.test(viewport), 'Prilagođena telefonu',
    'Stranica je podešena za ekran telefona.',
    'Nedostaje oznaka za ekran telefona (viewport), pa se na telefonu vjerovatno otvara kao smanjena verzija računara.')

  // 4. Kontakt jednim dodirom
  const kontakt = /href\s*=\s*["'](?:tel:|mailto:|https?:\/\/(?:wa\.me|api\.whatsapp\.com|wa\.link|m\.me|ig\.me|[a-z.]*viber\.com)|viber:|whatsapp:)/i.test(html)
  dodaj('kontakt', 3, kontakt, 'Poziv ili poruka jednim dodirom',
    'Na stranici ima veza za poziv, mail ili poruku.',
    'Nisam našao vezu za poziv, mail, WhatsApp ili Viber. Kupac na telefonu mora moći nazvati jednim dodirom.')

  // 5. Naslov stranice
  const naslov = ((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim()
  dodaj('naslov', 3, naslov.length >= 15 && naslov.length <= 65, 'Naslov stranice',
    `Naslov ima ${naslov.length} znakova i staje u rezultat pretrage.`,
    !naslov ? 'Stranica nema naslov (title). To je prvo što Google pokazuje.'
      : naslov.length < 15 ? `Naslov je prekratak (${naslov.length} znakova). Upišite djelatnost i grad, na primjer „Frizer Mostar, Salon Aida“.`
        : `Naslov je predug (${naslov.length} znakova), pa ga Google skrati. Neka stane u oko 60 znakova.`)

  // 6. Opis
  const opis = (meta(html, 'description') || '').trim()
  dodaj('opis', 2, opis.length >= 70 && opis.length <= 170, 'Opis u pretrazi',
    `Opis ima ${opis.length} znakova i dobro staje u rezultat.`,
    !opis ? 'Nema opisa (meta description). Google tada sam bira tekst koji će pokazati, često loše.'
      : opis.length < 70 ? `Opis je prekratak (${opis.length} znakova). Napišite jednu do dvije rečenice o tome šta nudite i gdje.`
        : `Opis je predug (${opis.length} znakova) i bit će skraćen. Neka ima do oko 160 znakova.`)

  // 7. Glavni naslov
  const h1 = (html.match(/<h1[\s>]/gi) || []).length
  dodaj('h1', 2, h1 === 1, 'Jedan glavni naslov',
    'Stranica ima jedan glavni naslov (H1).',
    h1 === 0 ? 'Nema glavnog naslova (H1). Posjetilac i Google tada teže vide o čemu je stranica.' : `Ima ${h1} glavna naslova (H1). Treba biti jedan, koji kaže čime se bavite.`)

  // 8. Dovoljno teksta
  const tekst = uTekst(html)
  const rijeci = tekst ? tekst.split(' ').length : 0
  dodaj('tekst', 2, rijeci >= 150, 'Dovoljno teksta',
    `Na stranici ima oko ${rijeci} riječi teksta.`,
    rijeci < 20
      ? 'Skoro da nema teksta u HTML-u. Ako se sadržaj učitava tek skriptom, Google ga može propustiti.'
      : `Ima oko ${rijeci} riječi. Za pretragu je bolje 300 i više, sa uslugama, gradom i cijenom.`)

  // 9. Slike sa opisom
  const slike = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
  const bezAlt = slike.filter((s) => !/\balt\s*=\s*["'][^"']+["']/i.test(s) && !/role\s*=\s*["']presentation["']/i.test(s))
  if (slike.length) dodaj('alt', 1, bezAlt.length === 0, 'Slike imaju opis',
    `Svih ${slike.length} slika ima opis (alt).`,
    `${bezAlt.length} od ${slike.length} slika nema opis (alt). Opis pomaže pretrazi slika i slijepim posjetiocima.`)

  // 10. Forma ili zakazivanje
  const forma = /<form\b/i.test(html)
  dodaj('forma', 1, forma, 'Upit ili zakazivanje na stranici',
    'Na stranici ima forma za upit ili zakazivanje.',
    'Nema forme za upit. Dio kupaca neće zvati, ali će ostaviti poruku ako to može u pola minute.')

  // 11. Kartica pri dijeljenju
  const og = meta(html, 'og:title') !== null && meta(html, 'og:image') !== null
  dodaj('kartica', 1, og, 'Izgled kad se stranica podijeli',
    'Kad se link pošalje na Viber ili Facebook, prikazuje se naslov i slika.',
    'Nema oznaka og:title i og:image, pa se link na Viberu i Facebooku pokaže bez slike.')

  // 12. Podaci o firmi za Google
  const ld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join(' ')
  dodaj('podaci', 1, /LocalBusiness|Organization|Store|Restaurant|Dentist|ProfessionalService|"@type"/i.test(ld) && ld.length > 40, 'Podaci o firmi za Google',
    'Stranica ima strukturirane podatke o firmi.',
    'Nema strukturiranih podataka (schema.org). Oni pomažu Googleu da prikaže adresu, radno vrijeme i ocjenu.')

  // 13. Mapa sajta
  if (sitemap !== null) dodaj('sitemap', 1, sitemap, 'Mapa sajta',
    'Postoji sitemap.xml.',
    'Nisam našao sitemap.xml. Mapa sajta Googleu kaže koje stranice da pročita.')

  // 14. Brzina odgovora, kompresija i veličina
  if (ms !== null) dodaj('odgovor', 2, ms <= 1500, 'Brzina odgovora servera',
    `Server je stranicu poslao za ${(ms / 1000).toFixed(1)} s.`,
    `Server je stranicu poslao za ${(ms / 1000).toFixed(1)} s, a poželjno je ispod 1,5 s. Spor hosting usporava sve ostalo.`)
  if (kompresija !== null) dodaj('kompresija', 1, kompresija, 'Stisnut prenos (gzip ili br)',
    'Stranica se šalje stisnuta.',
    'Stranica se šalje nestisnuta, pa se sporije učitava na mobilnom internetu.')
  if (bajtova !== null) dodaj('velicina', 1, bajtova <= 400 * 1024, 'Veličina HTML-a',
    `HTML stranice je ${kb(bajtova)}.`,
    `HTML stranice je ${kb(bajtova)}, što je mnogo. Obično je kriv ugrađen kod ili previše dodataka.`)

  // 15. Broj skripti
  const skripte = (html.match(/<script\b[^>]*\bsrc\s*=/gi) || []).length
  dodaj('skripte', 1, skripte <= 15, 'Broj skripti',
    `Stranica učitava ${skripte} vanjskih skripti.`,
    `Stranica učitava ${skripte} vanjskih skripti. Svaka usporava telefon, pa pregledajte koje su stvarno potrebne.`)

  const bodovi = nalazi.reduce((z, n) => z + n.tezina, 0)
  const dobro = nalazi.filter((n) => n.stanje === 'ok').reduce((z, n) => z + n.tezina, 0)
  const popraviti = nalazi.filter((n) => n.stanje === 'popravi').sort((a, b) => b.tezina - a.tezina)
  return {
    ocjena: bodovi ? Math.round((dobro / bodovi) * 100) : 0,
    ukupno: nalazi.length,
    uredu: nalazi.length - popraviti.length,
    popraviti: popraviti.length,
    nalazi,
    naslov,
    rijeci,
  }
}

// Kratka riječ o ocjeni, za naslov izvještaja.
export const rijecOcjene = (o) => (o >= 85 ? 'Dobra osnova' : o >= 60 ? 'Ima šta popraviti' : 'Treba ozbiljan rad')
