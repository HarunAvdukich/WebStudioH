// Račun za obrasce (Kontakt i skica), bez DOM-a, da ga provjeri test u Nodeu.

export const kodiraj = (podaci) =>
  Object.keys(podaci).map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(podaci[k])}`).join('&')

// Kontakt mora biti upotrebljiv: mail (ima @) ili broj sa bar šest cifara.
export const jeKontakt = (x) => /\S@\S/.test(x) || (x.match(/\d/g) || []).length >= 6

// Šta fali: { polje: poruka }. `poruke` su iz teksta stranice; polje bez poruke nije obavezno.
export function stoFali(uneseno, poruke) {
  const fali = {}
  for (const [polje, poruka] of Object.entries(poruke)) {
    if (polje === 'kontaktKriv') continue
    const x = (uneseno[polje] || '').trim()
    if (!x) fali[polje] = poruka
    else if (polje === 'kontakt' && !jeKontakt(x)) fali[polje] = poruke.kontaktKriv
  }
  return fali
}

// Kad slanje ne uspije: ono što je posjetilac već napisao ide u WhatsApp poruku.
export function stavi(whatsapp, podaci, natpisi) {
  const redovi = Object.entries(natpisi)
    .filter(([polje]) => (podaci[polje] || '').trim())
    .map(([polje, natpis]) => `${natpis.replace(/\s*\(.*\)$|\?$/, '')}: ${podaci[polje].trim()}`)
  return `${whatsapp}?text=${encodeURIComponent(redovi.join('\n'))}`
}
