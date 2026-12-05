// Tražilica na početnoj: gume po dimenziji i sezoni, felge po veličini i
// rasponu šarafa, akumulatori po kapacitetu. Opcije su samo one koje su na stanju.
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { broj } from '../podaci.js'
import { FILTERI, filtriraj, opcije } from '../filteri.js'

const TABOVI = [['gume', 'Gume', 'guma'], ['felge', 'Felge', 'felga'], ['akumulatori', 'Akumulatori', 'baterija']]
const POLJA = { gume: ['sir', 'vis', 'pr'], felge: ['inc', 'ras', 'm'], akumulatori: ['ah', 'tip'] }
const PRAZNO = { sir: 'Sve', vis: 'Sve', pr: 'Sve', inc: 'Sve', ras: 'Sve', m: 'Sva vozila', ah: 'Svi', tip: 'Sve' }

function Izbor({ f, ops, v, onV, k }) {
  return (
    <label className={'izbor izbor-' + f.k + (v ? ' ima' : '')}>
      <span className="izbor-n">{f.n}{f.jed ? ` (${f.jed})` : ''}</span>
      <select value={v} onChange={(e) => onV(e.target.value)} aria-label={f.n}>
        <option value="">{PRAZNO[f.k]}</option>
        {ops.map((o) => <option key={o.v} value={o.v} disabled={!o.b}>{o.n}{o.b ? '' : ' (nema)'}</option>)}
      </select>
      <Ikona ime="dolje" vel={16} />
    </label>
  )
}

export default function Trazilica({ k, odjel, setOdjel, izb, setIzb }) {
  const nav = useNavigate()
  const lista = useMemo(() => k.artikli.filter((a) => a.o === odjel), [k, odjel])
  const fl = FILTERI[odjel]
  const iz = Object.fromEntries(Object.entries(izb).filter(([, v]) => v).map(([kk, v]) => [kk, [v]]))
  const n = filtriraj(lista, odjel, iz).length
  const postavi = (kk, v) => setIzb({ ...izb, [kk]: v })
  const sez = fl.find((f) => f.k === 'sez')

  function prikazi(e) {
    e.preventDefault()
    const p = new URLSearchParams(Object.entries(izb).filter(([, v]) => v))
    nav(`/${odjel}${p.size ? '?' + p : ''}`)
  }
  const rijec = odjel === 'gume' ? ['gumu', 'gume', 'guma'] : odjel === 'felge' ? ['komplet felgi', 'kompleta felgi', 'kompleta felgi'] : ['akumulator', 'akumulatora', 'akumulatora']

  return (
    <form className="trazilica" onSubmit={prikazi} aria-label="Pronađite po dimenziji">
      <div className="tabovi" role="tablist" aria-label="Šta tražite">
        {TABOVI.map(([s, t, ik]) => (
          <button key={s} type="button" role="tab" aria-selected={odjel === s} className={odjel === s ? 'da' : ''} onClick={() => { setOdjel(s); setIzb({}) }}>
            <Ikona ime={ik} vel={18} />{t}<small>{k.odjel[s].broj}</small>
          </button>
        ))}
      </div>
      <div className="trazilica-tijelo" role="tabpanel">
        {sez && (
          <div className="sezone" role="group" aria-label="Sezona">
            {[{ v: '', n: 'Sve sezone' }, ...opcije(lista, odjel, iz, sez, k)].map((o) => (
              <button key={o.v} type="button" className={(izb.sez || '') === o.v ? 'da' : ''} aria-pressed={(izb.sez || '') === o.v} onClick={() => postavi('sez', o.v)}>
                {o.n}{o.b != null && <small>{o.b}</small>}
              </button>
            ))}
          </div>
        )}
        <div className={'izbori izbori-' + odjel}>
          {POLJA[odjel].map((kk, i) => {
            const f = fl.find((x) => x.k === kk)
            return (
              <div className="izbor-omot" key={kk}>
                {odjel === 'gume' && i > 0 && <span className="izbor-znak" aria-hidden="true">{i === 1 ? '/' : 'R'}</span>}
                <Izbor f={f} k={k} ops={opcije(lista, odjel, iz, f, k)} v={izb[kk] || ''} onV={(v) => postavi(kk, v)} />
              </div>
            )
          })}
        </div>
        <div className="trazilica-dno">
          <button className="dugme dugme-zuto veliko" type="submit" disabled={!n}>
            {n ? `Prikaži ${broj(n, rijec[0], rijec[1], rijec[2])}` : 'Nema na stanju'} <Ikona ime="strelica" vel={18} />
          </button>
          {Object.values(izb).some(Boolean) && <button type="button" className="ponisti" onClick={() => setIzb({})}>Poništi izbor</button>}
        </div>
      </div>
    </form>
  )
}
