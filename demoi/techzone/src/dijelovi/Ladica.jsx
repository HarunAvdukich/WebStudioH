import { useEffect, useRef } from 'react'
import Veza from './Veza.jsx'
import { useStanje } from '../stanje.jsx'
import { km, slika } from '../podaci.js'
import { useTween } from '../pokreti.js'
import { FIRMA } from '../firma.js'
import { Zatvori, Plus, Minus, Strelica, Korpa, Kamion } from '../ikone.jsx'

// Ladica korpe sa desne strane. Fokus ostaje unutar nje dok je otvorena.
export default function Ladica() {
  const { ladica, setLadica, stavke, postavi, broj, ukupno } = useStanje()
  const ref = useRef(null)
  const iznos = useTween(ukupno)

  useEffect(() => {
    if (!ladica) return
    const stari = document.activeElement
    ref.current?.querySelector('button, a')?.focus()
    const tipka = (e) => {
      if (e.key === 'Escape') setLadica(false)
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('button:not([disabled]), a[href], input')]
        if (!f.length) return
        const p = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === p) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); p.focus() }
      }
    }
    document.addEventListener('keydown', tipka)
    document.documentElement.classList.add('bez-skrola')
    return () => { document.removeEventListener('keydown', tipka); document.documentElement.classList.remove('bez-skrola'); stari?.focus?.() }
  }, [ladica, setLadica])

  return (
    <div className={`ladica${ladica ? ' ladica--otvorena' : ''}`} aria-hidden={!ladica} inert={!ladica ? '' : undefined}>
      <div className="ladica__zavjesa" onClick={() => setLadica(false)} />
      <aside className="ladica__ploca" ref={ref} role="dialog" aria-modal="true" aria-label="Korpa">
        <header className="ladica__glava">
          <h2>Korpa <span>{broj}</span></h2>
          <button type="button" className="ikona-dugme" onClick={() => setLadica(false)} aria-label="Zatvori korpu"><Zatvori /></button>
        </header>

        {stavke.length === 0 ? (
          <div className="ladica__prazno">
            <Korpa />
            <p>Korpa je prazna.</p>
            <Veza to="/prodavnica" className="dugme dugme--tamno" onClick={() => setLadica(false)}>Pogledajte artikle <Strelica /></Veza>
          </div>
        ) : (
          <>
            <ul className="ladica__lista">
              {stavke.map((s) => (
                <li key={s.id} className="stavka">
                  <Veza to={`/artikal/${s.s}`} onClick={() => setLadica(false)} className="stavka__slika"><img src={slika(s.img)} alt="" /></Veza>
                  <div className="stavka__tekst">
                    <p className="stavka__brend">{s.b}</p>
                    <Veza to={`/artikal/${s.s}`} onClick={() => setLadica(false)} className="stavka__naziv">{s.n}</Veza>
                    <div className="stavka__red">
                      <div className="kolicina" role="group" aria-label="Količina">
                        <button type="button" onClick={() => postavi(s.id, s.kol - 1)} aria-label="Smanji količinu"><Minus /></button>
                        <output>{s.kol}</output>
                        <button type="button" onClick={() => postavi(s.id, s.kol + 1)} aria-label="Povećaj količinu"><Plus /></button>
                      </div>
                      <b>{km(s.c * s.kol)}</b>
                    </div>
                  </div>
                  <button type="button" className="stavka__ukloni" onClick={() => postavi(s.id, 0)} aria-label={`Ukloni ${s.n}`}><Zatvori /></button>
                </li>
              ))}
            </ul>
            <footer className="ladica__podnozje">
              <p className="ladica__dostava"><Kamion /> Dostava poštom, {FIRMA.dostava}. Trošak se potvrđuje uz narudžbu.</p>
              <p className="ladica__ukupno"><span>Ukupno</span><b>{km(iznos)}</b></p>
              <Veza to="/narudzba" className="dugme dugme--velika" onClick={() => setLadica(false)}>Nastavi na narudžbu <Strelica /></Veza>
              <Veza to="/korpa" className="ladica__veza" onClick={() => setLadica(false)}>Pogledaj cijelu korpu</Veza>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
