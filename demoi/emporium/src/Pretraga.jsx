import { useMemo, useState } from 'react'
import { OSNOVA, VRSTE, GRANICE, KVADRATI, BEZ_SOBA, broj, km, rijec, filtriraj, moguce, zaPonudu, cistId, uPonudi, uUrl } from './podaci'
import { idi } from './put'
import { Brojke, Str } from './Brojke'

const Polje = ({ t, name, v, na, opcije, ...o }) => (
  <label className="t-polje"><span>{t}</span><select name={name} value={v} onChange={(e) => na(e.target.value)} {...o}>{opcije.map(([q, n]) => <option key={q} value={q}>{n}</option>)}</select><Str d="dolje" /></label>
)
const NATPIS = (v) => (v === 'sve' ? 'Sve kategorije' : v === 'poslovni' ? 'Poslovni prostori' : VRSTE[v][0])

// Pretraga na prvom ekranu je jedan red: prodaja ili izdavanje, vrsta, cijena i sobe. Ostalo je iza "Više filtera".
// Obična forma: i bez JavaScripta vodi na /nekretnine sa istim filterom u adresi.
export function Pretraga({ k, treba, t, na }) {
  const [sire, setSire] = useState(false)
  const najam = t.a === 'najam', bez = BEZ_SOBA.has(t.v)
  // Dok katalog ne stigne (i bez JavaScripta) dovoljni su krupniji iznosi; HTML početne ostaje mali.
  const o = useMemo(() => {
    if (k) return moguce(k, t.a, t.v)
    const st = GRANICE[t.a].stope.filter((q) => najam || q % 50000 === 0)
    return { do: st, od: st, m: KVADRATI, s: [1, 2, 3, 4, 5] }
  }, [k, t.a, t.v, najam])
  const f = useMemo(() => (k ? zaPonudu(k, t) : t), [k, t])
  const uk = k ? filtriraj(k, f).length : uPonudi(t.a, t.v)
  const id = cistId(t.e).toUpperCase()
  // Dok nešto iza "Više filtera" važi, to se i vidi.
  const skriveni = t.od || t.m || id
  // Iznos sa klizača u budžetu ne mora biti okrugao, a mora se vidjeti i ovdje.
  const doC = t.c && !o.do.includes(t.c) ? [...o.do, t.c].sort((a, b) => a - b) : o.do
  const posalji = (e) => { e.preventDefault(); idi(`${OSNOVA}/nekretnine${uUrl(f)}`) }
  return (
    <form className={`trazi${id ? ' po-id' : ''}${sire || skriveni ? ' sire' : ''}`} role="search" aria-label="Pretraga nekretnina" action={`${OSNOVA}/nekretnine`} onSubmit={posalji} onFocus={treba}>
      <div className="ploca">
        <fieldset className="tabovi">
          <legend className="skriven">Prodaja ili izdavanje</legend>
          <span className="klizi" aria-hidden="true" />
          {[['prodaja', 'Prodaja'], ['najam', 'Izdavanje']].map(([a, n]) => <label key={a}><input type="radio" name="a" value={a} checked={t.a === a} onChange={() => na({ a })} /><span>{n}</span></label>)}
        </fieldset>
        <Polje t="Kategorija" name="v" v={t.v} na={(v) => na({ v })} opcije={Object.keys(VRSTE).filter((v) => uPonudi(t.a, v)).map((v) => [v, NATPIS(v)])} />
        <Polje t="Cijena do" name="do" v={t.c || 0} na={(c) => na({ c: +c || null })} opcije={[[0, 'Bez granice'], ...doC.map((c) => [c, km(c)])]} />
        <Polje t="Spavaće sobe" name="s" v={bez ? 0 : t.s} na={(s) => na({ s: +s })} disabled={bez} opcije={[[0, bez ? 'Nema za ovu vrstu' : 'Svejedno'], ...(bez ? [] : o.s.map((s) => [s, `${s} i više`]))]} />
        <button type="button" className="vise" aria-expanded={!!(sire || skriveni)} aria-controls="jos-f" onClick={() => { treba(); setSire(!sire) }}>Više filtera<Str d="dolje" /></button>
        <button type="submit" className="dugme lim">Prikaži <Brojke n={uk} mjesta={3} /><span className="skriven">{uk}</span> {rijec(uk, f.v)}</button>
      </div>
      <div className="jos-f" id="jos-f">
        <Polje t="Cijena od" name="od" v={t.od} na={(od) => na({ od: +od })} opcije={[[0, 'Bez granice'], ...o.od.map((c) => [c, km(c)])]} />
        <Polje t="Kvadratura od" name="m" v={t.m} na={(m) => na({ m: +m })} opcije={[[0, 'Svejedno'], ...o.m.map((m) => [m, `${broj(m)} m²`])]} />
        <label className="t-polje"><span>Emporium ID</span><input name="id" type="text" autoComplete="off" placeholder="npr. 2867" value={t.e} onChange={(e) => na({ e: e.target.value })} /></label>
      </div>
      {id && <p className="t-id" role="status">{k && !uk ? `Nemamo nekretninu sa ID ${id}. Provjerite broj.` : `Tražimo samo ID ${id}. Ostala polja ne važe.`} <button type="button" onClick={() => na({ e: '' })}>Obriši ID</button></p>}
      <p className="skriven" aria-live="polite">{k ? `Pronađeno: ${broj(uk)} ${rijec(uk, f.v)}` : ''}</p>
    </form>
  )
}
