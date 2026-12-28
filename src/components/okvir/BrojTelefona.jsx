import { useRef, useState } from 'react'
import { contact } from '../../data.js'
import { useOkvir } from '../../lib/useOkvir.js'
import { pokaziTost } from '../../lib/tost.js'

// Broj telefona: na računaru klik kopira broj i pokaže potvrdu, na telefonu zove.
// U zaglavlju i u meniju je dugme sa slušalicom (`ikona`), u podnožju običan link.
export default function BrojTelefona({ className = 'ok-broj', ikona = false }) {
  const { okvir } = useOkvir()
  const [kopirano, setKopirano] = useState(false)
  const tajmer = useRef(0)
  const klik = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !navigator.clipboard) return
    e.preventDefault()
    navigator.clipboard
      .writeText(okvir.telefon)
      .then(() => {
        setKopirano(true)
        pokaziTost(okvir.kopiranoDugo)
        clearTimeout(tajmer.current)
        tajmer.current = setTimeout(() => setKopirano(false), 2200)
      })
      .catch(() => {
        window.location.href = contact.phoneHref
      })
  }
  return (
    <a className={`${className}${kopirano ? ' je-kopirano' : ''}`} href={contact.phoneHref} onClick={klik} data-kursor={okvir.kopiraj}>
      {ikona && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </svg>
      )}
      <span>{kopirano ? okvir.kopirano : okvir.telefon}</span>
    </a>
  )
}
