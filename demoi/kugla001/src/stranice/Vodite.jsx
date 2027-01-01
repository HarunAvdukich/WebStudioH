// Kako trgovina vodi shop: proba dodavanja artikla kao u WordPressu i kugla koja ga odmah pokaže.
import { useCallback, useMemo, useRef, useState } from 'react'
import Scena from '../Scena.jsx'
import { Strelica, Veza } from '../dijelovi.jsx'
import { BAZA, WP, artikala, bojaOdjela, dodajMoj, obrisiMoje, useKatalog } from '../podaci.js'
import { zrake } from '../stanje.jsx'

const PROBNE = ['i-67132825', 'i-70989126', 'i-59819715']
// Slika se smanji na 480 px prije čuvanja, kao što bi je smanjio i WordPress.
const smanji = (f) => new Promise((ok, ne) => { const i = new Image(), u = URL.createObjectURL(f); i.onload = () => { const c = document.createElement('canvas'), m = Math.min(i.width, i.height); c.width = c.height = 480; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 480, 480); g.drawImage(i, (i.width - m) / 2, (i.height - m) / 2, m, m, 0, 0, 480, 480); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .82)) }; i.onerror = () => { URL.revokeObjectURL(u); ne() }; i.src = u })

export default function Vodite() {
  const k = useKatalog(), ku = useRef(null), [sl, setSl] = useState(''), [g, setG] = useState('kuca'), [gr, setGr] = useState(''), [zadnji, setZadnji] = useState(null), [wp, setWp] = useState(WP)
  const l = useMemo(() => (k ? k.artikli.filter((a) => a.k >= 0 && !a.moj).sort((a, b) => a.k - b.k) : []), [k]), moji = k ? k.artikli.filter((a) => a.moj) : []
  // Novi artikal dobije svako dvanaesto ogledalce, da se vidi i dok se kugla okreće.
  const nosi = useCallback((i) => (moji.length && i % 12 === 5 ? moji[(i / 12 | 0) % moji.length].k : l[(i * 7) % l.length]?.k ?? -1), [l, moji.map((m) => m.k + ':' + m.id).join()])
  const izaberi = async (f) => { if (!f) return; if (!/^image\//.test(f.type)) { setGr('Izaberite sliku (JPG ili PNG).'); return } try { setSl(await smanji(f)); setGr('') } catch { setGr('Ova slika se ne može otvoriti. Probajte drugu.') } }
  const objavi = (e) => {
    e.preventDefault(); const f = new FormData(e.currentTarget), n = f.get('n').trim(), c = Number(String(f.get('c')).replace(',', '.'))
    if (!n) return setGr('Upišite naziv artikla.'); if (!(c > 0)) return setGr('Upišite cijenu, npr. 12,50.'); if (!sl) return setGr('Dodajte sliku ili uzmite jednu od naših.')
    setGr(''); const a = dodajMoj({ n, c: Math.round(c * 100) / 100, g, sl }), i = new Image()
    if (innerWidth <= 860) window.scrollTo({ top: 0, behavior: 'smooth' })
    i.onload = () => { ku.current?.dodajSliku(a.k, i); ku.current?.gurni(3); const b = document.querySelector('.hvat')?.getBoundingClientRect(); b && zrake(b.left + b.width / 2, b.top + b.height / 2, bojaOdjela(g), 30) }; i.src = sl
    setZadnji(a); e.currentTarget.reset(); setSl('')
  }
  const probaj = (e) => { e.preventDefault(); const u = wp.trim().replace(/\/+$/, ''); location.href = BAZA + 'kako-se-vodi' + (u ? '?wp=' + encodeURIComponent(/^https?:/.test(u) ? u : 'https://' + u) : '') }
  return (
    <div className="str vod" style={{ '--gel': 'var(--tehnika)' }}>
      <section className="scena vs" style={{ '--gel': 'var(--tehnika)' }}><div className="lijevo"><h1>Vi dodate artikal, a kugla ga odmah pokaže.</h1><p className="uvod">Artikle, cijene i narudžbe vodite u WordPressu. Probajte ovdje kako to izgleda.</p>
        <form className="wp" onSubmit={objavi} noValidate><div className="wpt"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.800" /><path d="M5.500 8.500h3l3 8.500M9.500 8.500h5l3 8.500 1.500-5" fill="none" stroke="currentColor" strokeWidth="1.800" /></svg>Novi proizvod</div>
          <div className="wpp"><label className="naz">Naziv<input name="n" maxLength="60" placeholder="npr. Termos boca 500 ml" /></label><label>Cijena, KM<input name="c" inputMode="decimal" placeholder="12,50" /></label>
            <label className="odjl">Odjel<select value={g} onChange={(e) => setG(e.target.value)}>{(k?.odjeli || []).map((o) => <option key={o.s} value={o.s}>{o.n}</option>)}</select></label>
            <div className="sli"><span id="sl-n">Slika</span><div role="group" aria-labelledby="sl-n"><label className="dod" style={sl ? { backgroundImage: `url("${sl}")` } : undefined}><input type="file" accept="image/*" onChange={(e) => izaberi(e.target.files[0])} />{sl ? <span className="citac">Promijeni sliku</span> : 'Dodaj svoju'}</label>{PROBNE.map((p, i) => { const src = `${BAZA}slike/${p}.webp`; return <button key={p} type="button" aria-label={`Probna slika ${i + 1}`} aria-pressed={sl === src} style={{ backgroundImage: `url(${src})` }} onClick={() => { setSl(src); setGr('') }} /> })}</div></div></div>
          {gr && <p className="grs" role="alert">{gr}</p>}<div className="wpd"><button type="submit">Objavi</button>{zadnji ? <p role="status">Objavljeno. <Veza to={`/artikal/${zadnji.s}`}>Vidi u shopu</Veza></p> : <p>Ostaje samo na vašem uređaju.</p>}{moji.length > 0 && <button type="button" className="obr" onClick={() => { obrisiMoje(); setZadnji(null) }}>Obriši probne</button>}</div></form></div>
        <Scena boja="#62adff" nosi={nosi} naKuglu={(x) => { ku.current = x }} /></section>
      <section className="put"><h2 className="nas">Dva dijela koja rade svaki svoj posao.</h2><div className="tok"><div><h3>WordPress</h3><p>Ovdje unosite artikle, mijenjate cijene i primate narudžbe. Kupac ga nikad ne vidi.</p></div><Strelica /><div className="nas-d"><h3>Kugla</h3><p>Ono što kupac vidi. Uzima artikle iz WordPressa, a otvara se brzo jer nije njegova tema.</p></div></div></section>
      <section className="prenos"><div><h2>Artikli sa <span className="skupa">PIK-a</span> su već spremni.</h2><p>U ovoj skici je {k ? artikala(k.meta.ukupno) : '570 artikala'} sa vašeg PIK-a, sa nazivom, cijenom, odjelom i slikom. U WordPress ulaze kao jedna tabela.</p><a className="dug" href={`${BAZA}podaci/kugla001-woocommerce.csv`} download>Preuzmi tabelu</a></div>
        <form onSubmit={probaj}><h2>Već imate WooCommerce?</h2><p>Upišite adresu i ova kugla će pokazati vaše artikle.</p><label className="citac" htmlFor="wp-a">Adresa WordPressa</label><div className="wpa"><input id="wp-a" value={wp} onChange={(e) => setWp(e.target.value)} placeholder="https://vasa-prodavnica.ba" inputMode="url" autoComplete="url" /><button className="dug" type="submit">Probaj</button></div><p className="sit">Veza je napisana po uputama WooCommercea. Isprobana je na probnom serveru, a na živom WordPressu još nije, to je prvi korak kad krene izrada.</p></form></section>
    </div>
  )
}
