// Stranica za agenciju: /demo-emporium/asistent. Šta su posjetioci pitali asistenta i odgovori koje je agencija upisala.
// Ulaz je ključ iz linka; skripta u glavi index.html ga skloni iz adrese i zapamti na uređaju prije nego što se išta drugo učita.
// Dok se na nešto ne zna odgovor, stoji u "Bez odgovora". Upisan odgovor asistent daje od riječi do riječi.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ucitajKatalog } from './podaci'
import { OSNOVA, linkNekretnine } from './put'
import { kratko } from './rijeci'
import { nadjiNauceno, slicnost } from '../asistent/znanje.mjs'
import './agencija.css'

const KLJUC = 'emporium-agencija'
const kljuc = () => { try { return localStorage.getItem(KLJUC) || '' } catch { return '' } }
async function zovi(tijelo, dana, keepalive) {
  const r = await fetch(`/api/emporium-znanje${tijelo ? '' : `?dana=${dana}`}`, { method: tijelo ? 'POST' : 'GET', headers: { authorization: `Bearer ${kljuc()}`, ...(tijelo ? { 'content-type': 'application/json' } : {}) }, body: tijelo && JSON.stringify(tijelo), keepalive, signal: AbortSignal.timeout(20000) })
  if (!r.ok) throw new Error(String(r.status))
  return r.json()
}
const puta = (n) => (n % 10 === 1 && n % 100 !== 11 ? `${n} put` : `${n} puta`)
const pitanja = (n) => (n % 10 === 1 && n % 100 !== 11 ? `${n} pitanje` : `${n} pitanja`)
const sat = new Intl.DateTimeFormat('bs', { timeZone: 'Europe/Sarajevo', hour: '2-digit', minute: '2-digit', hour12: false }), danF = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Sarajevo' })
function kada(t) {
  const d = new Date(t), dan = danF.format(d), [, m, x] = dan.split('-')
  const n = Math.round((Date.parse(danF.format(new Date())) - Date.parse(dan)) / 864e5)
  return `${n === 0 ? 'danas' : n === 1 ? 'juče' : `${+x}. ${+m}.`} u ${sat.format(d)}`
}
// Isto pitanje napisano drugačije stoji jednom, sa brojem ponavljanja: pretrage sa istim uslovima, a ostala po riječima i na istom oglasu.
function spoji(l) {
  const g = []
  for (const z of l) {
    const u = JSON.stringify(z.u), s = g.find((q) => q.s === z.s && (z.u ? JSON.stringify(q.u) === u : !q.u && q.og === z.og && slicnost(q.p, z.p) >= 0.5))
    if (s) { s.svi.push(z); if (!s.oblici.some((p) => p.toLowerCase() === z.p.toLowerCase())) s.oblici.push(z.p) } else g.push({ ...z, svi: [z], oblici: [z.p] })
  }
  return g
}
const VRSTE = { stan: 'stan', kuca: 'kuća', zemljiste: 'zemljište', poslovni: 'poslovni prostor', garaza: 'garaža' }
const najcesce = (l, f, n) => Object.entries(l.reduce((z, q) => { const k = f(q); if (k) z[k] = (z[k] || 0) + 1; return z }, {})).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, b]) => `${k} (${b})`).join(', ')

// Ponuđeni su samo oblici pitanja. Odgovor uvijek upisuje i odobrava agencija.
const UZORCI = {
  Obilazak: ['Mogu li pogledati nekretninu vikendom?', 'Organizujete li obilaske vikendom?'],
  Dokumentacija: ['Šta trebam pripremiti za prodaju stana?', 'Koji dokumenti mi trebaju za prodaju stana?'],
  Najam: ['Koliki je depozit za ovaj stan?', 'Koliko treba ostaviti za polog?'],
  Ljubimci: ['Jesu li dozvoljeni kućni ljubimci?', 'Mogu li useliti sa psom ili mačkom?'],
}

