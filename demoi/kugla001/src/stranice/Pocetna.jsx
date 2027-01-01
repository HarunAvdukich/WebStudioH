import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Scena from '../Scena.jsx'
import Kalkulator from '../Kalkulator.jsx'
import { Folije, Kartica, Krug, Novac, Plus, Veza } from '../dijelovi.jsx'
import { BAZA, bojaOdjela, useKatalog } from '../podaci.js'
import { useStanje } from '../stanje.jsx'

const S = (n) => `${BAZA}slike/${n}.webp`
const ODJ = { zidovi: ['soba-1', 'i-76094657', 't-kamen'], kuca: ['i-70989126', 'i-64792994', 'i-64056012'], kuhinja: ['i-67132825', 'i-81195650', 'i-71591239'], ljepota: ['i-77297563', 'i-68368260', 'i-68414458'], tehnika: ['i-71178020', 'i-64526368', 'i-63358152'], djeca: ['i-51295440', 'i-71591364', 'i-67089984'], odjeca: ['i-71903627', 'i-63534838', 'i-63759882'], vani: ['i-59819715', 'i-68959989', 'i-53185863'] }
const SITNO = [65095779, 63315925, 60371993, 51324210, 72726094, 61281088, 65390456, 67151165, 72724370, 71050168, 79796631, 67132925, 58236554, 63971724]
const PITANJA = [['Koliko je dostava?', 'Šaljemo brzom poštom. Dostava je od 7 do 11 KM, zavisno od artikla, i piše uz svaki za koji je poznata.'], ['Mogu li otvoriti paket kad stigne?', 'Da, otvaranje paketa je dozvoljeno. Pogledajte šta je stiglo prije nego kurir ode.'], ['Koliko najmanje ploča tapeta mogu uzeti?', 'Najmanje 10 komada po narudžbi.'], ['Kad vas mogu dobiti?', 'Svaki dan od 7 do 22 sata, nedjeljom od 8. Na poruke najčešće odgovorimo za desetak minuta.']]

export default function Pocetna() {
  const k = useKatalog(), { imam } = useStanje(), [g, setG] = useState(''), [prazno, setPrazno] = useState(false), ku = useRef(null), sc = useRef(null), boja = g ? bojaOdjela(g) : '#ffc21a'
  const l = useMemo(() => (k ? k.artikli.filter((a) => (!g || a.g === g) && a.k >= 0).sort((a, b) => a.k - b.k) : []), [k, g])
  const n = useMemo(() => l.filter((a) => a.c <= imam).length, [l, imam])
  const nosi = useCallback((i) => { const a = l[(i * 7) % l.length]; return a && a.c <= imam ? a.k : -1 }, [l, imam])
  // Zaglavlje dobije istu boju svjetla kao scena.
  useEffect(() => { sc.current?.style.setProperty('--gel', boja); document.querySelector('meta[name=theme-color]')?.setAttribute('content', boja) }, [boja])
  useEffect(() => { setPrazno(false) }, [g, imam])
  const sit = k ? SITNO.map((i) => k.poId.get(i)).filter(Boolean) : [], doDeset = k ? k.artikli.filter((a) => a.c <= 10).length : 113
  return (
    <>
      <section className="scena" ref={sc} aria-label="Kugla sa artiklima">
        <div className="rijec"><h1>Sve što kući fali, u jednoj kugli.</h1><p className="uvod">Svako ogledalce je jedan artikal. Povucite kuglu, dodirnite šta vam se sviđa, ili recite koliko trošite pa neka ona izabere.</p>
          <Novac koliko={k ? n : null} />
          <div className="red"><button className="dug" type="button" onClick={() => setPrazno(!ku.current?.zavrti((i) => i >= 0))}><Krug />Zavrti kuglu</button><Veza className="dug okv" to="/prodavnica">Vidi sve artikle</Veza></div>
          {prazno && <p className="nista" role="status">Za taj iznos ovdje nema artikala. Povucite klizač malo dalje.</p>}</div>
        <Scena boja={boja} nosi={nosi} naKuglu={(x) => { ku.current = x }} />
        <Folije g={g} biraj={setG} />
      </section>
      <nav className="odj" aria-label="Odjeli">{(k?.odjeli || Object.keys(ODJ).map((s) => ({ s, n: '', o: '' }))).slice(0, 8).map((o, i) => { const sl = ODJ[o.s] ? ODJ[o.s].map(S) : k.artikli.filter((a) => a.g === o.s).slice(0, 3).map((a) => a.sl[0]); return (
        <Veza key={o.s} className={i ? '' : 'prvi'} to={`/prodavnica?odjel=${o.s}`} style={{ '--b': bojaOdjela(o.s) }}><span className="pl">{sl.map((x) => <img key={x} src={x} alt="" width="480" height="480" loading="lazy" />)}</span><span className="ime">{o.n}</span><span className="op">{o.o}</span></Veza>) })}</nav>
      <Kalkulator />
      {sit.length > 0 && <section className="sitno" aria-label="Artikli do 10 KM"><div className="gl"><h2 className="nas">Sve na ovoj traci je do 10 KM.</h2><Veza className="veza" to="/prodavnica?do=10">Vidi svih {doDeset}</Veza></div><div className="traka"><ul>{sit.map((a) => <Kartica key={a.id} a={a} />)}</ul><ul aria-hidden="true" inert="">{sit.map((a) => <Kartica key={a.id} a={a} />)}</ul></div></section>}
      <section className="dojm"><h2>Do sada smo poslali <em>2.150 paketa</em>. Kupci su ostavili <em>78 dobrih dojmova</em> i jedan loš.</h2><div>{[['Sve je ok, baš kako je i prikazano na slici.', 'april 2026.'], ['Sve pošteno i po dogovoru.', '2025.'], ['Sve pohvale, preporuke za saradnju.', 'april 2026.']].map(([t, d]) => <blockquote key={t}><p>„{t}“</p><footer>kupac sa PIK-a, {d}</footer></blockquote>)}</div></section>
      <section className="dost" id="dostava"><h2 className="nas">Šaljemo poštom, a paket smijete otvoriti.</h2><div>{PITANJA.map(([q, o], i) => <details key={q} name="pitanja" open={i === 0}><summary>{q}<Plus /></summary><p>{o}</p></details>)}</div></section>
    </>
  )
}
