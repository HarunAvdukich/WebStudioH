import { useEffect, useMemo } from 'react'
import { poc, OSNOVA, VRSTE, GRANICE, KVADRATI, BEZ_SOBA, broj, km, sobe, kolicina, filtriraj, moguce, zaPonudu, cistId, uPonudi, uUrl } from './podaci'
import { idi } from './put'

const JEDNA = { sve: 'Sve vrste', stan: 'Stan', kuca: 'Kuća', zemljiste: 'Zemljište', poslovni: 'Poslovni prostor', garaza: 'Garaža' }

const Polje = ({ t, cls = '', name, v, na, opcije }) => (
  <label className={`t-polje ${cls}`}><span>{t}</span><select name={name} value={v} onChange={(e) => na(e.target.value)}>{opcije.map(([q, n]) => <option key={q} value={q}>{n}</option>)}</select></label>
)

// Pretraga na prvom ekranu. Obična forma: i bez JavaScripta vodi na /nekretnine sa istim filterom u adresi.
export function Pretraga({ k, treba, t, na, vise, setVise, setRadi }) {
  // Kad se kupac vrati na izbor sa dodatnim filterima, oni stoje otvoreni, da ništa ne važi skriveno.
  const dodatnih = [t.od, t.m, t.s, t.e].filter(Boolean).length
  const imaih = dodatnih > 0
  useEffect(() => { if (imaih) setVise(true) }, [imaih, setVise])
  // Dok katalog ne stigne (i bez JavaScripta) dovoljni su krupniji iznosi; HTML početne ostaje mali.
  const st = GRANICE[t.a].stope.filter((q) => t.a === 'najam' || q >= 50000)
  const o = useMemo(() => (k ? moguce(k, t.a, t.v) : { do: st, od: st.filter((q) => t.a === 'najam' || q % 50000 === 0), m: KVADRATI, s: [1, 2, 3, 4, 5] }), [k, t.a, t.v]) // eslint-disable-line react-hooks/exhaustive-deps
  const f = useMemo(() => (k ? zaPonudu(k, t) : t), [k, t])
  const uk = k ? filtriraj(k, f).length : uPonudi(t.a, t.v)
  const najam = t.a === 'najam', mj = najam ? ', mjesečno' : ''
  const id = cistId(t.e).toUpperCase()
  // Iznos sa klizača u budžetu ne mora biti okrugao, a mora se vidjeti i ovdje.
  const doC = t.c && !o.do.includes(t.c) ? [...o.do, t.c].sort((a, b) => a - b) : o.do
  const posalji = (e) => { e.preventDefault(); idi(`${OSNOVA}/nekretnine${uUrl(f)}`) }
  return (
    <form className={`trazi${id ? ' po-id' : ''}`} role="search" aria-label="Pretraga nekretnina" action={`${OSNOVA}/nekretnine`} onSubmit={posalji}
      onFocus={() => { treba(); setRadi(true) }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setRadi(false) }}>
      <fieldset className="t-posao">
        <legend>Zanima me</legend>
        <div>{[['prodaja', 'Kupovina'], ['najam', 'Najam']].map(([a, n]) => <label key={a}><input type="radio" name="a" value={a} checked={t.a === a} onChange={() => na({ a })} /><span>{n}</span></label>)}</div>
      </fieldset>
      <Polje t="Vrsta" cls="t-vrsta" name="v" v={t.v} na={(v) => na({ v })} opcije={Object.keys(JEDNA).filter((v) => uPonudi(t.a, v)).map((v) => [v, JEDNA[v]])} />
      <Polje t={`Cijena do${mj}`} cls="t-do" name="do" v={t.c || 0} na={(c) => na({ c: +c || null })} opcije={[[0, 'Bez granice'], ...doC.map((c) => [c, km(c)])]} />
      <button type="button" className="t-vise" aria-expanded={vise} aria-controls="t-jos" onClick={() => { treba(); setVise(!vise) }}>{vise ? 'Manje filtera' : 'Više filtera'}{dodatnih && !vise ? ` (${dodatnih})` : ''}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></button>
      <div className="t-jos" id="t-jos" hidden={!vise}>
        <Polje t="Kvadratura od" name="m" v={t.m} na={(m) => na({ m: +m })} opcije={[[0, 'Svejedno'], ...o.m.map((m) => [m, `${broj(m)} m²`])]} />
        {!BEZ_SOBA.has(t.v) && <Polje t="Spavaće sobe" name="s" v={t.s} na={(s) => na({ s: +s })} opcije={[[0, 'Svejedno'], ...o.s.map((s) => [s, `${sobe(s)} i više`])]} />}
        <Polje t={`Cijena od${mj}`} name="od" v={t.od} na={(od) => na({ od: +od })} opcije={[[0, 'Svejedno'], ...o.od.map((c) => [c, km(c)])]} />
        <label className="t-polje"><span>Emporium ID</span><input name="id" type="text" inputMode="numeric" autoComplete="off" placeholder="npr. 2867" value={t.e} onChange={(e) => na({ e: e.target.value })} /></label>
      </div>
      {id && <p className="t-id" role="status">{k && !uk ? `Nemamo nekretninu sa ID ${id}. Provjerite broj.` : `Tražimo samo ID ${id}. Ostala polja ne važe.`}<button type="button" onClick={() => na({ e: '' })}>Obriši ID</button></p>}
      <button type="submit" className="t-nadji"><b>Pretraži</b><small>{kolicina(uk, f.v)}</small></button>
      <p className="skriven" aria-live="polite">{k ? `Pronađeno: ${kolicina(uk, f.v)}` : ''}</p>
    </form>
  )
}