function Obrazac({ pocetno, kat, savjet, na, zatvori }) {
  const [p, setP] = useState(pocetno.pitanja.join('\n')), [o, setO] = useState(pocetno.odgovor || '')
  const [jedan, setJedan] = useState(!!pocetno.oglas), [broj, setBroj] = useState(pocetno.oglas ? String(pocetno.oglas) : '')
  const [g, setG] = useState({}), [salje, setSalje] = useState(false), prvo = useRef(null), id = pocetno.id || pocetno.kljuc || 'novo'
  useEffect(() => { prvo.current?.focus({ preventScroll: true }); prvo.current?.closest('form').scrollIntoView({ block: 'nearest' }) }, [])
  const nadji = (t) => kat?.find((x) => String(x.id) === t || x.e?.toLowerCase() === t.toLowerCase()), oglas = jedan ? nadji(broj.trim()) : null
  const posalji = async (e) => {
    e.preventDefault()
    const l = p.split('\n').map((q) => q.trim()).filter(Boolean)
    const n = { ...(l.length ? {} : { p: 'Upišite pitanje.' }), ...(o.trim().length > 1 ? {} : { o: 'Upišite odgovor.' }), ...(jedan && !oglas ? { broj: 'Nema oglasa sa tim brojem. Broj piše na stranici nekretnine.' } : {}) }
    setG(n)
    if (Object.keys(n).length) { e.target.querySelector(`#${n.p ? 'p' : n.o ? 'o' : 'b'}-${id}`)?.focus(); return }
    setSalje(true)
    try { await na({ id: pocetno.id, pitanja: l, odgovor: o.trim(), oglas: oglas?.id || null }) } catch (x) { setG({ sve: x.message === '409' ? 'Upisano je najviše odgovora koliko stane. Obrišite neki koji više ne treba.' : 'Odgovor nije sačuvan. Provjerite internet, pa pokušajte ponovo.' }); setSalje(false) }
  }
  const opis = (k) => (g[k] ? { 'aria-invalid': true, 'aria-describedby': `g${k}-${id}` } : {}), Gr = ({ k }) => (g[k] ? <span className="zna-gr" id={`g${k}-${id}`}>{g[k]}</span> : null)
  return (
    <form className="zna-obr" onSubmit={posalji} noValidate onKeyDown={(e) => { if (e.key === 'Escape') zatvori() }}>
      {id === 'novo' && !p && !o && (
        <div className="zna-uzorci">
          <b>Predlošci pitanja</b>
          <p>Odaberite temu, prilagodite pitanja i upišite tačan odgovor. Za najam i ljubimce izaberite oglas.</p>
          {Object.entries(UZORCI).map(([tema, pitanja]) => (
            <button key={tema} type="button" className="cip" onClick={() => {
              setP(pitanja.join('\n'))
              setJedan(tema === 'Najam' || tema === 'Ljubimci')
              setG({})
              prvo.current?.focus()
            }}>{tema}</button>
          ))}
        </div>
      )}
      {savjet && <p className="zna-sav">{savjet}</p>}
      <div className="zna-po"><label htmlFor={`p-${id}`}>Pitanje</label><textarea id={`p-${id}`} ref={pocetno.pitanja.length ? null : prvo} rows={Math.max(2, Math.min(5, pocetno.pitanja.length))} value={p} onChange={(e) => setP(e.target.value)} {...opis('p')} /><Gr k="p" /><small>Ako se isto pita na više načina, svaki način upišite u novi red.</small></div>
      <div className="zna-po"><label htmlFor={`o-${id}`}>Vaš odgovor</label><textarea id={`o-${id}`} ref={pocetno.pitanja.length ? prvo : null} rows={4} maxLength={800} value={o} onChange={(e) => setO(e.target.value)} {...opis('o')} /><Gr k="o" /><small>Posjetilac dobije tačno ovo, od riječi do riječi.</small></div>
      <fieldset><legend>Odgovor vrijedi</legend>
        <label className="zna-ra"><input type="radio" name={`v-${id}`} checked={!jedan} onChange={() => setJedan(false)} />svuda na sajtu</label>
        <label className="zna-ra"><input type="radio" name={`v-${id}`} checked={jedan} onChange={() => setJedan(true)} />samo za jedan oglas</label>
        {jedan && <div className="zna-po zna-br"><label htmlFor={`b-${id}`}>Broj oglasa</label><input id={`b-${id}`} inputMode="text" autoComplete="off" value={broj} placeholder="npr. 2855/EN" onChange={(e) => setBroj(e.target.value)} {...opis('broj')} /><Gr k="broj" />{oglas && <small>{kratko(oglas)}</small>}</div>}
      </fieldset>
      {g.sve && <p className="zna-gr" role="alert">{g.sve}</p>}
      <div className="zna-dug"><button className="dugme pun" disabled={salje}>{salje ? 'Čuvam' : 'Sačuvajte odgovor'}</button><button className="zna-t" type="button" onClick={zatvori}>Odustanite</button></div>
    </form>
  )
}

