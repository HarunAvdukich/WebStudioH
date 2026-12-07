import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Kartica from '../dijelovi/Kartica.jsx'
import IzborVozila from '../dijelovi/IzborVozila.jsx'
import { useKatalog, odgovara, trazi, dijelova } from '../podaci.js'
import { useVozilo, imeVozila } from '../vozilo.jsx'
import { whatsapp } from '../firma.js'
import { Filter, Zatvori, WhatsApp } from '../ikone.jsx'

const PO = 36
const OZNAKE = { st: { L: 'Lijeva', D: 'Desna' }, pz: { prednji: 'Prednji', zadnji: 'Zadnji' } }

export default function Katalog() {
  const k = useKatalog()
  const { vozilo, setVozilo } = useVozilo()
  const [par, setPar] = useSearchParams()
  const [koliko, setKoliko] = useState(PO)
  const [filteri, setFilteri] = useState(false)
  const p = Object.fromEntries(['odjel', 'vrsta', 'q', 'st', 'pz', 'br', 'sort'].map((x) => [x, par.get(x) || '']))
  useEffect(() => { setKoliko(PO) }, [par.toString(), vozilo])

  const postavi = (izmjene) => {
    const n = new URLSearchParams(par)
    for (const [x, v] of Object.entries(izmjene)) v ? n.set(x, v) : n.delete(x)
    setPar(n, { replace: true })
  }

  const r = useMemo(() => {
    if (!k) return null
    // Vozilo ne skriva univerzalne i "sve marke" artikle: gume, ulja, ratkape
    const univerzalno = (a) => a.sv || ['gume', 'ratkape', 'ostalo'].includes(a.vr)
    const osnova = trazi(k.artikli.filter((a) => odgovara(a, vozilo) || (vozilo.marka && univerzalno(a) && (p.vrsta === a.vr || p.odjel === k.vrste[a.vr].o))), p.q)
    const prosao = (a, bez) =>
      (bez === 'vrsta' || ((!p.vrsta || a.vr === p.vrsta || (p.vrsta === 'retrovizor' && ['staklo', 'zmigavac'].includes(a.vr))) && (!p.odjel || k.vrste[a.vr].o === p.odjel))) &&
      (bez === 'st' || !p.st || a.st === p.st) && (bez === 'pz' || !p.pz || a.pz === p.pz) && (bez === 'br' || !p.br || a.br === p.br)
    const broji = (kljuc, bez) => { const m = {}; for (const a of osnova) if (prosao(a, bez) && a[kljuc]) m[a[kljuc]] = (m[a[kljuc]] || 0) + 1; return m }
    let lista = osnova.filter((a) => prosao(a))
    if (p.sort === 'jeftinije') lista = [...lista].sort((x, y) => (x.c || 1e9) - (y.c || 1e9))
    else if (p.sort === 'skuplje') lista = [...lista].sort((x, y) => y.c - x.c)
    else lista = [...lista].sort((x, y) => (!x.c - !y.c) || (!x.img - !y.img))
    return { lista, vrste: broji('vr', 'vrsta'), st: broji('st', 'st'), pz: broji('pz', 'pz'), br: broji('br', 'br') }
  }, [k, vozilo, par.toString()])

  if (!r) return <div className="sirina katalog ucitava" aria-busy="true"><p>Učitavam ponudu…</p></div>

  const ime = k.vrste[p.vrsta]?.n || k.odjeli.find((o) => o.s === p.odjel)?.n || (p.br || (p.q ? `„${p.q}“` : 'Svi dijelovi'))
  const aktivni = [
    vozilo.marka && [imeVozila(k, vozilo), () => setVozilo({})],
    p.q && [`„${p.q}“`, () => postavi({ q: '' })],
    p.vrsta && [k.vrste[p.vrsta]?.n, () => postavi({ vrsta: '' })],
    p.odjel && [k.odjeli.find((o) => o.s === p.odjel)?.n, () => postavi({ odjel: '' })],
    p.st && [`${OZNAKE.st[p.st]} strana`, () => postavi({ st: '' })],
    p.pz && [OZNAKE.pz[p.pz], () => postavi({ pz: '' })],
    p.br && [p.br, () => postavi({ br: '' })],
  ].filter(Boolean)

  const grupa = (naslov, kljuc, opcije) => opcije.length > 0 && (
    <fieldset>
      <legend>{naslov}</legend>
      <div className="izbori">
        {opcije.map(([v, t, n]) => (
          <button key={v} type="button" aria-pressed={p[kljuc] === v} onClick={() => postavi({ [kljuc]: p[kljuc] === v ? '' : v })}>{t} <small>{n}</small></button>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="sirina katalog">
      <aside className={filteri ? 'otvoreni' : ''} aria-label="Filteri">
        <button className="zatvori-filtere" onClick={() => setFilteri(false)} aria-label="Zatvori filtere"><Zatvori /></button>
        <div className="moje-vozilo">
          <h2>Moje vozilo</h2>
          <IzborVozila k={k} />
        </div>
        {grupa('Strana', 'st', Object.entries(r.st).sort().reverse().map(([v, n]) => [v, OZNAKE.st[v], n]))}
        {grupa('Pozicija', 'pz', Object.entries(r.pz).sort().map(([v, n]) => [v, OZNAKE.pz[v], n]))}
        <fieldset>
          <legend>Vrsta dijela</legend>
          {k.odjeli.map((o) => {
            const v = Object.entries(k.vrste).filter(([s, x]) => x.o === o.s && r.vrste[s])
            return v.length > 0 && (
              <details key={o.s} open={p.odjel === o.s || k.vrste[p.vrsta]?.o === o.s || undefined}>
                <summary>{o.n}</summary>
                {v.map(([s, x]) => <button key={s} type="button" aria-pressed={p.vrsta === s} onClick={() => { postavi({ vrsta: p.vrsta === s ? '' : s, odjel: '' }); setFilteri(false) }}>{x.n} <small>{r.vrste[s]}</small></button>)}
              </details>
            )
          })}
        </fieldset>
        {grupa('Proizvođač', 'br', Object.entries(r.br).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([v, n]) => [v, v, n]))}
        <button className="dugme tamno primijeni" onClick={() => setFilteri(false)}>Prikaži {dijelova(r.lista.length)}</button>
      </aside>

      <div className="rezultati">
        <div className="vrh">
          <h1>{ime}</h1>
          <p aria-live="polite">{dijelova(r.lista.length)}{vozilo.marka ? ` za ${imeVozila(k, vozilo)}` : ''}</p>
          <button className="dugme obris filter-dugme" onClick={() => setFilteri(true)}><Filter /> Filteri</button>
          <label className="sort">
            <span className="sr">Redoslijed</span>
            <select value={p.sort} onChange={(e) => postavi({ sort: e.target.value })}>
              <option value="">Najnovije</option>
              <option value="jeftinije">Cijena: niža prvo</option>
              <option value="skuplje">Cijena: viša prvo</option>
            </select>
          </label>
        </div>
        {aktivni.length > 0 && (
          <ul className="aktivni">
            {aktivni.map(([t, makni]) => <li key={t}><button onClick={makni} aria-label={`Ukloni filter ${t}`}>{t} <Zatvori width="14" height="14" /></button></li>)}
          </ul>
        )}
        {r.lista.length === 0 ? (
          <div className="nema-rezultata">
            <h2>U ovoj skici nema takvog dijela.</h2>
            <p>AUTODOM ponuda je mnogo veća. Pošaljite upit ili uklonite neki filter.</p>
            <a className="dugme wa" href={whatsapp(`Poštovani, tražim: ${ime}${vozilo.marka ? ` za ${imeVozila(k, vozilo)}` : ''}`)} target="_blank" rel="noopener"><WhatsApp /> Pitaj na WhatsApp</a>
          </div>
        ) : (
          <>
            <div className="mreza">{r.lista.slice(0, koliko).map((a, i) => <Kartica key={a.id} k={k} a={a} prioritet={i < 4} />)}</div>
            {r.lista.length > koliko && <button className="dugme obris jos" onClick={() => setKoliko(koliko + PO)}>Prikaži još ({r.lista.length - koliko})</button>}
          </>
        )}
      </div>
    </div>
  )
}
