import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { BOJE, KORACI, artikala, bojaOdjela, broj, najmanje, slika, useKatalog } from './podaci.js'
import { useIdi, useStanje } from './stanje.jsx'

const I = (d) => function Ikona() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg> }
export const Plus = I('M12 5v14M5 12h14'), Minus = I('M5 12h14'), X = I('M6 6l12 12M18 6 6 18'), Lupa = I('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4'), Krug = I('M20 12a8 8 0 1 1-2.600-5.900M20 3v4h-4'), Strelica = I('M5 12h14M13 6l6 6-6 6'), Kvaka = I('M5 12.500 10 17.500 19 7')

export const Cij = ({ c, klasa = '' }) => <span className={`cij ${klasa}`}>{broj(c)}<small>KM</small></span>

// Znak je kugla. U korpi se ogledalca boje bojom odjela čiji je artikal ušao.
const OGL = ['M14 4.500h5v4.600h-6.600z', 'M21 4.500h5l1.600 4.600H21z', 'M5.600 11h5.500l-1.300 5.400H3.600z', 'M12.900 11H19v5.400h-7.400z', 'M21 11h6.100l1.300 5.400H21z', 'M28.900 11h5.500l2 5.400h-6.200z', 'M2.900 18.400h6.600v5.200H3.300z', 'M11.400 18.400H19v5.200h-7.300z', 'M21 18.400h7.600v5.200H21z', 'M30.500 18.400h6.600l-.4 5.200h-6.200z', 'M4 25.600h5.900l1.500 5.200H6.900z', 'M11.700 25.600H19v5.200h-5.800z', 'M21 25.600h7.400L27 30.800h-6z', 'M30.200 25.600H36l-2.900 5.200h-4.600z', 'M13.200 32.600H19v4.200c-2-.1-3.900-.7-5.800-1.800z', 'M21 32.600h5.800v2.400c-1.800 1.100-3.800 1.700-5.800 1.800z']
const RED = [8, 7, 4, 11, 3, 12, 9, 6, 5, 10, 13, 2, 1, 14, 0, 15]
export function Znak({ boje = null }) {
  const b = {}; if (boje) boje.slice(0, 16).forEach((x, i) => { b[RED[i]] = x }); else { b[8] = b[11] = 'var(--sve)' }
  return <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#1c1022" />{OGL.map((d, i) => <path key={i} d={d} style={{ fill: b[i] || '#fff', transition: 'fill .5s' }} />)}</svg>
}

// Link sa prelazom; običan klik ide kroz prelaz, a srednji klik i Ctrl rade kao i uvijek.
export function Veza({ to, slikaOd, onClick, ...r }) {
  const idi = useIdi()
  return <Link to={to} {...r} onClick={(e) => { onClick && onClick(e); if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); idi(to, slikaOd ? e.currentTarget.closest('.ogl, .izbor')?.querySelector('.sl img') : null) }} />
}