export default function Agencija() {
  const [st, setSt] = useState('ucitava'), [dana, setDana] = useState(30), [log, setLog] = useState([]), [zn, setZn] = useState([]), [kat, setKat] = useState(null)
  const [dio, setDio] = useState(null), [otvoren, setOtvoren] = useState(null), [vise, setVise] = useState(40), [poruka, setPoruka] = useState(null)
  const ceka = useRef(null), satP = useRef(0)
  const ucitaj = (n = dana) => {
    if (!kljuc()) return setSt('kljuc')
    setSt((s) => (s === 'ima' ? s : 'ucitava'))
    zovi(null, n).then((d) => { setLog(d.pitanja); setZn(d.znanje); setSt('ima') }, (e) => setSt(e.message === '401' ? 'kljuc' : 'greska'))
  }
  useEffect(() => { document.title = 'Pitanja sa sajta | Emporium Nekretnine'; ucitajKatalog().then(setKat, () => {}) }, [])
  useEffect(() => { ucitaj(dana) }, [dana])
  // Uklanjanje se pošalje tek kad prođe vrijeme za "Vratite" ili kad se stranica zatvori.
  const posaljiUklanjanje = (keepalive) => { const c = ceka.current; ceka.current = null; clearTimeout(satP.current); if (c) zovi({ radnja: 'ukloni', zapisi: c.map(({ id, dan }) => ({ id, dan })) }, 0, keepalive).catch(() => { setLog((l) => [...l, ...c].sort((a, b) => (a.t < b.t ? 1 : -1))); setPoruka({ t: 'Pitanje nije uklonjeno. Provjerite internet, pa pokušajte ponovo.' }) }) }
  useEffect(() => { const f = () => posaljiUklanjanje(true); addEventListener('pagehide', f); return () => { removeEventListener('pagehide', f); f() } }, [])
  const reci = (t, vrati, poslije) => { clearTimeout(satP.current); setPoruka({ t, vrati }); satP.current = setTimeout(() => { poslije?.(); setPoruka(null) }, 8000) }

  const { grupe, naZnano } = useMemo(() => {
    const zna = (z) => !!nadjiNauceno(zn, z.p, z.og, 0.6), g = spoji(log)
    return { naZnano: zna, grupe: { bez: g.filter((z) => z.s === 'ne_zna' && !zna(z)), nema: g.filter((z) => z.s === 'nema'), sva: g } }
  }, [log, zn])
  const sad = dio || (grupe.bez.length || !log.length ? 'bez' : 'sva'), l = sad === 'znanje' ? zn : grupe[sad]
  const trazeno = useMemo(() => { const t = log.filter((z) => z.u); return t.length < 3 ? null : { v: najcesce(t, (z) => VRSTE[z.u.v], 4), m: najcesce(t, (z) => z.u.mjesto, 4), n: t.filter((z) => z.u.a === 'najam').length, od: t.length } }, [log])
  const poOglasu = (id) => id && kat?.find((x) => x.id === id)

  const sacuvaj = async (d) => { const r = await zovi({ radnja: 'sacuvaj', ...d }); setZn(r.znanje); setOtvoren(null); reci('Sačuvano. Asistent od sada tako odgovara.') }
  const obrisi = async (o) => {
    try { setZn((await zovi({ radnja: 'obrisi', id: o.id })).znanje); reci('Odgovor je obrisan.', async () => { setPoruka(null); try { setZn((await zovi({ radnja: 'sacuvaj', ...o })).znanje) } catch { reci('Odgovor nije vraćen. Provjerite internet, pa ga upišite ponovo.') } }) } catch { reci('Odgovor nije obrisan. Provjerite internet, pa pokušajte ponovo.') }
  }
  const ukloni = (z) => {
    posaljiUklanjanje(); const id = new Set(z.svi.map((q) => q.id)), prije = log
    setLog(log.filter((q) => !id.has(q.id))); ceka.current = z.svi
    reci('Pitanje je uklonjeno.', () => { ceka.current = null; clearTimeout(satP.current); setLog(prije); setPoruka(null) }, () => posaljiUklanjanje())
  }

  const DIJELOVI = [['bez', 'Bez odgovora', grupe.bez.length], ['nema', 'Nije bilo u ponudi', grupe.nema.length], ['sva', 'Sva pitanja', grupe.sva.length], ['znanje', 'Upisani odgovori', zn.length]]
  const PRAZNO = { bez: ['Na sva pitanja ima odgovor', 'Kad asistent na nešto ne bude znao odgovoriti, pitanje se pojavi ovdje i možete upisati odgovor.'], nema: ['Sve što su tražili bilo je u ponudi', 'Ovdje stoji ono što su ljudi tražili, a niste imali.'], sva: ['Još nema pitanja', 'Čim neko pita asistenta na sajtu, pitanje se pojavi ovdje.'], znanje: ['Još nema upisanih odgovora', 'Upišite pitanje koje kupci često postavljaju i odgovor koji treba da dobiju.'] }

  return (
    <div className="zna">
      <header className="zna-gl"><img src={`${OSNOVA}/logo-svijetao.svg`} alt="Emporium Nekretnine" width="400" height="207" /><a href={`${OSNOVA}/`}>Otvorite sajt</a></header>
      <main id="sadrzaj">
        <h1>Pitanja sa sajta</h1>
        {st === 'kljuc' && <div className="zna-pr"><h2>Otvorite link koji ste dobili</h2><p>Ova stranica je samo za agenciju i radi samo preko posebnog linka. Ako ste ga izgubili, javite se onome ko Vam pravi sajt.</p></div>}
        {st === 'greska' && <div className="zna-pr" role="alert"><h2>Pitanja se nisu učitala</h2><p>Provjerite internet, pa pokušajte ponovo.</p><button className="dugme pun" type="button" onClick={() => ucitaj()}>Pokušajte ponovo</button></div>}
        {st === 'ucitava' && <div className="zna-cek" role="status"><span className="skriven">Učitavam pitanja</span><i /><i /><i /></div>}
        {st === 'ima' && <>
          <div className="zna-uv">
            <p>{log.length ? <>{pitanja(log.length)} posjetilaca u zadnjih {dana} dana. {grupe.bez.length ? <b>Na {grupe.bez.length} asistent nije znao odgovor.</b> : 'Na sva ima odgovor.'}</> : `U zadnjih ${dana} dana niko nije pitao asistenta.`}</p>
            <label>Prikažite <select value={dana} onChange={(e) => { setOtvoren(null); setDana(+e.target.value) }}><option value={7}>7 dana</option><option value={30}>30 dana</option><option value={90}>90 dana</option></select></label>
          </div>
          <div className="zna-di" role="group" aria-label="Šta prikazati">{DIJELOVI.map(([k, t, n]) => <button key={k} className="cip" type="button" aria-pressed={sad === k} onClick={() => { setDio(k); setOtvoren(null); setVise(40) }}>{t} <span>{n}</span></button>)}</div>
          {sad === 'sva' && trazeno && <dl className="zna-tr"><div><dt>Najviše traže</dt><dd>{trazeno.v || 'bez vrste'}</dd></div>{trazeno.m && <div><dt>Gdje</dt><dd>{trazeno.m}</dd></div>}<div><dt>Najam</dt><dd>{trazeno.n} od {trazeno.od} pretraga</dd></div></dl>}
          {sad === 'znanje' && (otvoren === 'novo' ? <div className="zna-novo"><Obrazac pocetno={{ pitanja: [] }} kat={kat} na={sacuvaj} zatvori={() => setOtvoren(null)} /></div> : <button className="dugme pun zna-dod" type="button" onClick={() => setOtvoren('novo')}>Dodajte pitanje i odgovor</button>)}
          {!l.length && otvoren !== 'novo' && <div className="zna-pr"><h2>{PRAZNO[sad][0]}</h2><p>{PRAZNO[sad][1]}</p></div>}
          <ul className="zna-li">
            {sad === 'znanje' ? zn.map((o) => (
              <li key={o.id}>
                <h2>{o.pitanja[0]}</h2>
                {o.pitanja.length > 1 && <p className="zna-me">Pita se i ovako: {o.pitanja.slice(1).join(' / ')}</p>}
                {o.oglas && <p className="zna-me">Samo za oglas: {poOglasu(o.oglas) ? <a href={linkNekretnine(poOglasu(o.oglas))}>{kratko(poOglasu(o.oglas))}</a> : `${o.oglas}, više nije u ponudi`}</p>}
                {otvoren === o.id ? <Obrazac pocetno={o} kat={kat} na={sacuvaj} zatvori={() => setOtvoren(null)} /> : <>
                  <p className="zna-od">{o.odgovor}</p>
                  <div className="zna-dug"><button className="dugme obris" type="button" onClick={() => setOtvoren(o.id)}>Izmijenite</button><button className="zna-t" type="button" onClick={() => obrisi(o)}>Obrišite</button></div>
                </>}
              </li>
            )) : l.slice(0, vise).map((z) => {
              const og = poOglasu(z.og), zna = naZnano(z), pretraga = z.u && z.s !== 'ne_zna'
              return (
                <li key={z.id}>
                  <h2>{z.p}</h2>
                  <p className="zna-me">{z.svi.length > 1 ? `Pitano ${puta(z.svi.length)}, zadnji put ` : 'Pitano '}{kada(z.t)}{og && <> na oglasu <a href={linkNekretnine(og)}>{kratko(og)}</a></>}{zna && z.s !== 'nauceno' && <b> Odgovor je upisan.</b>}</p>
                  {z.oblici.length > 1 && <p className="zna-me">I ovako: {z.oblici.slice(1, 5).join(' / ')}</p>}
                  {otvoren === z.id ? <Obrazac pocetno={{ kljuc: z.id, pitanja: z.oblici.slice(0, 12), oglas: z.u ? null : z.og }} kat={kat} na={sacuvaj} zatvori={() => setOtvoren(null)} savjet={pretraga && 'Na ovo asistent sam traži po ponudi. Ako upišete odgovor, na ovo pitanje će uvijek davati samo njega, bez oglasa.'} /> : <>
                    {!(sad === 'bez' && /^(Na to ne znam|To u oglasu ne)/.test(z.o)) && <p className="zna-od"><span>{z.s === 'nauceno' ? 'Vaš odgovor' : 'Asistent je odgovorio'}</span>{z.o}</p>}
                    <div className="zna-dug">{z.s !== 'nauceno' && !zna && <button className={`dugme ${sad === 'bez' ? 'pun' : 'obris'}`} type="button" onClick={() => setOtvoren(z.id)}>{sad === 'bez' ? 'Upišite odgovor' : 'Upišite drugi odgovor'}</button>}<button className="zna-t" type="button" onClick={() => ukloni(z)}>Uklonite pitanje</button></div>
                  </>}
                </li>
              )
            })}
          </ul>
          {sad !== 'znanje' && l.length > vise && <button className="dugme obris zna-jos" type="button" onClick={() => setVise(vise + 40)}>Prikažite još</button>}
          <p className="zna-dno">Pitanja se čuvaju 90 dana, a telefon i email posjetioca se brišu iz njih. <button className="zna-t" type="button" onClick={() => { try { localStorage.removeItem(KLJUC) } catch { /* nije ni bio */ } setSt('kljuc') }}>Odjavite ovaj uređaj</button></p>
        </>}
      </main>
      <div className="zna-po2" role="status">{poruka && <p>{poruka.t}{poruka.vrati && <button type="button" onClick={poruka.vrati}>Vratite</button>}</p>}</div>
    </div>
  )
}
