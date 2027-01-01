// Kugla u Reactu: platno, hvataljka za prst i kartica izabranog artikla.
import { useEffect, useRef, useState } from 'react'
import { napraviKuglu } from './kugla.js'
import { BAZA, bojaOdjela, broj, najmanje, slika, useKatalog } from './podaci.js'
import { mirno, useStanje, zrake } from './stanje.jsx'
import { Cij, Veza, X } from './dijelovi.jsx'

const ucitajSliku = (src) => new Promise((ok, ne) => { const i = new Image(); if (/^https?:/.test(src)) i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = ne; i.src = src })

// raspored: (artikli) => funkcija (i) => ćelija ili -1
export default function Scena({ boja = '#ffc21a', nosi, bezKartice = false, naKuglu, prstenova = 20, opis }) {
  const k = useKatalog(), { dodaj } = useStanje()
  const pl = useRef(null), hv = useRef(null), ku = useRef(null), obl = useRef(null), kart = useRef(null), kat = useRef(null)
  const [iz, setIz] = useState(null), [spremna, setSpremna] = useState(false), [nema, setNema] = useState(false)
  kat.current = k
  useEffect(() => {
    if (!k || ku.current) return
    const mjesto = () => { const c = pl.current.getBoundingClientRect(), b = hv.current.getBoundingClientRect(); return { x: b.left - c.left + b.width / 2, y: b.top - c.top + b.height / 2, r: (b.width / 2) * .93 } }
    let x = null
    try {
      x = napraviKuglu(pl.current, { N: k.meta.atlas, boja, hvataljka: hv.current, prstenova, mjesto,
        nad: (i, o) => { const d = obl.current; if (!d) return; const a = i == null ? null : kat.current.poK.get(i); if (!a) { d.classList.remove('ima'); return }
          const c = pl.current.getBoundingClientRect(); d.firstChild.textContent = a.n; d.lastChild.textContent = broj(a.c) + ' KM'
          const s = Math.min(o.left - c.left + o.width + 10, c.width - 250); d.style.transform = `translate(${s}px,${o.top - c.top - 22}px)`; d.classList.add('ima') },
        uzet: (i, o) => { const a = kat.current.poK.get(i); if (a) setIz({ a, o }) }, pusten: () => setIz(null) })
    } catch { x = null }
    if (!x) { setNema(true); return }
    ku.current = x
    const mali = innerWidth < 860 && devicePixelRatio < 2.5
    const poslije = () => { setSpremna(true); for (const a of kat.current.artikli) if (a.moj) ucitajSliku(a.sl[0]).then((im) => ku.current?.dodajSliku(a.k, im)).catch(() => {}) }
    if (k.meta.wp) { x.prazno(); for (const a of k.artikli) if (a.k >= 0 && a.sl[0]) ucitajSliku(a.sl[0]).then((im) => ku.current?.dodajSliku(a.k, im)).catch(() => {}); poslije() }
    else x.ucitaj(BAZA + 'slike/atlas-mali.webp').then(() => { poslije(); if (!mali) return ku.current?.ucitaj(BAZA + 'slike/atlas.webp').then(poslije) }).catch(() => setNema(true))
    naKuglu && naKuglu(x)
    return undefined
  }, [k])
  useEffect(() => () => { ku.current?.unisti(); ku.current = null }, [])
  const prvi = useRef(true)
  useEffect(() => { if (spremna && ku.current) { ku.current.okreni(nosi, prvi.current ? { val: 1.1 } : undefined); prvi.current = false } }, [spremna, nosi])
  useEffect(() => { ku.current?.boja(boja); if (spremna) ku.current?.gurni(2) }, [boja])
  // Kartica izraste iz ogledalca koje je kupac dodirnuo.
  useEffect(() => {
    const e = kart.current; if (!iz || !e) return
    if (!mirno()) { const b = e.getBoundingClientRect(), o = iz.o; e.animate([{ transform: `perspective(1100px) translate(${o.left + o.width / 2 - b.left - b.width / 2}px,${o.top + o.height / 2 - b.top - b.height / 2}px) rotateY(-70deg) scale(${Math.max(.15, o.width / b.width)})`, opacity: .2 }, { transform: 'perspective(1100px) rotateY(0) scale(1)', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' }) }
    e.querySelector('.dug')?.focus({ preventScroll: true })
    const t = (ev) => ev.key === 'Escape' && ku.current?.pusti(); addEventListener('keydown', t); return () => removeEventListener('keydown', t)
  }, [iz])
  const a = iz?.a, min = najmanje(a)
  return (
    <>
      <div className="sajla" /><canvas ref={pl} aria-hidden="true" />
      <div className="hvat" ref={hv} role="img" aria-label={opis || 'Disko kugla na kojoj je svako ogledalce jedan artikal'}>{nema && <div className="bezkugle" />}</div>
      <div className="oblacic" ref={obl} aria-hidden="true"><span /><span className="cij" /></div>
      {a && !bezKartice && <div className="izbor" ref={kart} role="group" aria-label={a.n} style={{ '--b': bojaOdjela(a.g) }}>
        <button className="zatv" type="button" aria-label="Vrati na kuglu" onClick={() => ku.current?.pusti()}><X /></button>
        <div className="sl"><img src={slika(a.sl[0])} alt="" /></div>
        <div className="tj"><h2>{a.n}</h2><Cij c={a.c} /><div className="red"><button className="dug" type="button" onClick={() => { dodaj(a, { kol: min, od: kart.current.querySelector('.sl'), src: slika(a.sl[0]), boja: bojaOdjela(a.g) }); ku.current?.pusti() }}>{min > 1 ? `Dodaj ${min} komada` : 'U korpu'}</button><Veza className="dug okv" to={`/artikal/${a.s}`} slikaOd>Pogledaj</Veza></div></div>
      </div>}
    </>
  )
}
export { zrake }
