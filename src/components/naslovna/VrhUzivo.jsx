import { useEffect, useRef, useState } from 'react'
import './uzivo.css'

// Desna strana prvog ekrana: tri stvari koje radimo, svaka se može isprobati.
// Ništa se ne šalje nikome; sve se dešava u pregledniku.
export default function VrhUzivo({ d, tab, naTab }) {
  return (
    <div className="zivo" id="proba">
      <div className="uz-kartice" role="group" aria-label={d.izbor}>
        {d.kartice.map((k) => (
          <button type="button" key={k.id} aria-pressed={tab === k.id} onClick={() => naTab(k.id)}>{k.ime}</button>
        ))}
      </div>
      <div className="uz-scena">
        {tab === 'stranica' && <Stranice s={d.stranice} />}
        {tab === 'asistent' && <Razgovor r={d.razgovor} />}
        {tab === 'automatizacije' && <Tabla t={d.tabla} />}
      </div>
    </div>
  )
}

function Stranice({ s }) {
  const [id, setId] = useState(s.lista[0].id)
  const [telefon, setTelefon] = useState(false)
  const r = s.lista.find((x) => x.id === id)
  return (
    <div className="uz-ploca">
      <div className="uz-red">
        <div className="uz-cipovi" role="group" aria-label={s.izbor}>
          {s.lista.map((x) => (
            <button type="button" key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.ime}</button>
          ))}
        </div>
        <div className="uz-cipovi" role="group" aria-label={s.uredjaj}>
          <button type="button" aria-pressed={!telefon} onClick={() => setTelefon(false)}>{s.racunar}</button>
          <button type="button" aria-pressed={telefon} onClick={() => setTelefon(true)}>{s.telefon}</button>
        </div>
      </div>
      {telefon ? (
        <div className="uz-telefon" tabIndex={0} role="region" aria-label={r.mob.alt} key={id + 't'}>
          <img src={r.mob.src} width={r.mob.w} height={r.mob.h} alt={r.mob.alt} decoding="async" />
        </div>
      ) : (
        <img className="uz-slika" src={r.src} width="1200" height="769" alt={r.alt} decoding="async" key={id} />
      )}
      <a className="uz-otvori" href={r.url} target="_blank" rel="noopener">{s.otvori} {r.koga}</a>
    </div>
  )
}

function Razgovor({ r }) {
  const [poruke, setPoruke] = useState([{ ko: 'mi', tekst: r.pozdrav }])
  const [pise, setPise] = useState(false)
  const [upis, setUpis] = useState('')
  const sat = useRef(0)
  const dnevnik = useRef(null)
  useEffect(() => () => clearTimeout(sat.current), [])
  useEffect(() => { const e = dnevnik.current; if (e) e.scrollTop = e.scrollHeight }, [poruke, pise])

  const pitaj = (pitanje) => {
    const tekst = pitanje.trim().slice(0, 120)
    if (!tekst || pise) return
    const nasao = r.znanje.find((z) => z.kada.test(tekst.toLowerCase()))
    setPoruke((p) => [...p, { ko: 'kupac', tekst }])
    setUpis('')
    setPise(true)
    sat.current = setTimeout(() => {
      setPise(false)
      setPoruke((p) => [...p, { ko: 'mi', tekst: nasao ? nasao.odgovor : r.neZnam }])
    }, 750)
  }

  return (
    <div className="uz-ploca uz-chat">
      <p className="uz-glava"><i />{r.glava}</p>
      <div className="uz-dnevnik" ref={dnevnik} role="log" aria-live="polite" tabIndex={0} aria-label={r.glava}>
        {poruke.map((p, i) => <p className={'uz-poruka je-' + p.ko} key={i}>{p.tekst}</p>)}
        {pise && <p className="uz-poruka je-mi uz-pise" aria-label={r.pise}><span /><span /><span /></p>}
      </div>
      <div className="uz-cipovi">
        {r.pitanja.map((q) => <button type="button" key={q} onClick={() => pitaj(q)}>{q}</button>)}
      </div>
      <div className="uz-upis">
        <input value={upis} onChange={(e) => setUpis(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && pitaj(upis)} placeholder={r.polje} aria-label={r.polje} maxLength={120} autoComplete="off" />
        <button type="button" onClick={() => pitaj(upis)}>{r.posalji}</button>
      </div>
    </div>
  )
}

// Svaki red ide u dva koraka: pripremi, pa pošalji.
function Tabla({ t }) {
  const [stanje, setStanje] = useState({})
  const uradjeno = t.redovi.filter((r) => stanje[r.id] === 2).length
  const dalje = (id) => setStanje((s) => ({ ...s, [id]: (s[id] || 0) + 1 }))
  return (
    <div className="uz-ploca uz-tabla">
      <p className="uz-glava" aria-live="polite">{t.glava}<span>{uradjeno} {t.od} {t.redovi.length} {t.rijeseno}</span></p>
      <ul>
        {t.redovi.map((r) => {
          const k = stanje[r.id] || 0
          return (
            <li key={r.id} className={k === 2 ? 'je-gotov' : undefined}>
              <div className="uz-stavka">
                <p><b>{r.ime}</b><span>{k === 2 ? r.gotovo : r.stanje}</span></p>
                {k < 2 && <button type="button" onClick={() => dalje(r.id)}>{k === 0 ? r.pripremi : t.posalji}</button>}
              </div>
              {k === 1 && <p className="uz-nacrt">{r.nacrt}</p>}
            </li>
          )
        })}
      </ul>
      {uradjeno === t.redovi.length && (
        <p className="uz-kraj">{t.kraj} <button type="button" onClick={() => setStanje({})}>{t.ponovo}</button></p>
      )}
    </div>
  )
}
