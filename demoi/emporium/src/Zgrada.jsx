import { useEffect, useRef, useState } from 'react'
import { poc, km, broj, mjere, poKvadratu, cijena, kolicina, VRSTE, GRANICE, srcset, velika } from './podaci'
import { TEL, TEL_T, AGENTICE } from './firma'
import { Prozor, Roletna, useVidljiv } from './Prozor'

// Mjesta prozora: laptop [x, y, š, v] i telefon [x, y, š, v]. Redoslijed je redoslijed punjenja.
const ZG = {
  b: { l: [798, 330, 456, -42], t: [120, 270, 386, -30] },
  a: { l: [618, 180, 336, 34], t: [0, 120, 330, 22] },
  c: { l: [1128, 238, 386, 30] },
  d: { l: [64, 464, 150, -14] },
}
const PR = [
  ['b', 0, [26, 66, 278, 190], [20, 48, 230, 160]],
  ['b', 1, [26, 292, 126, 86], [20, 246, 108, 78]],
  ['b', 2, [178, 292, 126, 86], [142, 246, 108, 78]],
  ['a', 3, [18, 58, 144, 98], [11, 36, 98, 64]],
  ['a', 4, [18, 190, 144, 98], [11, 130, 98, 64]],
  ['a', 5, null, [11, 224, 98, 64]],
  ['c', 5, [24, 52, 182, 122]],
  ['c', 6, [24, 210, 182, 122]],
  ['d', 7, [20, 30, 128, 84]],
  ['d', 8, [168, 30, 128, 84]],
  ['d', 9, [316, 30, 128, 84]],
]
const POCETNI = [38474, 47936, 34729, 45882, 46489, 46756, 38603, 47007, 48089, 48202].map((id) => poc.zgrada.find((x) => x.id === id))
const vaznost = (x) => (x.t ? 2 : 0) + (x.v !== 'zemljiste' ? 1 : 0)

// Roletne pokazuju rezultat: prozor čiji oglas ne odgovara se spusti, a poslije se prazna mjesta popune.
function useProzori(rez, dirano) {
  const [p, setP] = useState(POCETNI)
  useEffect(() => {
    if (!rez || !dirano) return
    const red = rez.filter((x) => x.f).sort((a, b) => vaznost(b) - vaznost(a))
    const cilj = (s) => {
      const ok = new Set(red.map((x) => x.id)), ost = s.filter((x) => x && ok.has(x.id)), ids = new Set(ost.map((x) => x.id))
      const novi = red.filter((x) => !ids.has(x.id))
      if (red.length < s.length) { const l = [...ost, ...novi]; return s.map((_, i) => l[i] || null) }
      return s.map((x) => (x && ids.has(x.id) ? x : novi.shift()))
    }
    let zadnji
    setP((s) => { zadnji = cilj(s); return s.map((x, i) => (x && x.id === zadnji[i]?.id ? x : null)) })
    const t = setTimeout(() => setP((s) => (zadnji ? zadnji : cilj(s))), 480)
    return () => clearTimeout(t)
  }, [rez, dirano])
  return p
}

const Izbor = ({ stavke, v, na, ime }) => (
  <div className="izbor" role="group" aria-label={ime}>
    {stavke.map(([k, t]) => <button key={k} type="button" aria-pressed={v === k} onClick={() => na(k)}>{t}</button>)}
  </div>
)

export function Klizac({ f, na, id }) {
  const g = GRANICE[f.a], v = f.c ?? g.max
  return (
    <label className="klizac" htmlFor={id}>
      <span><span>Do cijene</span><b>{f.c ? km(f.c) : 'bez granice'}</b></span>
      <input id={id} type="range" min={g.min} max={g.max} step={g.korak} value={v} style={{ '--p': (v - g.min) / (g.max - g.min) }}
        aria-valuetext={f.c ? km(f.c) : 'bez granice'} onChange={(e) => na({ c: +e.target.value >= g.max ? null : +e.target.value })} />
    </label>
  )
}

const blago = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
const ublazi = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)

