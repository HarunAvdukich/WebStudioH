import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStanje } from '../stanje.jsx'
import { useKatalog, trazi, km, slika, normal, artikala } from '../podaci.js'
import { prijelaz } from '../pokreti.js'
import { Trazi, Strelica, IKONE_ODJELA } from '../ikone.jsx'

const PRIJEDLOZI = ['RTX 5080', 'Ryzen 7', 'SSD 1TB', 'Router', 'Monitor 27', 'Kamera', 'Logitech', 'Slušalice']

// Pretraga preko cijelog ekrana (Ctrl K ili "/"): odjeli i artikli odmah, strelice i Enter.
export default function Trazilica() {
  const { trazilica, setTrazilica } = useStanje()
  const k = useKatalog()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const ulaz = useRef(null)

  useEffect(() => {
    const tipka = (e) => {
      const unos = /input|textarea|select/i.test(document.activeElement?.tagName || '')
      if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !unos)) { e.preventDefault(); setTrazilica(true) }
      if (e.key === 'Escape') setTrazilica(false)
    }
    document.addEventListener('keydown', tipka)
    return () => document.removeEventListener('keydown', tipka)
  }, [setTrazilica])

  useEffect(() => {
    if (trazilica) { setQ(''); setI(0); setTimeout(() => ulaz.current?.focus(), 30); document.documentElement.classList.add('bez-skrola') }
    else document.documentElement.classList.remove('bez-skrola')
    return () => document.documentElement.classList.remove('bez-skrola')
  }, [trazilica])

  const rez = useMemo(() => {
    if (!k || !q.trim()) return { odjeli: [], artikli: [], ukupno: 0 }
    const sviA = trazi(k.artikli, q)
    const n = normal(q)
    return { odjeli: k.odjeli.filter((o) => normal(o.n).includes(n)).slice(0, 3), artikli: sviA.slice(0, 7), ukupno: sviA.length }
  }, [k, q])

  const stavke = [...rez.odjeli.map((o) => ({ t: 'o', o, put: `/prodavnica?odjel=${o.s}` })), ...rez.artikli.map((a) => ({ t: 'a', a, put: `/artikal/${a.s}` }))]
  if (q.trim()) stavke.push({ t: 'sve', put: `/prodavnica?q=${encodeURIComponent(q.trim())}` })
  const idi = (st) => { if (!st) return; setTrazilica(false); prijelaz(navigate, st.put) }

  const tipka = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(x + 1, stavke.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(x - 1, 0)) }
    if (e.key === 'Enter') { e.preventDefault(); stavke.length ? idi(stavke[i]) : q.trim() && idi({ put: `/prodavnica?q=${encodeURIComponent(q.trim())}` }) }
  }
  useEffect(() => { document.getElementById(`tr-${i}`)?.scrollIntoView({ block: 'nearest' }) }, [i])

  return (
    <div className={`trazilica${trazilica ? ' trazilica--otvorena' : ''}`} aria-hidden={!trazilica} inert={!trazilica ? '' : undefined}>
      <div className="trazilica__zavjesa" onClick={() => setTrazilica(false)} />
      <div className="trazilica__ploca" role="dialog" aria-modal="true" aria-label="Pretraga">
        <label className="trazilica__ulaz">
          <Trazi />
          <input ref={ulaz} value={q} onChange={(e) => { setQ(e.target.value); setI(0) }} onKeyDown={tipka} placeholder="Procesor, monitor, router, kamera…" autoComplete="off" spellCheck="false" role="combobox" aria-expanded="true" aria-controls="tr-lista" />
          <kbd>Esc</kbd>
        </label>
        <div className="trazilica__lista" id="tr-lista" role="listbox">
          {!q.trim() && (
            <div className="trazilica__prazno">
              <p className="oznaka">Pokušajte</p>
              <div className="cipovi">{PRIJEDLOZI.map((p) => <button key={p} type="button" className="cip" onClick={() => { setQ(p); ulaz.current?.focus() }}>{p}</button>)}</div>
              {k && <p className="trazilica__napomena">U skici se pretražuje {artikala(k.meta.uzorak)}; u pravom shopu cijeli katalog.</p>}
            </div>
          )}
          {q.trim() && stavke.length === 1 && <p className="trazilica__nista">Nema rezultata za „{q}“.</p>}
          {rez.odjeli.length > 0 && <p className="oznaka trazilica__grupa">Odjeli</p>}
          {stavke.map((st, n) => {
            const aktivno = n === i
            const zajednicko = { id: `tr-${n}`, role: 'option', 'aria-selected': aktivno, className: `rez${aktivno ? ' rez--aktivno' : ''}`, onMouseMove: () => setI(n), onClick: () => idi(st) }
            if (st.t === 'o') { const Ik = IKONE_ODJELA[st.o.s]; return <button type="button" key={'o' + st.o.s} {...zajednicko}><span className="rez__ikona">{Ik && <Ik />}</span><span className="rez__tekst"><b>{st.o.n}</b><small>{artikala(st.o.br)}</small></span><Strelica /></button> }
            if (st.t === 'a') return (
              <button type="button" key={st.a.id} {...zajednicko}>
                <img src={slika(st.a.sl[0])} alt="" loading="lazy" />
                <span className="rez__tekst"><small>{st.a.b}</small><b>{st.a.n}</b></span>
                <span className="rez__cijena">{km(st.a.c)}</span>
              </button>
            )
            return <button type="button" key="sve" {...zajednicko}><span className="rez__ikona"><Trazi /></span><span className="rez__tekst"><b>Svi rezultati za „{q.trim()}“</b><small>{artikala(rez.ukupno)}</small></span><Strelica /></button>
          })}
        </div>
        <footer className="trazilica__podnozje"><span><kbd>↑</kbd><kbd>↓</kbd> kretanje</span><span><kbd>Enter</kbd> otvori</span><span><kbd>Esc</kbd> zatvori</span></footer>
      </div>
    </div>
  )
}
