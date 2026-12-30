import { useEffect, useRef, useState } from 'react'
import { contact } from '../../data.js'
import { useOkvir } from '../../lib/useOkvir.js'
import { otvaraIzbor, kanali, tekstPoruke, saOznakom } from '../../lib/kanali.js'
import { prati } from '../../lib/statistika.js'
import { izReklame } from '../../lib/metaPiksel.js'

// Izbor kanala: hvata klik na svako WhatsApp dugme (prije statistike i piksela) i nudi
// WhatsApp, Viber, Messenger i Instagram. Tek klik na kanal je kontakt (Umami, Meta piksel).
// Link sa data-direktno ide pravo na WhatsApp. Logika: src/lib/kanali.js.
// Mjerenje (6. 12. 2026): "Izbor kanala" kad se izbor otvori (koje dugme, sa reklame ili ne) i
// "Izbor zatvoren" kad se zatvori bez kanala. Posjetiocu sa reklame poruka dobije oznaku.

const IKONE = {
  whatsapp: <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />,
  viber: (
    <>
      <path d="M12 2.5c5.4 0 8.5 2.8 8.5 8s-3.1 8-8.5 8c-.8 0-1.5-.1-2.2-.2L6 20.8v-3.6C4.3 15.8 3.5 13.5 3.5 10.5c0-5.2 3.1-8 8.5-8z" />
      <path d="M9.3 7.8c.2 2.4 2 4.3 4.6 4.8" />
      <path d="M13 6.4a3.6 3.6 0 0 1 3.1 3.1" />
    </>
  ),
  messenger: (
    <>
      <path d="M12 2.5c-5.2 0-9 3.8-9 8.6 0 2.6 1.1 4.8 2.9 6.3V21l3.2-1.8c.9.3 1.9.4 2.9.4 5.2 0 9-3.8 9-8.5s-3.8-8.6-9-8.6z" />
      <path d="M7.5 13.6l3-3.2 2.3 2 3.7-3.8" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </>
  ),
}

// Kratko ime dugmeta za statistiku: traka na telefonu, zaglavlje, podnožje ili tekst dugmeta.
function imeDugmeta(a) {
  if (!a) return 'nepoznato'
  if (a.closest('.ok-traka')) return 'traka'
  if (a.closest('.ok-poruka')) return 'plutajuce'
  if (a.closest('.ok-zaglavlje, .ok-meni')) return 'zaglavlje'
  if (a.closest('.ok-podnozje')) return 'podnozje'
  return (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'link'
}

// Kopiranje i tamo gdje navigator.clipboard ne radi (preglednik unutar Facebooka i Instagrama).
function kopiraj(tekst) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(tekst).catch(() => stariNacin(tekst))
  } else {
    stariNacin(tekst)
  }
}

function stariNacin(tekst) {
  const polje = document.createElement('textarea')
  polje.value = tekst
  polje.setAttribute('readonly', '')
  polje.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.appendChild(polje)
  polje.select()
  try {
    document.execCommand('copy')
  } catch {
    /* ništa: posjetilac može sam napisati poruku */
  }
  polje.remove()
}

export default function IzborKanala() {
  const { okvir } = useOkvir()
  const t = okvir.kanali
  const tekstovi = useRef(t)
  tekstovi.current = t
  const [waHref, setWaHref] = useState(null)
  const [kopirano, setKopirano] = useState(false)
  const prvi = useRef(null)
  const odakle = useRef(null)
  const izabran = useRef(false)

  useEffect(() => {
    const klik = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null
      if (!a || a.closest('.ok-kanali') || a.hasAttribute('data-direktno')) return
      const href = a.getAttribute('href')
      if (!otvaraIzbor(href)) return
      e.preventDefault()
      e.stopPropagation()
      odakle.current = a
      izabran.current = false
      const reklama = izReklame()
      prati('Izbor kanala', { dugme: imeDugmeta(a), reklama: reklama ? 'da' : 'ne' })
      const { oznakaReklame, zadano } = tekstovi.current
      setKopirano(false)
      setWaHref(saOznakom(href, reklama ? oznakaReklame : '', zadano))
    }
    window.addEventListener('click', klik, true)
    return () => window.removeEventListener('click', klik, true)
  }, [])

  useEffect(() => {
    if (!waHref) return
    prvi.current?.focus()
    const esc = (e) => e.key === 'Escape' && zatvori()
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [waHref])

  function zatvori() {
    if (!izabran.current) prati('Izbor zatvoren', { dugme: imeDugmeta(odakle.current) })
    setWaHref(null)
    setKopirano(false)
    odakle.current?.focus?.()
  }

  if (!waHref) return null
  const tekst = tekstPoruke(waHref) || t.zadano
  // Messenger i Instagram ne primaju tekst: kopiramo ga i ostavljamo izbor otvoren sa uputom,
  // da posjetilac po povratku iz aplikacije vidi šta da uradi. Ostali kanali zatvaraju izbor.
  const izaberi = (k) => {
    izabran.current = true
    if (k.kopiraj) {
      kopiraj(tekst)
      setKopirano(true)
    } else {
      setTimeout(() => setWaHref(null), 0)
    }
  }

  return (
    <div className="ok-kanali" onClick={(e) => e.target === e.currentTarget && zatvori()}>
      <div className="ok-kanali__ploca" role="dialog" aria-modal="true" aria-labelledby="ok-kanali-naslov">
        <button type="button" className="ok-kanali__x" onClick={zatvori} aria-label={t.zatvori}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <p id="ok-kanali-naslov" className="ok-kanali__naslov">{t.naslov}</p>
        <p className="ok-kanali__pod">{t.podnaslov}</p>
        <ul className="ok-kanali__lista">
          {kanali(waHref, t.zadano).map((k, i) => (
            <li key={k.id}>
              <a
                ref={i === 0 ? prvi : undefined}
                className={`ok-kanali__k ok-kanali__k--${k.id}`}
                href={k.href}
                {...(k.href.startsWith('https:') ? { target: '_blank', rel: 'noopener' } : {})}
                onClick={() => izaberi(k)}
              >
                <span className="ok-kanali__ik" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {IKONE[k.id]}
                  </svg>
                </span>
                {k.ime}
              </a>
            </li>
          ))}
        </ul>
        {kopirano ? (
          <p className="ok-kanali__gotovo" role="status">
            <b>{t.gotovo}</b> {t.gotovoUput}
          </p>
        ) : (
          <p className="ok-kanali__nap">{t.kopirano}</p>
        )}
        <p className="ok-kanali__tel">
          {t.pozovite} <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        </p>
      </div>
    </div>
  )
}