export function Zaglavlje() {
  const { stavke, broj: n, setOtvorena, udar, rekao } = useStanje(), { pathname } = useLocation(), idi = useIdi(), [sp, setSp] = useSearchParams()
  const ref = useRef(null), [q, setQ] = useState(''), naPocetnoj = pathname === '/'
  const uShopu = pathname === '/prodavnica', upit = uShopu ? sp.get('q') || '' : ''
  useEffect(() => { setQ(upit) }, [upit, pathname])
  useEffect(() => { if (udar) ref.current?.querySelector('svg')?.animate([{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(240deg) scale(1.28)', offset: .4 }, { transform: 'rotate(360deg) scale(1)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }) }, [udar])
  const trazi = (e) => { e.preventDefault(); if (!uShopu) idi('/prodavnica' + (q.trim() ? '?q=' + encodeURIComponent(q.trim()) : '')) }
  return (
    <header className={'zag' + (naPocetnoj ? '' : ' cvrsto')}>
      <Veza className="znak" to="/"><Znak />Kugla001</Veza>
      <nav aria-label="Glavni meni"><Veza to="/prodavnica" aria-current={uShopu ? 'page' : undefined}>Prodavnica</Veza><Veza to="/zid" aria-current={pathname === '/zid' ? 'page' : undefined}>Tapete za zid</Veza><Veza to="/kako-se-vodi" aria-current={pathname === '/kako-se-vodi' ? 'page' : undefined}>Kako se vodi</Veza></nav>
      <form className="trazi" role="search" onSubmit={trazi}><Lupa /><label className="citac" htmlFor="trazi">Traži artikal</label><input id="trazi" type="search" placeholder="Šta vam treba?" value={q} onChange={(e) => { setQ(e.target.value); if (uShopu) setSp((s) => { const n = new URLSearchParams(s); e.target.value ? n.set('q', e.target.value) : n.delete('q'); return n }, { replace: true }) }} enterKeyHint="search" /></form>
      <Veza className="lupa" to="/prodavnica#trazi" aria-label="Traži artikal"><Lupa /></Veza>
      <button className="korpica" ref={ref} type="button" onClick={() => setOtvorena(true)} aria-label={n ? `Korpa, ${artikala(n)}` : 'Korpa, prazna'}><Znak boje={stavke.map((s) => bojaOdjela(s.g))} /><b key={n}>{n}</b></button>
      <p className={'rekao' + (rekao ? ' ima' : '')} role="status">{rekao}</p>
    </header>
  )
}

export function Kartica({ a, lijeno = true, red = 0 }) {
  const { dodaj } = useStanje(), min = najmanje(a), ref = useRef(null)
  return (
    <li className="ogl" ref={ref} style={{ '--n': red }}>
      <span className="sl"><img src={slika(a.sl[0])} alt="" width="480" height="480" loading={lijeno ? 'lazy' : 'eager'} decoding="async" /></span>
      {a.moj ? <span className="oz">Novo</span> : a.p ? <span className="oz">Polovno</span> : min > 1 ? <span className="oz">od {min} komada</span> : null}
      <Veza className="nz" to={`/artikal/${a.s}`} slikaOd>{a.n}</Veza>
      <span className="dn"><Cij c={a.c} /><button className="plus" type="button" aria-label={`Dodaj u korpu: ${a.n}`} onClick={() => dodaj(a, { kol: min, od: ref.current.querySelector('.sl'), src: slika(a.sl[0]), boja: bojaOdjela(a.g) })}><Plus /></button></span>
    </li>
  )
}

// Klizač "Imam 30 KM": broj se odmotava kao na brojčaniku.
// U prodavnici granica važi tek kad je kupac sam postavi.
export function Novac({ koliko, id = 'novac', tekBiran = false }) {
  const { korak: kk, budzet, biran } = useStanje(), korak = tekBiran && !biran ? KORACI.length - 1 : kk, imam = KORACI[korak], z = imam > 9000
  return (
    <div className="novac"><label htmlFor={id}>Imam <output key={korak} className={'odm' + (z ? ' sirok' : '')}>{z ? 'koliko treba' : `${imam} KM`}</output>{koliko != null && <span className="staje">{artikala(koliko)}</span>}</label>
      <input id={id} type="range" min="0" max={KORACI.length - 1} step="1" value={korak} onChange={(e) => budzet(+e.target.value)} aria-valuetext={z ? 'bez granice' : `do ${imam} KM`} style={{ '--p': 4 + (korak / (KORACI.length - 1)) * 92 + '%' }} /></div>
  )
}

export function Folije({ g, biraj, br = null }) {
  const k = useKatalog()
  return (
    <div className="folije" role="group" aria-label="Odjel">{[{ s: '', n: 'Sve' }, ...(k?.odjeli || [])].map((o) => (
      <button key={o.s} type="button" aria-pressed={g === o.s} style={{ '--b': o.s ? bojaOdjela(o.s) : '#fff' }} onClick={() => biraj(o.s)}>{o.n}{br && <span className="brj">{br[o.s] ?? 0}</span>}</button>
    ))}</div>
  )
}

export function Podnozje() {
  const k = useKatalog(), o = k?.odjeli || [], pola = Math.ceil(o.length / 2)
  const Lista = ({ l }) => <ul>{l.map((x) => <li key={x.s}><Veza to={`/prodavnica?odjel=${x.s}`}>{x.n}</Veza></li>)}</ul>
  return (
    <footer className="pod"><div className="mr">
      <div><Veza className="znak" to="/"><Znak />Kugla001</Veza><p className="opis">Kućne potrepštine, tapete i sitnice koje stalno zatrebaju. Srebrenik.</p></div>
      <div><h3>Odjeli</h3><Lista l={o.slice(0, pola)} /></div><div><h3 aria-hidden="true">&nbsp;</h3><Lista l={o.slice(pola)} /></div>
      <div><h3>Javite se</h3><ul><li>[TELEFON]</li><li>[VIBER I WHATSAPP]</li><li>Pon do sub 7 do 22 h</li><li>Nedjelja 8 do 22 h</li></ul></div>
    </div><div className="dna"><span>Kugla001, Srebrenik</span><Veza to="/kako-se-vodi">Kako se vodi ovaj shop</Veza><span>Skica web shopa, izradio <a href="https://hunar.ba">Hunar</a></span></div></footer>
  )
}

export function Korpa() {
  const { stavke, kolicina, otvorena, setOtvorena, ukupno, imam, biran, dostava } = useStanje(), ref = useRef(null), { pathname } = useLocation(), k = useKatalog()
  useEffect(() => { const d = ref.current; if (otvorena && !d.open) d.showModal(); if (!otvorena && d.open) d.close() }, [otvorena])
  useEffect(() => { setOtvorena(false) }, [pathname, setOtvorena])
  const ostaje = Math.round((imam - ukupno) * 100) / 100
  return (
    <dialog className="korpa" ref={ref} aria-label="Korpa" onClose={() => setOtvorena(false)} onClick={(e) => { if (e.target === ref.current) setOtvorena(false) }}>
      <div className="un"><header><h2>Korpa</h2><button type="button" className="zatv" aria-label="Zatvori korpu" onClick={() => setOtvorena(false)}><X /></button></header>
        {!stavke.length ? <div className="prazna"><Znak boje={[]} /><p>Kugla je još prazna. Svaki artikal koji dodate oboji jedno ogledalce.</p><Veza className="dug" to="/prodavnica" onClick={() => setOtvorena(false)}>Vidi artikle</Veza></div> : <>
          <ul className="stavke">{stavke.map((s) => { const a = k?.poId.get(s.id), min = najmanje(a || s), src = slika(s.sl || a?.sl[0]); return (
            <li key={s.kljuc} style={{ '--b': bojaOdjela(s.g) }}><img src={src} alt="" width="76" height="76" /><div><Veza to={`/artikal/${s.s}`}>{s.n}</Veza>{s.v && <span className="var">{s.v}</span>}
              <div className="kol"><button type="button" aria-label={s.kol <= min ? `Ukloni ${s.n}` : 'Manje'} onClick={() => kolicina(s.kljuc, s.kol <= min ? 0 : s.kol - 1)}>{s.kol <= min ? <X /> : <Minus />}</button><output>{s.kol}</output><button type="button" aria-label="Više" onClick={() => kolicina(s.kljuc, s.kol + 1)}><Plus /></button></div></div><Cij c={Math.round(s.c * s.kol * 100) / 100} /></li>) })}</ul>
          <footer>{biran && imam < 9000 && <p className={'ost' + (ostaje < 0 ? ' preko' : '')}>{ostaje >= 0 ? <>Od {imam} KM ostaje vam <b>{broj(ostaje)} KM</b>.</> : <>Ovo je <b>{broj(-ostaje)} KM</b> preko vaših {imam} KM.</>}<i style={{ '--d': Math.min(1, ukupno / imam) }} /></p>}
            <p className="uk"><span>Ukupno</span><Cij c={ukupno} /></p><p className="sit">Plus dostava poštom, {dostava}.</p><Veza className="dug" to="/narudzba">Naruči <Strelica /></Veza></footer></>}
      </div>
    </dialog>
  )
}
export { BOJE }
