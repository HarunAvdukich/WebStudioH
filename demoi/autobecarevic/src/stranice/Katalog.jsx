import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { Mreza } from '../dijelovi/Kartica.jsx'
import { useKatalog, trazi, sortiraj, broj } from '../podaci.js'
import { FILTERI, izabrano, filtriraj, opcije } from '../filteri.js'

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

const UVOD = {
  gume: 'Sve gume su nove osim gdje piše drugačije. Cijena je po komadu, a u korpu ide komplet od 4.',
  felge: 'Alu felge u kompletu od 4. Uz svaku piše raspon šarafa, širina (J), ET i centralna rupa.',
  akumulatori: 'Novi akumulatori sa garancijom. Kapacitet (Ah) i polaritet prepišite sa akumulatora koji sada imate.',
  servis: 'Kočioni diskovi i pločice, setovi zupčastog remena i drugi dijelovi za servis.',
}

function Filteri({ k, odjel, lista, izb, sp, setSp }) {
  const fl = FILTERI[odjel] || []
  function prebaci(f, v) {
    const n = new URLSearchParams(sp)
    const sad = n.getAll(f.k)
    n.delete(f.k)
    const nove = f.tip === 'izbor' ? (v ? [v] : []) : sad.includes(v) ? sad.filter((x) => x !== v) : [...sad, v]
    for (const x of nove) n.append(f.k, x)
    n.delete('str')
    setSp(n, { replace: true })
  }
  return (
    <div className="filteri">
      {fl.map((f) => {
        const ops = opcije(lista, odjel, izb, f, k)
        if (ops.length < 2 && !izb[f.k]) return null
        return (
          <fieldset key={f.k} className={'filter filter-' + f.tip}>
            <legend>{f.n}{f.jed ? <small> {f.jed}</small> : null}</legend>
            {f.tip === 'izbor' ? (
              <div className="izbor mali">
                <select value={izb[f.k]?.[0] || ''} onChange={(e) => prebaci(f, e.target.value)} aria-label={f.n}>
                  <option value="">Sve</option>
                  {ops.map((o) => <option key={o.v} value={o.v} disabled={!o.b}>{o.n} ({o.b})</option>)}
                </select>
                <Ikona ime="dolje" vel={16} />
              </div>
            ) : (
              <div className={f.tip === 'dugmad' ? 'cipovi' : 'kvacice'}>
                {ops.map((o) => (
                  <label key={o.v} className={(o.da ? 'da ' : '') + (!o.b && !o.da ? 'nema' : '')}>
                    <input type="checkbox" checked={o.da} onChange={() => prebaci(f, o.v)} disabled={!o.b && !o.da} />
                    <span>{o.n}</span><small>{o.b}</small>
                  </label>
                ))}
              </div>
            )}
          </fieldset>
        )
      })}
    </div>
  )
}

const PO_STRANI = 24

