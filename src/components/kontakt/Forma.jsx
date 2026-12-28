import { useEffect, useId, useRef, useState } from 'react'
import { contact } from '../../data.js'
import { prati } from '../../lib/statistika.js'
import { naSredinu } from '../../lib/glatkiSkrol.js'
import { kodiraj, stavi, stoFali } from '../../lib/obrazac.js'

// Zajednički obrazac (Netlify Forms) za Kontakt i za skicu po mjeri. Natpisi polja odlete gore
// dok pišete. Šta fali kažemo mi, na jeziku stranice, a ne preglednik; bez JavaScripta provjerava
// preglednik i obrazac se šalje običnim POST-om. Poslije slanja obrazac ustupi mjesto poruci
// "Hvala" na sredini ekrana, a ako slanje ne uspije, tekst se može poslati preko WhatsAppa.
export default function Forma({ ime, dogadjaj, t, polja, children }) {
  const [stanje, setStanje] = useState('unos') // unos | saljem | poslano | greska
  const [fali, setFali] = useState({})
  const [podaci, setPodaci] = useState({})
  const forma = useRef(null)
  const greska = useRef(null)

  useEffect(() => { if (forma.current) forma.current.noValidate = true }, [])
  useEffect(() => { if (stanje === 'greska') naSredinu(greska.current) }, [stanje])

  const posalji = async (e) => {
    e.preventDefault()
    if (stanje === 'saljem') return
    const uneseno = Object.fromEntries(new FormData(forma.current).entries())
    const nedostaje = stoFali(uneseno, t.fali)
    setFali(nedostaje)
    const prvo = Object.keys(nedostaje)[0]
    if (prvo) {
      setStanje('unos')
      const polje = forma.current.elements[prvo]
      polje.focus({ preventScroll: true })
      naSredinu(polje)
      return
    }
    setPodaci(uneseno)
    setStanje('saljem')
    try {
      const [odgovor] = await Promise.all([
        fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: kodiraj(uneseno) }),
        new Promise((r) => setTimeout(r, 900)),
      ])
      if (!odgovor.ok) throw new Error(String(odgovor.status))
      setStanje('poslano')
      prati(dogadjaj)
    } catch {
      setStanje('greska')
    }
  }

  if (stanje === 'poslano') return <Hvala t={t.hvala} />

  // Poruka o polju nestane čim posjetilac počne pisati u njega.
  const naUnos = (e) => setFali((f) => (f[e.target.name] ? { ...f, [e.target.name]: undefined } : f))
  const salje = stanje === 'saljem'
  return (
    <form ref={forma} className="ob" name={ime} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={posalji} onInput={naUnos}>
      <input type="hidden" name="form-name" value={ime} />
      <p className="ob__zamka">
        <label>{t.zamka} <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      {polja.map(({ name, dodatak, ...p }) => (
        dodatak ? <Dodatak key={name}>{children}</Dodatak> : <Polje key={name} name={name} natpis={t.polja[name]} fali={fali[name]} {...p} />
      ))}
      <div className="ob__dno">
        <button className={`ok-dugme ob__salji${salje ? ' je-salje' : ''}`} type="submit" aria-disabled={salje || undefined}>
          <span className="ob__salji-tx">{salje ? t.saljem : t.dugme}</span>
          <svg className="ob__krug" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="20" pathLength="1" /></svg>
        </button>
        <small>{t.ispod}</small>
      </div>
      {stanje === 'greska' && (
        <p ref={greska} className="ob__greska" role="alert">
          {t.greska.tekst}{' '}
          <a href={stavi(contact.whatsapp, podaci, t.polja)} target="_blank" rel="noopener" data-direktno="">{t.greska.whatsapp}</a>
        </p>
      )}
    </form>
  )
}

const Dodatak = ({ children }) => children

function Polje({ name, natpis, fali, cijelo, redova, primjer, ...ostalo }) {
  const id = useId()
  const Tag = redova ? 'textarea' : 'input'
  const opis = [fali && `${id}f`, primjer && `${id}p`].filter(Boolean).join(' ')
  return (
    <div className={`ob__p${cijelo ? ' ob__p--cijelo' : ''}${fali ? ' je-prazno' : ''}`}>
      <label>
        <Tag name={name} placeholder=" " rows={redova} aria-invalid={fali ? true : undefined} aria-describedby={opis || undefined} {...ostalo} />
        <span>{natpis}</span>
      </label>
      {fali && <p className="ob__fali" id={`${id}f`}>{fali}</p>}
      {primjer && <small className="ob__primjer" id={`${id}p`}>{primjer}</small>}
    </div>
  )
}

// Potvrda dođe na sredinu ekrana (na telefonu je ostajala ispod zaglavlja), a fokus na nju, pa je
// čitač ekrana pročita.
function Hvala({ t }) {
  const id = useId()
  const ref = useRef(null)
  useEffect(() => {
    ref.current.focus({ preventScroll: true })
    naSredinu(ref.current)
  }, [])
  return (
    <div ref={ref} className="ob-hvala" role="group" tabIndex={-1} aria-labelledby={`${id}n`} aria-describedby={`${id}o`}>
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r="46" />
        <path d="M30 50l12 12 24-26" pathLength="1" />
      </svg>
      <h3 id={`${id}n`}>{t.naslov}</h3>
      <p id={`${id}o`}>{t.opis}</p>
    </div>
  )
}
