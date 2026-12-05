import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { Mreza } from '../dijelovi/Kartica.jsx'
import { useKatalog, trazi, sortiraj, broj, POL } from '../podaci.js'

const BOJE = { Crna: '#151515', Bijela: '#f7f7f5', Siva: '#9a9a96', 'Bež': '#d9c7a7', 'Smeđa': '#7a5234', Roza: '#e9a3b8', Plava: '#3f6fb5', Zelena: '#4e7a52', 'Narandžasta': '#e07a2e', 'Višebojna': 'conic-gradient(#e0533d,#e9c13b,#4e9a5a,#3f6fb5,#9a4fb5,#e0533d)' }
const NASLOV = { muske: 'Muške patike', zenske: 'Ženske patike', sve: 'Svi modeli', pretraga: 'Pretraga' }

export function Mrvice({ dijelovi }) {
  return (
    <nav className="mrvice" aria-label="Putanja">
      <ol>
        <li><Link to="/">Početna</Link></li>
        {dijelovi.map(([n, to], i) => <li key={i}>{to ? <Link to={to}>{n}</Link> : <span aria-current="page">{n}</span>}</li>)}
      </ol>
    </nav>
  )
}

export default function Katalog({ vrsta, linija }) {
  const k = useKatalog()
  const [sp, setSp] = useSearchParams()
  const [koliko, setKoliko] = useState(24)
  const q = sp.get('q') || ''
  const lin = linija ? [linija] : sp.getAll('l')
  const boje = sp.getAll('bo')
  const pol = vrsta === 'muske' || vrsta === 'zenske' ? vrsta : sp.get('p') || ''
  const sort = sp.get('sort') || ''
  const L = k?.linija[linija]
  const naslov = L ? `${L.b === 'UGG' ? '' : L.b + ' '}${L.n}` : NASLOV[vrsta]

  useEffect(() => { document.title = `${naslov}${q ? ' „' + q + '"' : ''} · M&A Fashion` }, [naslov, q])
  useEffect(() => { setKoliko(24) }, [vrsta, linija, sp.toString()])

  const osnova = useMemo(() => {
    if (!k) return []
    let l = vrsta === 'pretraga' ? trazi(k, q) : k.artikli
    if (pol) l = l.filter((a) => a.p === pol)
    return l
  }, [k, vrsta, q, pol])
  const lista = useMemo(() => {
    let l = osnova
    if (lin.length) l = l.filter((a) => lin.includes(a.l))
    if (boje.length) l = l.filter((a) => boje.includes(a.bo))
    return sortiraj(l, sort)
  }, [osnova, lin.join(), boje.join(), sort])

  if (!k) return <div className="ucitava omot" aria-busy="true" />

  const prebaci = (kljuc, v) => {
    const n = new URLSearchParams(sp)
    const sve = n.getAll(kljuc)
    n.delete(kljuc)
    for (const x of sve.includes(v) ? sve.filter((y) => y !== v) : [...sve, v]) n.append(kljuc, x)
    setSp(n, { replace: true })
  }
  const postavi = (kljuc, v) => { const n = new URLSearchParams(sp); v ? n.set(kljuc, v) : n.delete(kljuc); setSp(n, { replace: true }) }
  const brojLin = (s) => osnova.filter((a) => a.l === s && (!boje.length || boje.includes(a.bo))).length
  const brojBoje = (b) => osnova.filter((a) => a.bo === b && (!lin.length || lin.includes(a.l))).length
  const imaFiltera = (!linija && lin.length) || boje.length

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={L ? [['Svi modeli', '/sve'], [naslov]] : [[naslov]]} />
      <header className="kat-glava">
        <h1>{vrsta === 'pretraga' ? <>Rezultati za <em>„{q}"</em></> : naslov}</h1>
        <p>{broj(lista.length, 'model', 'modela', 'modela')}{pol && (vrsta === 'model' || vrsta === 'sve') ? ` · ${POL[pol].toLowerCase()}` : ''}. Svaki par je nov, u originalnoj kutiji.</p>
      </header>

      <div className="filteri" role="group" aria-label="Filteri">
        {(vrsta === 'sve' || vrsta === 'model' || vrsta === 'pretraga') && (
          <div className="prekidac" role="group" aria-label="Za koga">
            {[['', 'Svi'], ['muske', 'Muške'], ['zenske', 'Ženske']].map(([v, n]) => (
              <button key={v} type="button" aria-pressed={pol === v} onClick={() => postavi('p', v)}>{n}</button>
            ))}
          </div>
        )}
        {!linija && (
          <div className="cipovi" role="group" aria-label="Model">
            {k.linije.map((l) => {
              const b = brojLin(l.s)
              return <button key={l.s} type="button" className="cip" aria-pressed={lin.includes(l.s)} disabled={!b && !lin.includes(l.s)} onClick={() => prebaci('l', l.s)}>{l.n}<small>{b}</small></button>
            })}
          </div>
        )}
        <div className="boje" role="group" aria-label="Boja">
          {Object.entries(BOJE).map(([b, c]) => {
            const n = brojBoje(b)
            if (!n && !boje.includes(b)) return null
            return <button key={b} type="button" className="boja" aria-pressed={boje.includes(b)} onClick={() => prebaci('bo', b)} title={`${b} (${n})`} aria-label={`${b}, ${n}`}><span style={{ background: c }} /></button>
          })}
        </div>
        <label className="sort">
          <span className="sr">Redosled</span>
          <select value={sort} onChange={(e) => postavi('sort', e.target.value)}>
            <option value="">Najnovije</option>
            <option value="jeftinije">Cena: od niže</option>
            <option value="skuplje">Cena: od više</option>
          </select>
          <Ikona ime="dolje" vel={16} />
        </label>
        {imaFiltera ? <button type="button" className="ponisti" onClick={() => { const n = new URLSearchParams(sp); n.delete('l'); n.delete('bo'); setSp(n, { replace: true }) }}>Poništi filtere</button> : null}
      </div>

      {lista.length ? (
        <>
          <Mreza lista={lista.slice(0, koliko)} pol={!pol} />
          {lista.length > koliko && (
            <p className="centar-link">
              <button className="dugme dugme-obrub" onClick={() => setKoliko(koliko + 24)}>Prikaži još {Math.min(24, lista.length - koliko)}</button>
              <span className="sitno">Prikazano {koliko} od {lista.length}</span>
            </p>
          )}
        </>
      ) : (
        <div className="prazno">
          <h2>Nema modela za ovaj izbor</h2>
          <p>Probajte drugu boju ili model, ili nam pišite koji par tražite. U ponudi imamo preko 400 modela, ne stoje svi ovde.</p>
          <Link to="/sve" className="dugme">Svi modeli</Link>
        </div>
      )}
    </div>
  )
}
