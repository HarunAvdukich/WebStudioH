// Zid prije narudžbe: uzorak i mjere daju broj ploča. Računaju se i odsječeni komadi koji se mogu ponovo iskoristiti.
import { useMemo, useRef, useState } from 'react'
import { BAZA, bojaOdjela, broj, ploca, useKatalog } from './podaci.js'
import { useStanje } from './stanje.jsx'
import { Cij } from './dijelovi.jsx'

const P = (t) => `url(${BAZA}slike/t-${t}.webp)`
// id je artikal sa PIK-a iz kojeg je cijena; boje bez svog oglasa idu na oglas "razne boje".
export const UZORCI = [
  ['Bijela', '#ffffff', 68374033], ['Siva', '#b9b9bf', 68373755], ['Crna', '#3a3a40', 70177508], ['Roza', '#f7b9c8', 71050096], ['Pink', '#e04f8e', 70177508], ['Plava', '#3f86d6', 73578598], ['Zelena', '#7fcf9f', 70177508], ['Žuta', '#f2c53d', 70177508], ['Lila', '#cdbdf0', 70177508],
].map(([n, b, id]) => ({ n: `3D cigla, ${n.toLowerCase()}`, b, t: 'cigla', id, w: 77, h: 70 })).concat([{ n: 'Kamen, sivi', b: '#fff', t: 'kamen', id: 70730346, w: 77, h: 70 }, { n: 'Zelena pločica', b: '#fff', t: 'zelena', id: 71619193, w: 30, h: 60 }])

export function racunaj(s, v, w, h) {
  const fc = Math.floor(s / w + 1e-6), fr = Math.floor(v / h + 1e-6), os = Math.round(s - fc * w), ov = Math.round(v - fr * h)
  const gore = ov > 0 ? Math.ceil(fc / Math.floor(h / ov)) : 0, desno = os > 0 ? Math.ceil(fr / Math.floor(w / os)) : 0
  return { n: fc * fr + gore + desno + (ov > 0 && os > 0 ? 1 : 0), kol: Math.ceil(s / w - 1e-6), red: Math.ceil(v / h - 1e-6) }
}

export default function Kalkulator({ h: H = 'h2' }) {
  const k = useKatalog(), { dodaj } = useStanje(), [u, setU] = useState(3), [s, setS] = useState(350), [v, setV] = useState(230), soba = useRef(null)
  const z = UZORCI[u], a = k?.poId.get(z.id), r = racunaj(s, v, z.w, z.h), n = Math.max(10, r.n), c = a?.c ?? 2.9
  const m = (x) => broj(x / 100).replace(/0$/, '')
  // Soba se približi ili udalji da zid uvijek bude velik, a namještaj ostane u stvarnoj razmjeri (komoda 1,8 m, TV 1,2 m).
  const omjer = innerWidth <= 860 ? 1.05 : 1.54, sirina = Math.max(s / .88, (v / .74) * omjer, 250), sir = (s / sirina) * 100, vis = (v / sirina) * 100 * omjer, mj = (cm) => (cm / sirina) * 100
  const pl = useMemo(() => Array.from({ length: r.kol * r.red }, (_, i) => [i % r.kol, Math.floor(i / r.kol)]), [r.kol, r.red])
  const Klizac = ({ n: ime, x, set, max }) => <label className="mjera">{ime} {/* fokus se čuva jer je key stalan */}<input type="range" min="100" max={max} step="10" value={x} onChange={(e) => set(+e.target.value)} style={{ '--p': 3 + ((x - 100) / (max - 100)) * 94 + '%' }} aria-valuetext={m(x) + ' metara'} /><output>{m(x)} m</output></label>
  return (
    <section className="zid" id="zid"><div><H>Oblijepite zid prije nego naručite.</H><p className="uv">Izaberite uzorak i povucite mjere. Odmah vidite koliko ploča treba i koliko to košta.</p>
      <div className="uzorci" role="group" aria-label="Uzorak">{UZORCI.map((x, i) => <button key={x.n} type="button" aria-label={x.n} aria-pressed={i === u} onClick={() => setU(i)} style={{ '--u': P(x.t), backgroundColor: x.b }} />)}</div>
      <p className="koji"><b>{z.n}</b>, ploča {z.w} × {z.h} cm</p>
      <div className="mjere">{Klizac({ n: 'Širina', x: s, set: setS, max: 600 })}{Klizac({ n: 'Visina', x: v, set: setV, max: 300 })}</div>
      <div className="racun"><Cij c={Math.round(n * c * 100) / 100} /><span>{ploca(n)} po<br />{broj(c)} KM</span></div>
      {r.n < 10 && <p className="manje">Za ovaj zid treba {ploca(r.n)}, a najmanja narudžba je 10.</p>}
      <button className="dug" type="button" disabled={!a} onClick={() => dodaj(a, { kol: n, v: `${z.n}, zid ${m(s)} × ${m(v)} m`, od: soba.current.querySelector('.ploce'), src: `${BAZA}slike/t-${z.t}.webp`, boja: bojaOdjela('zidovi') })}>Dodaj {ploca(n)} u korpu</button></div>
      <figure className="soba" ref={soba}>
        <div className="ploce" style={{ width: sir + '%', height: vis + '%' }}>{pl.map(([x, y]) => <i key={`${u}-${x}-${y}`} style={{ '--n': Math.min(90, x + y * 3), left: (x * z.w) / s * 100 + '%', bottom: (y * z.h) / v * 100 + '%', width: z.w / s * 100 + .15 + '%', height: z.h / v * 100 + .15 + '%', backgroundImage: P(z.t), backgroundColor: z.b }} />)}</div>
        <div className="kom" style={{ width: mj(Math.min(180, s * .8)) + '%', height: mj(46) * omjer + '%' }} /><div className="tv" style={{ width: mj(Math.min(120, s * .6)) + '%', bottom: 16 + mj(85) * omjer + '%', opacity: v >= 180 ? 1 : 0 }} />
        <figcaption>Vaš zid, {m(s)} × {m(v)} m</figcaption></figure>
    </section>
  )
}