export default function Katalog({ odjel: fiksni }) {
  const k = useKatalog()
  const { pathname } = useLocation()
  const [sp, setSp] = useSearchParams()
  const odjel = fiksni || pathname.slice(1)
  const q = sp.get('q') || ''
  const sort = sp.get('sort') || ''
  const str = +(sp.get('str') || 1)
  const d = useRef(null)
  const [filteriOtv, setFiltOtv] = useState(false)

  const osnova = useMemo(() => (!k ? [] : odjel === 'pretraga' ? trazi(k, q) : k.artikli.filter((a) => a.o === odjel)), [k, odjel, q])
  const izb = izabrano(odjel, sp)
  const lista = useMemo(() => sortiraj(filtriraj(osnova, odjel, izb), sort), [osnova, sp.toString()])
  const ime = odjel === 'pretraga' ? `Pretraga: „${q}”` : k?.odjel[odjel]?.n || ''

  useEffect(() => { document.title = `${ime} · Auto Bečarević` }, [ime])
  useEffect(() => {
    const el = d.current
    if (!el) return
    if (filteriOtv && !el.open) el.showModal()
    if (!filteriOtv && el.open) el.close()
  }, [filteriOtv])

  if (!k) return <div className="ucitava" aria-busy="true" />
  if (odjel !== 'pretraga' && !k.odjel[odjel]) return null

  const aktivni = Object.entries(izb).flatMap(([kk, vs]) => vs.map((v) => {
    const f = FILTERI[odjel].find((x) => x.k === kk)
    return [kk, v, (f.lab ? f.lab(v, k) : v) + (f.jed && f.tip === 'izbor' ? ' ' + f.jed : '')]
  }))
  const ukloni = (kk, v) => { const n = new URLSearchParams(sp); const ost = n.getAll(kk).filter((x) => x !== v); n.delete(kk); ost.forEach((x) => n.append(kk, x)); n.delete('str'); setSp(n, { replace: true }) }
  const imaFiltere = (FILTERI[odjel] || []).length > 0
  const naslovDim = odjel === 'gume' && izb.sir && izb.vis && izb.pr ? `${izb.sir}/${izb.vis} R${izb.pr}` : ''
  const rijec = odjel === 'gume' ? ['guma', 'gume', 'guma'] : ['artikal', 'artikla', 'artikala']

  return (
    <div className="omot stranica katalog">
      <Mrvice dijelovi={[[ime]]} />
      <div className="katalog-glava">
        <div>
          <h1>{naslovDim ? <>Gume <span className="mono-dim">{naslovDim}</span></> : ime}</h1>
          <p>{odjel === 'pretraga' ? `${broj(lista.length, 'rezultat', 'rezultata', 'rezultata')}. Tražite i po dimenziji, npr. 2055516.` : UVOD[odjel]}</p>
        </div>
      </div>
      <div className={'katalog-mreza' + (imaFiltere ? '' : ' bez-filtera')}>
        {imaFiltere && <aside className="katalog-filteri" aria-label="Filteri"><Filteri k={k} odjel={odjel} lista={osnova} izb={izb} sp={sp} setSp={setSp} /></aside>}
        <div>
          <div className="katalog-alati">
            <p className="katalog-broj" aria-live="polite"><b>{lista.length}</b> {broj(lista.length, ...rijec).replace(/^\d+ /, '')}</p>
            {imaFiltere && <button className="dugme dugme-obrub samo-usko" onClick={() => setFiltOtv(true)}><Ikona ime="filter" vel={18} />Filteri{aktivni.length ? ` (${aktivni.length})` : ''}</button>}
            <label className="izbor mali sortiranje">
              <span className="vidljivo-skriveno">Redoslijed</span>
              <select value={sort} onChange={(e) => { const n = new URLSearchParams(sp); e.target.value ? n.set('sort', e.target.value) : n.delete('sort'); setSp(n, { replace: true }) }}>
                <option value="">Najnovije</option>
                <option value="jeftinije">Cijena: od najniže</option>
                <option value="skuplje">Cijena: od najviše</option>
              </select>
              <Ikona ime="dolje" vel={16} />
            </label>
          </div>
          {aktivni.length > 0 && (
            <div className="aktivni">
              {aktivni.map(([kk, v, n]) => <button key={kk + v} onClick={() => ukloni(kk, v)} aria-label={`Ukloni filter ${n}`}>{n}<Ikona ime="x" vel={14} /></button>)}
              <button className="ponisti" onClick={() => setSp(q ? { q } : {}, { replace: true })}>Poništi sve</button>
            </div>
          )}
          {lista.length ? (
            <>
              <Mreza lista={lista.slice(0, str * PO_STRANI)} />
              {lista.length > str * PO_STRANI && (
                <div className="jos">
                  <p>Prikazano {Math.min(lista.length, str * PO_STRANI)} od {lista.length}</p>
                  <button className="dugme dugme-obrub" onClick={() => { const n = new URLSearchParams(sp); n.set('str', str + 1); setSp(n, { replace: true, preventScrollReset: true }) }}>Prikaži još {Math.min(PO_STRANI, lista.length - str * PO_STRANI)}</button>
                </div>
              )}
            </>
          ) : (
            <div className="prazno">
              <h2>Ništa ne odgovara izboru</h2>
              <p>Probajte bez nekog filtera, ili nam pošaljite dimenziju pa provjerimo kod dobavljača.</p>
              <button className="dugme dugme-obrub" onClick={() => setSp({}, { replace: true })}>Poništi filtere</button>
            </div>
          )}
        </div>
      </div>
      {imaFiltere && (
        <dialog ref={d} className="filteri-ladica" onClose={() => setFiltOtv(false)} aria-label="Filteri">
          <div className="ladica-glava"><h2>Filteri</h2><button className="ikona-dugme" onClick={() => setFiltOtv(false)} aria-label="Zatvori filtere"><Ikona ime="x" /></button></div>
          <Filteri k={k} odjel={odjel} lista={osnova} izb={izb} sp={sp} setSp={setSp} />
          <div className="ladica-dno"><button className="dugme dugme-zuto puno" onClick={() => setFiltOtv(false)}>Prikaži {lista.length}</button></div>
        </dialog>
      )}
    </div>
  )
}
