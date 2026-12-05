import { useEffect, useRef, useState } from 'react'
import Ikona from '../ikone.jsx'
import { useKatalog, imeVozila } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'

// Upit za dio po broju šasije. Polja su ista kao u njihovim OLX oglasima:
// marka i model, godište, motor (zapremina i kW) i broj šasije.
export function UpitForma({ dio = '', onGotovo, id = 'u' }) {
  const k = useKatalog()
  const { voz } = useVozilo()
  const [p, setP] = useState({ dio, vozilo: imeVozila(k, voz), godiste: '', motor: '', vin: '', ime: '', telefon: '' })
  const [greske, setGreske] = useState({})
  const [poslano, setPoslano] = useState(false)
  useEffect(() => { setP((x) => ({ ...x, dio, vozilo: x.vozilo || imeVozila(k, voz) })) }, [dio, k])

  function posalji(e) {
    e.preventDefault()
    const g = {}
    if (p.dio.trim().length < 3) g.dio = 'Napišite koji dio tražite.'
    if (p.vozilo.trim().length < 2) g.vozilo = 'Upišite marku i model.'
    if (p.vin && p.vin.replace(/\s/g, '').length !== 17) g.vin = 'Broj šasije ima 17 znakova. Ostavite prazno ako ga nemate pri ruci.'
    if (p.telefon.replace(/\D/g, '').length < 8) g.telefon = 'Upišite broj na koji Vam javljamo cijenu.'
    setGreske(g)
    if (Object.keys(g).length) { document.getElementById(`${id}-${Object.keys(g)[0]}`)?.focus(); return }
    setPoslano(true)
    onGotovo?.()
  }
  const polje = (ime) => ({
    id: `${id}-${ime}`, value: p[ime], 'aria-invalid': !!greske[ime], 'aria-describedby': greske[ime] ? `${id}-g-${ime}` : undefined,
    onChange: (e) => setP({ ...p, [ime]: ime === 'vin' ? e.target.value.toUpperCase() : e.target.value }),
  })
  const Greska = ({ ime }) => (greske[ime] ? <p className="greska" id={`${id}-g-${ime}`}>{greske[ime]}</p> : null)

  if (poslano) {
    return (
      <div className="upit-hvala" role="status">
        <span className="hvala-krug"><Ikona ime="kvacica" vel={30} /></span>
        <h3>Upit je zabilježen</h3>
        <p>Provjerimo dio za {p.vozilo} i javimo cijenu i rok na {p.telefon}. Obično odgovaramo za sat do dva.</p>
        <p className="sitno">Skica: upit se ne šalje nikome.</p>
      </div>
    )
  }
  return (
    <form className="upit-forma" onSubmit={posalji} noValidate>
      <div className="polja">
        <div className="polje sire"><label htmlFor={`${id}-dio`}>Koji dio tražite</label><input {...polje('dio')} placeholder="npr. set zupčastog remena sa vodenom pumpom" /><Greska ime="dio" /></div>
        <div className="polje"><label htmlFor={`${id}-vozilo`}>Marka i model</label><input {...polje('vozilo')} placeholder="npr. VW Golf 5" autoComplete="off" /><Greska ime="vozilo" /></div>
        <div className="polje"><label htmlFor={`${id}-godiste`}>Godište</label><input {...polje('godiste')} inputMode="numeric" placeholder="npr. 2007" /></div>
        <div className="polje"><label htmlFor={`${id}-motor`}>Motor <small>(zapremina i kW)</small></label><input {...polje('motor')} placeholder="npr. 1.9 TDI, 77 kW" /></div>
        <div className="polje"><label htmlFor={`${id}-vin`}>Broj šasije (VIN) <small>nije obavezno</small></label><input {...polje('vin')} className="mono" maxLength={20} placeholder="17 znakova" autoComplete="off" /><Greska ime="vin" /></div>
        <div className="polje"><label htmlFor={`${id}-ime`}>Ime</label><input {...polje('ime')} autoComplete="given-name" /></div>
        <div className="polje"><label htmlFor={`${id}-telefon`}>Telefon ili Viber</label><input {...polje('telefon')} type="tel" autoComplete="tel" /><Greska ime="telefon" /></div>
      </div>
      <button className="dugme dugme-crveno puno" type="submit">Pošalji upit <Ikona ime="strelica" vel={18} /></button>
      <p className="sitno centar">S brojem šasije provjera je tačna, bez pogađanja.</p>
    </form>
  )
}

export default function Upit() {
  const { upit, zatvoriUpit } = useVozilo()
  const d = useRef(null)
  useEffect(() => {
    const el = d.current
    if (upit && !el.open) el.showModal()
    if (!upit && el.open) el.close()
  }, [upit])
  return (
    <dialog ref={d} className="prozor prozor-sirok" onClose={zatvoriUpit} onClick={(e) => e.target === d.current && zatvoriUpit()} aria-labelledby="upit-n">
      <div className="prozor-glava">
        <h2 id="upit-n">Upit za dio</h2>
        <button className="ikona-dugme" onClick={zatvoriUpit} aria-label="Zatvori"><Ikona ime="x" /></button>
      </div>
      <p className="prozor-uvod">Pošaljite podatke o vozilu, a mi provjerimo koji dio tačno odgovara i javimo cijenu.</p>
      {upit && <UpitForma key={upit.dio + (upit.a?.id || '')} dio={upit.dio || ''} id="ud" />}
    </dialog>
  )
}