export function PrviEkran({ f, na, n, rez, dirano, otvori, idi }) {
  const prozori = useProzori(rez, dirano)
  const put = useRef(null), prvi = useRef(null), grad = useRef(null), scena = useRef(null)
  const [koji, setKoji] = useState(0)

  // Kamera kroz prozor: samo laptop, bez biblioteke. Sve su transform i opacity.
  useEffect(() => {
    const mq = matchMedia('(min-width: 1100px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)')
    const P = put.current, H = prvi.current, G = grad.current, S = scena.current
    let a, b, raf = 0
    const mjeri = () => {
      G.style.transform = ''
      const o = P.firstChild.getBoundingClientRect()
      const r = (e) => { const q = e.getBoundingClientRect(); return { x: q.left - o.left, y: q.top - o.top, w: q.width } }
      a = r(G.querySelector('[data-glavni] .okvir')); b = r(S.querySelector('.okvir'))
      crtaj()
    }
    const crtaj = () => {
      raf = 0
      const p = -P.getBoundingClientRect().top / innerHeight
      const z = ublazi(blago(p / 0.86)), k = z ** 1.35
      const s = 1 + (b.w / a.w - 1) * k
      G.style.transform = k ? `translate(${a.x + (b.x - a.x) * k - s * a.x}px, ${a.y + (b.y - a.y) * k - s * a.y}px) scale(${s})` : ''
      G.style.willChange = k > 0 && k < 1 ? 'transform' : ''
      const t = blago(p / 0.3), v = blago((p - 0.85) / 0.14)
      H.style.setProperty('--ode', t)
      S.style.opacity = v
      S.style.visibility = v > 0 ? 'visible' : 'hidden'
      S.toggleAttribute('data-tu', v === 1)
      H.style.visibility = v === 1 ? 'hidden' : ''
      setKoji(p < 1.5 ? 0 : p < 2.1 ? 1 : 2)
    }
    const na = () => { raf ||= requestAnimationFrame(crtaj) }
    const pali = () => {
      if (mq.matches) {
        P.dataset.zivo = ''
        mjeri(); addEventListener('scroll', na, { passive: true }); addEventListener('resize', mjeri)
      } else {
        delete P.dataset.zivo
        G.style.transform = ''; H.style.visibility = ''; H.style.removeProperty('--ode')
        removeEventListener('scroll', na); removeEventListener('resize', mjeri)
      }
    }
    pali(); mq.addEventListener('change', pali)
    document.fonts?.ready.then(() => mq.matches && mjeri())
    return () => { mq.removeEventListener('change', pali); removeEventListener('scroll', na); removeEventListener('resize', mjeri); cancelAnimationFrame(raf) }
  }, [])

  const mjesto = (z, i) => {
    const l = PR[i][2], t = PR[i][3], tw = ZG[z].t?.[1], o = {}
    if (l) l.forEach((v, j) => { o['--' + 'xywh'[j]] = v })
    if (t) { o['--tx'] = `${(t[0] / tw) * 100}%`; o['--ty'] = t[1]; o['--tw'] = `${(t[2] / tw) * 100}%`; o['--th'] = t[3] }
    return o
  }
  return (
    <div className="put" ref={put}><div className="pozornica">
      <section className="prvi" ref={prvi} aria-label="Pretraga">
        <div className="grad" ref={grad}>
          {Object.entries(ZG).map(([z, { l, t }]) => (
            <div key={z} className={`zg zg-${z}`} style={{ '--x': l[0], '--w': l[1], '--h': l[2], '--kl': `${Math.max(0, l[3])}`, '--kd': `${Math.max(0, -l[3])}`, ...(t && { '--th': t[2], '--tkl': `${Math.max(0, t[3])}`, '--tkd': `${Math.max(0, -t[3])}` }) }}>
              <i className="fasada" aria-hidden="true" />
              {PR.map((r, i) => r[0] === z && (
                <div key={i} className={`mjesto${r[2] ? '' : ' samo-tel'}`} style={mjesto(z, i)} {...(i === 0 && { 'data-glavni': '' })}>
                  <Prozor x={prozori[r[1]]} i={i} na={otvori} ulaz={!dirano} lijeno={z === 'c' || z === 'd' || !r[2]}
                    velik={i === 0 ? '(min-width: 1100px) 280px, 62vw' : ''} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="uvod">
          <h1>Zavirite u nekretnine u Brčkom.</h1>
          <p>{poc.ukupno} stanova, kuća, zemljišta i poslovnih prostora. Za kupce je naša usluga besplatna.</p>
        </div>
        <form className="prizemlje" onSubmit={(e) => { e.preventDefault(); idi('ponuda') }}>
          <Izbor ime="Šta tražite" stavke={VRSTE.slice(0, 5)} v={f.v} na={(v) => na({ v })} />
          <Izbor ime="Kupovina ili najam" stavke={[['prodaja', 'Kupovina'], ['najam', 'Najam']]} v={f.a} na={(a) => na({ a, c: null })} />
          <Klizac f={f} na={na} id="do-gore" />
          <button className="dugme" type="submit"><span aria-live="polite">{n ? `Pogledaj ${kolicina(n, f.v)}` : 'Trenutno nema takvih'}</span></button>
        </form>
      </section>
      <Scena koji={koji} r={scena} otvori={otvori} />
    </div></div>
  )
}

function Podaci({ x, otvori }) {
  const ag = AGENTICE.find((y) => y.k === x.g)
  return (
    <div className="opis">
      <h2>{x.n.replace(', 123\u00a0m²', '')}</h2>
      <p className="cijena">{cijena(x)}</p>
      <p>{[mjere(x), poKvadratu(x)].filter(Boolean).join('. ')}.</p>
      {ag && <p>Vodi {ag.ime}{x.e && `, Emporium ID ${x.e}`}.</p>}
      <button type="button" className="dugme ljub" onClick={() => otvori(x)}>Otvori oglas</button>
    </div>
  )
}

// Tri izdvojene u istom velikom prozoru: roletna se spusti, nekretnina se zamijeni, roletna se digne.
function Scena({ koji, r, otvori }) {
  const [x, setX] = useState(0)
  const [zat, setZat] = useState(false)
  useEffect(() => {
    if (koji === x) { setZat(false); return }
    setZat(true)
    const t = setTimeout(() => { setX(koji); setZat(false) }, 430)
    return () => clearTimeout(t)
  }, [koji, x])
  const o = poc.izdvojene[x]
  return (
    <section className="scena" ref={r} aria-label="Izdvojene nekretnine">
      <div key={o.id} className={`tekst${zat ? ' ide' : ''}`}><Podaci x={o} otvori={otvori} /></div>
      <Prozor cls="veliki" x={zat ? null : o} velik="56vw" lijeno na={otvori} />
    </section>
  )
}

// Telefon i smanjeni pokreti: tri velika prozora jedan za drugim.
export function Troje({ otvori }) {
  return (
    <section className="troje" aria-label="Izdvojene nekretnine">
      {poc.izdvojene.map((x) => <Jedan key={x.id} x={x} otvori={otvori} />)}
    </section>
  )
}
function Jedan({ x, otvori }) {
  const [ref, v] = useVidljiv(0.4)
  return (
    <div ref={ref} className="jedan">
      <Prozor cls="veliki" x={v ? x : null} velik="(min-width: 700px) 33vw, 100vw" lijeno na={otvori} />
      <Podaci x={x} otvori={otvori} />
    </div>
  )
}

export function Zaglavlje({ idi, na }) {
  const [men, setMen] = useState(false)
  const [skr, setSkr] = useState(false)
  useEffect(() => {
    const s = () => setSkr(scrollY > 60)
    s(); addEventListener('scroll', s, { passive: true })
    return () => removeEventListener('scroll', s)
  }, [])
  useEffect(() => {
    if (!men) return
    const e = (d) => d.key === 'Escape' && setMen(false)
    addEventListener('keydown', e)
    return () => removeEventListener('keydown', e)
  }, [men])
  const L = [['Prodaja', 'ponuda', 'prodaja'], ['Izdavanje', 'ponuda', 'najam'], ['Prodajete?', 'prodajete'], ['Agentice', 'agentice'], ['Kontakt', 'kontakt']]
  return (
    <header className={`zaglavlje${skr || men ? ' tamno' : ''}${men ? ' otvoren' : ''}`}>
      <a className="logo" href="#vrh" onClick={(e) => { e.preventDefault(); setMen(false); idi('vrh') }}><img src="/demo-emporium/logo-svijetao.svg" alt="Emporium Nekretnine, na vrh" width="400" height="207" /></a>
      <nav id="meni" aria-label="Glavni meni">
        {L.map(([t, k, a]) => <a key={t} href={`#${k}`} onClick={(e) => { e.preventDefault(); setMen(false); if (a) na({ a, c: null }); idi(k) }}>{t}</a>)}
      </nav>
      <a className="zovi" href={`tel:${TEL}`} aria-label={`Nazovite ${TEL_T}`}><span className="sir">{TEL_T}</span><span className="uz">Nazovite</span></a>
      <button type="button" className="men" aria-expanded={men} aria-controls="meni" onClick={() => setMen(!men)}>
        <span className="sr">{men ? 'Zatvori meni' : 'Otvori meni'}</span><i /><i />
      </button>
    </header>
  )
}
