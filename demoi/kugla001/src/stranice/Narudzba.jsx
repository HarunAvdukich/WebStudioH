import { useCallback, useEffect, useMemo, useState } from 'react'
import Scena from '../Scena.jsx'
import { Cij, Veza } from '../dijelovi.jsx'
import { slika, useKatalog } from '../podaci.js'
import { useIdi, useStanje, zrake } from '../stanje.jsx'

const POLJA = [['ime', 'Ime i prezime', { autoComplete: 'name' }], ['telefon', 'Telefon', { autoComplete: 'tel', type: 'tel', inputMode: 'tel' }], ['adresa', 'Ulica i broj', { autoComplete: 'street-address' }], ['grad', 'Mjesto i poštanski broj', { autoComplete: 'address-level2' }]]
export function Narudzba() {
  const { stavke, ukupno, isprazni, dostava } = useStanje(), idi = useIdi(), [g, setG] = useState({}), k = useKatalog()
  if (!stavke.length) return <div className="poruka"><h1>Nema šta naručiti.</h1><p>Korpa je prazna. Zavrtite kuglu ili pogledajte prodavnicu.</p><div className="red"><Veza className="dug" to="/prodavnica">Vidi artikle</Veza></div></div>
  const posalji = (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)), x = {}
    if (f.ime.trim().length < 3) x.ime = 'Upišite ime i prezime, da kurir zna koga traži.'
    if (f.telefon.replace(/\D/g, '').length < 8) x.telefon = 'Upišite broj telefona na koji vas kurir može dobiti.'
    if (!f.adresa.trim()) x.adresa = 'Upišite ulicu i broj.'
    if (!f.grad.trim()) x.grad = 'Upišite mjesto.'
    setG(x); const prvo = Object.keys(x)[0]; if (prvo) { e.currentTarget.elements[prvo].focus(); return }
    sessionStorage.setItem('kugla001-hvala', JSON.stringify({ ime: f.ime.trim().split(' ')[0], k: stavke.map((s) => s.k), br: stavke.length, ukupno })); idi('/hvala'); setTimeout(isprazni, 60)
  }
  return (
    <div className="str nar"><h1>Gdje da pošaljemo?</h1><div className="dvije">
      <form onSubmit={posalji} noValidate>{POLJA.map(([i, n, o]) => <label key={i} className={'polje' + (g[i] ? ' gr' : '')}>{n}<input name={i} {...o} aria-invalid={!!g[i]} aria-describedby={g[i] ? 'g-' + i : undefined} onInput={() => g[i] && setG((x) => ({ ...x, [i]: '' }))} />{g[i] && <span id={'g-' + i}>{g[i]}</span>}</label>)}
        <label className="polje">Napomena, ako treba<textarea name="napomena" rows="3" /></label><button className="dug" type="submit">Pošalji narudžbu</button><p className="sit">Ovo je skica: narudžba se nigdje ne šalje i podaci ostaju na vašem uređaju.</p></form>
      <aside><h2>U paketu</h2><ul>{stavke.map((s) => { const a = k?.poId.get(s.id); return <li key={s.kljuc}><img src={slika(s.sl || a?.sl[0])} alt="" width="60" height="60" /><span>{s.n}<small>{s.kol} kom{s.v ? `, ${s.v}` : ''}</small></span><Cij c={Math.round(s.c * s.kol * 100) / 100} /></li> })}</ul><p className="uk"><span>Ukupno</span><Cij c={ukupno} /></p><p className="sit">Plus dostava poštom, {dostava}.</p></aside></div></div>
  )
}

// Poslije narudžbe kugla nosi samo ono što je kupac naručio.
export function Hvala() {
  const d = useMemo(() => { try { return JSON.parse(sessionStorage.getItem('kugla001-hvala')) } catch { return null } }, [])
  const ks = (d?.k || []).filter((x) => x >= 0), nosi = useCallback((i) => (ks.length ? ks[i % ks.length] : -1), [d])
  useEffect(() => { if (!d) return; const t = [350, 900, 1500].map((ms, i) => setTimeout(() => { const b = document.querySelector('.hvat')?.getBoundingClientRect(); b && zrake(b.left + b.width * (.3 + i * .2), b.top + b.height * .4, ['#ff86b5', '#2fcbc0', '#62adff'][i], 26) }, ms)); return () => t.forEach(clearTimeout) }, [d])
  return <section className="scena hv" style={{ '--gel': 'var(--zidovi)' }}><div className="rijec"><h1>{d ? `Hvala, ${d.ime}. Kugla je vaša.` : 'Hvala.'}</h1><p className="uvod">{d ? 'Na njoj je sada samo ono što ste naručili. U pravoj prodavnici bismo vas sada nazvali da potvrdimo, pa paket predali pošti.' : 'Ovdje stigne potvrda kad pošaljete narudžbu.'}</p><div className="red"><Veza className="dug" to="/">Nazad na početnu</Veza></div></div><Scena boja="#7bd65a" nosi={nosi} bezKartice naKuglu={(x) => setTimeout(() => x.gurni(5), 300)} opis="Kugla sa artiklima iz vaše narudžbe" /></section>
}
