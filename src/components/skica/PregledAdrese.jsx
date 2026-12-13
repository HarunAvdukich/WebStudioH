import { useState } from 'react'
import { waLink } from '../../lib/whatsapp.js'

// Brzina stranice po adresi. Googleov PageSpeed bez ključa ima zajedničko dnevno ograničenje
// koje se redovno potroši, pa se ne poziva iz preglednika: dugme otvara mjerenje na Googleu
// sa upisanom adresom, a drugo dugme šalje adresu nama na WhatsApp, da pregledamo stranicu.
function normaliziraj(v) {
  const t = v.trim()
  if (!t) return ''
  try {
    const u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`)
    return u.hostname.includes('.') ? u.toString() : ''
  } catch {
    return ''
  }
}

export default function PregledAdrese() {
  const [unos, setUnos] = useState('')
  const [greska, setGreska] = useState(false)
  const url = normaliziraj(unos)

  function otvori(e) {
    if (!url && e.currentTarget.dataset.treba) { e.preventDefault(); setGreska(true) }
  }
  return (
    <div className="pa">
      <label htmlFor="pa-adresa">Adresa Vaše stranice</label>
      <input id="pa-adresa" value={unos} onChange={(e) => { setUnos(e.target.value); setGreska(false) }} inputMode="url" autoComplete="off" placeholder="vasafirma.ba" />
      {greska && <p className="pa-nap" role="alert">Upišite adresu stranice, na primjer vasafirma.ba.</p>}
      <div className="pa-akcije">
        <a className="ok-dugme" href={url ? `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}&form_factor=mobile` : 'https://pagespeed.web.dev/'} target="_blank" rel="noopener" data-treba="1" onClick={otvori}>Izmjerite na Googleu</a>
        <a className="ox-link" href={waLink(url ? `Zdravo, imam stranicu ${url}. Možete li je pregledati i reći šta je usporava i šta Vam odnosi upite?` : 'Zdravo, imam stranicu i želim besplatan pregled. Možete li je pregledati?')} target="_blank" rel="noopener" onClick={otvori}>Pošaljite nam adresu, mi pregledamo</a>
      </div>
      <p className="pa-nap"><a href="/provjera">Besplatna provjera sajta</a> pokaže za nekoliko sekundi i šta Vam odnosi upite: naslov, opis, telefon i kontakt.</p>
      <p className="pa-nap">Mjerenje na Googleu traje pola minute i pokazuje ocjenu za telefon. Ako rezultat nije dobar, pošaljite nam ga.</p>
    </div>
  )
}
