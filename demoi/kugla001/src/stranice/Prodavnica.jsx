import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Folije, Kartica, Lupa, Novac } from '../dijelovi.jsx'
import { KORACI, artikala, bojaOdjela, trazi, useKatalog } from '../podaci.js'
import { useBoja, useStanje } from '../stanje.jsx'

// Artikli sa najboljim slikama idu prvi kad kupac nije izabrao drugi redoslijed.
const PRVI = new Set([70989126, 67132825, 77297563, 71178020, 51295440, 71903627, 59819715, 56174342, 64792994, 81195650, 68368260, 64526368, 71591364, 63534838, 68959989, 76094657, 64056012, 71591239, 68414458, 63358152, 67089984, 63759882, 53185863, 65095779, 63315925, 60371993, 51324210, 72726094, 61281088, 65390456, 67151165, 72724370, 71050168, 79796631, 67132925, 58236554, 63971724])
const PO = 40
const RED = { '': 'Izdvojeno', jeftino: 'Prvo jeftinije', skupo: 'Prvo skuplje', naziv: 'Po nazivu' }
export default function Prodavnica() {
  const k = useKatalog(), [sp, setSp] = useSearchParams(), { korak, budzet, imam, biran } = useStanje(), { hash } = useLocation(), polje = useRef(null)
  const g = sp.get('odjel') || '', q = sp.get('q') || '', red = sp.get('red') || '', dO = Number(sp.get('do')) || 0, [koliko, setKoliko] = useState(PO)
  const postavi = (p) => setSp((s) => { const n = new URLSearchParams(s); for (const [a, b] of Object.entries(p)) b ? n.set(a, b) : n.delete(a); return n }, { replace: true })
  // Link sa ?do=10 postavi klizač; poslije je klizač glavni.
  useEffect(() => { if (dO) { const i = KORACI.findIndex((x) => x >= dO); budzet(i < 0 ? KORACI.length - 1 : i); postavi({ do: '' }) } }, [dO])
  useEffect(() => { if (hash === '#trazi') polje.current?.focus() }, [hash])
  useEffect(() => { document.title = (k?.odjeli.find((o) => o.s === g)?.n || 'Prodavnica') + ' · Kugla001' }, [g, k])
  useBoja(g ? bojaOdjela(g) : '#ffc21a')
  const gran = biran ? imam : 9999
  const uBudzetu = useMemo(() => (k ? trazi(k.artikli, q).filter((a) => a.c <= gran) : []), [k, q, gran])
  const br = useMemo(() => uBudzetu.reduce((z, a) => { z[a.g] = (z[a.g] || 0) + 1; z['']++; return z }, { '': 0 }), [uBudzetu])
  const l = useMemo(() => {
    const x = uBudzetu.filter((a) => !g || a.g === g)
    if (red === 'jeftino') return [...x].sort((a, b) => a.c - b.c)
    if (red === 'skupo') return [...x].sort((a, b) => b.c - a.c)
    if (red === 'naziv') return [...x].sort((a, b) => a.n.localeCompare(b.n, 'bs'))
    // Izdvojeno: odjeli se miješaju, da prva strana pokaže širinu ponude.
    if (q) return x
    const y = [...x.filter((a) => a.moj || PRVI.has(a.id)), ...x.filter((a) => !a.moj && !PRVI.has(a.id))]
    if (g) return y
    const po = {}; y.forEach((a) => (po[a.g] ||= []).push(a)); const r = [], s = Object.values(po); for (let i = 0; r.length < x.length; i++) for (const o of s) if (o[i]) r.push(o[i]); return r
  }, [uBudzetu, g, red, q])
  const kljuc = [g, q, red, gran].join('|')
  useEffect(() => { setKoliko(PO) }, [kljuc])
  const o = k?.odjeli.find((x) => x.s === g)
  return (
    <div className="str shop" style={{ '--gel': g ? bojaOdjela(g) : 'var(--sve)' }}>
      <div className="vrh"><div className="vn"><h1 key={g + q}>{q ? `„${q}“` : o ? o.n : 'Prodavnica'}</h1><p role="status">{k ? artikala(l.length) : ' '}{biran && imam < 9000 && k ? ` do ${imam} KM` : ''}{o?.o && !q ? <span>{o.o}</span> : null}</p></div>
        <Novac id="novac-shop" tekBiran />
        <div className="alat"><label className="trazi vel"><Lupa /><span className="citac">Traži u prodavnici</span><input ref={polje} type="search" placeholder="Traži" value={q} onChange={(e) => postavi({ q: e.target.value })} /></label>
          <label className="sort"><span className="citac">Redoslijed</span><select value={red} onChange={(e) => postavi({ red: e.target.value })}>{Object.entries(RED).map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select></label></div>
        <Folije g={g} biraj={(s) => postavi({ odjel: s })} br={k ? br : null} /></div>
      {!k ? <ul className="mreza" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <li key={i} className="ogl kostur"><span className="sl" /></li>)}</ul> : l.length ? <><ul className="mreza okret" key={kljuc}>{l.slice(0, koliko).map((a, i) => <Kartica key={a.id} a={a} red={i % PO} lijeno={i > 7} />)}</ul>
        {koliko < l.length && <p className="jos-dug"><button className="dug" type="button" onClick={() => setKoliko((x) => x + PO)}>Okreni još {Math.min(PO, l.length - koliko)}</button><span>Vidite {koliko} od {l.length}</span></p>}</>
        : <div className="poruka"><h2 className="nas">Ovdje su samo ogledala.</h2><p>{q ? `Za „${q}“` : 'Za taj izbor'} nema artikala{biran && imam < 9000 ? ` do ${imam} KM` : ''}.</p><div className="red">{biran && imam < 9000 && <button className="dug" type="button" onClick={() => budzet(KORACI.length - 1)}>Skloni granicu</button>}<button className="dug okv" type="button" onClick={() => setSp({}, { replace: true })}>Pokaži sve</button></div></div>}
    </div>
  )
}
