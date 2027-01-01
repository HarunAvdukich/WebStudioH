import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Cij, Kartica, Kvaka, Minus, Plus, Veza } from '../dijelovi.jsx'
import { artikala, bojaOdjela, broj, najmanje, slika, useKatalog } from '../podaci.js'
import { mirno, useBoja, useStanje } from '../stanje.jsx'
import Nema from './Nema.jsx'

// Galerija od ogledalaca: nova slika se okrene ploča po ploča, od mjesta gdje je kupac dodirnuo.
const N = 6
function Galerija({ sl, n }) {
  const [i, setI] = useState(0), [nova, setNova] = useState(null), ref = useRef(null), od = useRef([0, 0]), ceka = useRef(0)
  const nagni = (e) => { if (e.pointerType === 'touch' || mirno()) return; const b = ref.current.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; ref.current.style.setProperty('--ry', x * 12 + 'deg'); ref.current.style.setProperty('--rx', -y * 12 + 'deg'); ref.current.style.setProperty('--sx', (x + .5) * 100 + '%'); ref.current.style.setProperty('--sy', (y + .5) * 100 + '%') }
  const mir = () => { ref.current.style.setProperty('--ry', '0deg'); ref.current.style.setProperty('--rx', '0deg') }
  const idi = (j, e) => {
    j = (j + sl.length) % sl.length; if (j === i || nova != null) return
    const b = ref.current.getBoundingClientRect(); od.current = e && e.clientX && e.clientY >= b.top && e.clientY <= b.bottom ? [(e.clientX - b.left) / b.width * N, (e.clientY - b.top) / b.height * N] : [j > i ? N : 0, N]
    if (mirno()) { setI(j); return }
    const s = new Image(); s.onload = s.onerror = () => { setNova(j); clearTimeout(ceka.current); ceka.current = setTimeout(() => { setI(j); setNova(null) }, 1080) }; s.src = slika(sl[j])
  }
  useEffect(() => () => clearTimeout(ceka.current), [])
  return (
    <div className="gal"><div className="velika" ref={ref} onPointerMove={nagni} onPointerLeave={mir}>
      <div className="plo"><img src={slika(sl[i])} alt={n} width="900" height="900" style={{ viewTransitionName: 'artikal' }} />
        {nova != null && <div className="ogm" aria-hidden="true">{Array.from({ length: N * N }, (_, m) => { const x = m % N, y = Math.floor(m / N), p = `${x / (N - 1) * 100}% ${y / (N - 1) * 100}%`; return <span key={m} style={{ '--d': Math.hypot(x + .5 - od.current[0], y + .5 - od.current[1]) * 52 + 'ms' }}><i style={{ backgroundImage: `url("${slika(sl[i])}")`, backgroundPosition: p }} /><i style={{ backgroundImage: `url("${slika(sl[nova])}")`, backgroundPosition: p }} /></span> })}</div>}
        {sl.length > 1 && <button className="dalje" type="button" aria-label="Sljedeća slika" onClick={(e) => idi(i + 1, e)} />}</div></div>
      {sl.length > 1 && <div className="male" role="group" aria-label="Slike artikla">{sl.slice(0, 8).map((s, j) => <button key={s} type="button" aria-label={`Slika ${j + 1}`} aria-pressed={j === (nova ?? i)} onClick={(e) => idi(j, e)}><img src={slika(s)} alt="" width="72" height="72" /></button>)}</div>}</div>
  )
}

export default function Artikal() {
  const { s } = useParams(), k = useKatalog(), { dodaj, imam, biran } = useStanje(), a = k?.po.get(s), min = najmanje(a), [kol, setKol] = useState(0), ref = useRef(null), n = kol || min
  useBoja(a ? bojaOdjela(a.g) : '#ffc21a')
  useEffect(() => { if (a) document.title = `${a.n} · Kugla001` }, [a])
  const slicni = useMemo(() => { if (!a) return []; const r = a.t.split(' ').filter((x) => x.length > 3); return k.artikli.filter((x) => x.g === a.g && x.id !== a.id).map((x) => [r.filter((w) => x.t.includes(w)).length, x]).sort((x, y) => y[0] - x[0]).slice(0, 5).map((x) => x[1]) }, [a, k])
  if (!k) return <div className="ceka" />
  if (!a) return <Nema artikal />
  const o = k.odjeli.find((x) => x.s === a.g), red = a.o ? a.o.split('\n').map((x) => x.trim()).filter(Boolean) : []
  return (
    <div className="str art" ref={ref} style={{ '--gel': bojaOdjela(a.g) }}>
      <section className="glavno"><Galerija sl={a.sl} n={a.n} />
        <div className="podaci"><Veza className="veza" to={`/prodavnica?odjel=${a.g}`}>{o?.n || 'Prodavnica'}</Veza><h1>{a.n}</h1>
          <Cij c={a.c} klasa="vel" />{min > 1 && <p className="jed">po ploči, najmanje {min} komada</p>}{a.p ? <p className="jed">Polovno</p> : null}
          <div className="kupi"><div className="kol"><button type="button" aria-label="Manje" disabled={n <= min} onClick={() => setKol(n - 1)}><Minus /></button><output aria-label="Količina">{n}</output><button type="button" aria-label="Više" onClick={() => setKol(n + 1)}><Plus /></button></div>
            <button className="dug" type="button" onClick={() => dodaj(a, { kol: n, od: ref.current.querySelector('.velika'), src: slika(a.sl[0]), boja: bojaOdjela(a.g) })}>U korpu{n > 1 ? `, ${broj(Math.round(n * a.c * 100) / 100)} KM` : ''}</button></div>
          {min > 1 && a.c < 3.1 && <p className="jed"><Veza className="veza" to="/zid">Izračunajte koliko vam ploča treba</Veza></p>}
          {red.length > 0 && <div className="opis"><h2>O artiklu</h2>{red.slice(0, 12).map((x, i) => <p key={i}>{x}</p>)}</div>}
          <ul className="cinj"><li><Kvaka />Dostava brzom poštom, {a.d ? `${a.d} KM` : 'od 7 do 11 KM'}</li><li><Kvaka />Paket smijete otvoriti kad stigne</li>{biran && imam < 9000 && a.c * n <= imam ? <li><Kvaka />Staje u vaših {imam} KM</li> : null}</ul></div></section>
      <section className="jos"><div className="gl"><h2 className="nas">Slično ovome</h2><Veza className="veza" to={`/prodavnica?odjel=${a.g}`}>{o ? `Cijeli odjel, ${artikala(o.br)}` : 'Sve'}</Veza></div><ul className="mreza">{slicni.map((x, i) => <Kartica key={x.id} a={x} red={i} />)}</ul></section>
    </div>
  )
}
