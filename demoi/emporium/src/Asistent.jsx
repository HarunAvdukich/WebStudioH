// AI asistent: dugme dolje desno i razgovor o ponudi. Isti je u oba izgleda (demoi/emporium-2 ga uvozi odavde), a boje i
// slova uzima iz njihovih promjenljivih. Pitanje ide funkciji /api/emporium-pitanje, a oglasi se crtaju iz kataloga,
// pa su cijena, površina i slika uvijek one iz ponude. Na telefonu je preko cijelog ekrana i dugme Nazad ga zatvara.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AGENTICE, TEL, TEL_T, wa } from './firma'
import { OSNOVA } from './put'
import { kratko, mjere } from './rijeci'
import { PREDLOSCI, NA_OGLASU } from '../asistent/predlosci.mjs'
import './asistent.css'

const telefon = () => matchMedia('(max-width:699.98px)').matches
const NAJDUZE = 300
const Znak = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const OBLAK = 'M3 10 12 3l9 7v9H10l-5 3v-3H3zM8 12h8M8 15h5', IKS = 'M6 6l12 12M18 6L6 18', GORE = 'M12 19V5M6 11l6-6 6 6', UREDI = 'M5 14 16 3l5 5-11 11-6 1zM13 6l5 5'

const recenica = (t) => (t ? `${t[0].toUpperCase()}${t.slice(1)}${/[.!?]$/.test(t) ? '' : /(^| )(li|jel|koliko|kolik[ao]|kada?|gdje|kako|kak[av]\S*|[sš]ta|ko|koj[aei]|za[sš]to|ima)( |$)/i.test(t) ? '?' : '.'}` : '')
const citaj = (k) => { try { const l = JSON.parse(sessionStorage.getItem(k)); return Array.isArray(l) ? l.slice(0, l.length - Number(!!l.at(-1)?.ja)) : [] } catch { return [] } }

// p: pitanje posjetioca, da ga agentica odmah vidi u poruci. nema: traženog nema u ponudi, pa se ostavlja želja.
function Kontakt({ k, x, p, nema }) {
  const a = AGENTICE.find((q) => q.k === k), tel = a?.tel || TEL
  const t = `Dobar dan${a ? ` ${a.k}` : ''}, ${nema && p ? `tražim: ${p} Javite mi ako imate ili dobijete nešto takvo.` : `${x ? `zanima me: ${kratko(x)}${x.e ? ` (ID ${x.e})` : ''}.` : 'imam pitanje.'}${p ? ` ${p}` : ''}`}`
  return (
    <div className="as-kon">
      <p>{a ? <>{a.ime}<span>{x && !nema ? 'vodi ovu nekretninu' : 'agentica'}</span></> : <>Emporium Nekretnine<span>Brčko</span></>}</p>
      <a className="as-d pun" href={`tel:${tel}`}>Nazovite {a?.telT || TEL_T}</a>
      <a className="as-d" href={wa(t, tel)} target="_blank" rel="noopener">WhatsApp</a>
    </div>
  )
}

// Agencija je dostupna i prije prvog pitanja. Na oglasu koristi podatke osobe koja ga vodi.
function Direktno({ x }) {
  const agentica = AGENTICE.find((q) => q.k === x?.g)
  const tel = agentica?.tel || TEL
  const poruka = x
    ? `Dobar dan, zanima me ${kratko(x)} (ID ${x.e || x.id}). Možemo li razgovarati?`
    : 'Dobar dan, želim razgovarati s agenticom za nekretnine.'
  return (
    <div className="as-direktno" role="group" aria-label="Razgovor s agenticom">
      <div className="as-tim" aria-hidden="true">
        {(agentica ? [agentica] : AGENTICE).map((osoba) => (
          <img key={osoba.k} src={`${OSNOVA}/tim/${osoba.slika}-mala.webp`} width="80" height="80" alt="" />
        ))}
      </div>
      <div>
        <strong>{agentica ? `Agentica ${agentica.ime}` : 'Razgovarajte s agenticom'}</strong>
        <div className="as-kanali">
          <a href={`tel:${tel}`} aria-label={`Nazovite ${agentica?.koga || 'agenticu'}, ${agentica?.telT || TEL_T}`}>
            <Znak d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C11 21 3 13 3 5q0-2 2-2Z" />Nazovite
          </a>
          <a href={wa(poruka, tel)} target="_blank" rel="noopener">
            <Znak d="M4 16a9 9 0 1 1 4 4l-6 2zM8 8c0 4 4 8 8 8M8 8l1 2m7 6-2-1" />WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

// v: šta se u dva izgleda razlikuje (OSNOVA, linkNekretnine, slika, cijena, ucitajKatalog). a: adresa, oglas: id otvorene nekretnine.
export default function Asistent({ a, oglas, v }) {
  const KLJUC = `${v.OSNOVA}-asistent`
  const [o, setO] = useState(() => telefon() && !!history.state?.asistent)
  const [p, setP] = useState(() => citaj(KLJUC))
  const [kat, setKat] = useState(null)
  const [unos, setUnos] = useState('')
  const [radi, setRadi] = useState(false)
  const d = useRef(null), dugme = useRef(null), naslov = useRef(null), polje = useRef(null), log = useRef(null), prosla = useRef(a)
  const bio = useRef(false)

  const otvori = () => {
    if (telefon()) history.pushState({ ...history.state, asistent: 1 }, '')
    setO(true)
  }
  const zatvori = () => (history.state?.asistent ? history.back() : setO(false))

  // Svaki izgled se sam otvori jednom u ovoj kartici, bez slanja pitanja.
  useLayoutEffect(() => {
    const kljuc = `${KLJUC}-prikazan`
    try {
      if (sessionStorage.getItem(kljuc)) return
      sessionStorage.setItem(kljuc, '1')
    } catch { /* bez spremišta ostaje otvoren samo pri ulasku u aplikaciju */ }
    if (!o && !history.state?.asistent && !document.querySelector('dialog[open]')) otvori()
  }, [])

  // Na telefonu je razgovor korak u historiji: Nazad ga zatvori, a Nazad sa nekretnine ga opet otvori.
  useEffect(() => {
    const f = () => { if (telefon()) setO(!!history.state?.asistent) }
    addEventListener('popstate', f)
    return () => removeEventListener('popstate', f)
  }, [])
  useEffect(() => {
    if (prosla.current === a) return
    prosla.current = a
    if (telefon()) setO(!!history.state?.asistent)
  }, [a])
  useEffect(() => { if (o && !kat && (oglas || p.length)) v.ucitajKatalog().then(setKat, () => {}) }, [o, kat, oglas, p.length])
  useEffect(() => { try { sessionStorage.setItem(KLJUC, JSON.stringify((p.at(-1)?.ja ? p.slice(0, -1) : p).slice(-20))) } catch { /* bez spremišta traje do osvježavanja */ } }, [p])

  useLayoutEffect(() => {
    const e = d.current
    if (!o) {
      if (e.open) e.close()
      if (bio.current) dugme.current?.focus({ preventScroll: true })
      return
    }
    const automatski = !bio.current
    bio.current = true
    const tel = telefon(), html = document.documentElement, vv = window.visualViewport
    if (!e.open) (tel ? e.showModal() : e.show());
    (tel || automatski ? naslov : polje).current.focus({ preventScroll: true })
    if (!tel) return
    // Tastatura telefona smanji samo vidljivi dio ekrana, pa se prozor mjeri po njemu i polje ostaje iznad nje.
    const mjeri = () => { if (vv && vv.scale < 1.05) { e.style.setProperty('--vis', `${vv.height}px`); e.style.setProperty('--od', `${vv.offsetTop}px`) } }
    html.classList.add('zakljucano'); mjeri()
    vv?.addEventListener('resize', mjeri); vv?.addEventListener('scroll', mjeri)
    return () => { html.classList.remove('zakljucano'); vv?.removeEventListener('resize', mjeri); vv?.removeEventListener('scroll', mjeri) }
  }, [o])
  // Poslije odgovora pitanje stoji na vrhu, da se odgovor čita od početka.
  useLayoutEffect(() => {
    const l = log.current, z = [...l.querySelectorAll('.as-ja')].pop()
    const pocetak = l.querySelector('.as-poc') || z
    if (pocetak) l.scrollTop = pocetak.offsetTop - 14
  }, [p, radi, o, kat, oglas])

  const pitaj = async (tekst, ponovo) => {
    const t = tekst.trim().slice(0, NAJDUZE)
    if (!t || radi) return
    if (telefon()) polje.current.blur()
    const prije = (ponovo ? p.slice(0, -2) : p).filter((q, i, l) => !q.greska && !l[i + 1]?.greska)
    // Na novom oglasu „jeftinije” se odnosi na taj oglas, a ne na prethodnu listu.
    const kontekst = prije.slice(prije.findLastIndex((q) => !q.ja && q.na !== (oglas || null)) + 1)
    setP([...prije, { ja: true, t }]); setUnos(''); setRadi(true)
    let n
    try {
      const [r, k] = await Promise.all([
        fetch('/api/emporium-pitanje', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(35000), body: JSON.stringify({ pitanje: t, oglas: oglas || null, ranije: kontekst.slice(-6).map((q) => ({ ja: !!q.ja, t: q.t, o: q.o })) }) }),
        v.ucitajKatalog(),
      ])
      setKat(k)
      if (!r.ok) throw new Error(String(r.status))
      const g = await r.json()
      n = { t: g.odgovor, o: g.oglasi, jos: g.jos, ag: g.agentica, kon: g.kontakt, nacin: g.nacin, nema: g.nema, na: oglas || null }
    } catch (e) {
      n = { greska: true, t: e.message === '429' ? 'Previše pitanja odjednom. Sačekajte minut, pa pokušajte ponovo.' : 'Odgovor nije stigao. Provjerite internet, pa pokušajte ponovo.' }
    }
    setP((l) => [...l, n]); setRadi(false)
    if (!telefon()) polje.current?.focus({ preventScroll: true })
  }
  const po = (id) => kat?.find((x) => x.id === id)
  const [tema, setTema] = useState('Kupovina')
  const predlozak = (tekst) => {
    polje.current.focus()
    setUnos(tekst)
    requestAnimationFrame(() => {
      if (polje.current?.value !== tekst) return
      // Posjetilac može odmah upisati svoj budžet.
      const iznos = tekst.match(/[\d.]+(?= KM)/)
      if (iznos) polje.current.setSelectionRange(iznos.index, iznos.index + iznos[0].length)
      else polje.current.setSelectionRange(tekst.length, tekst.length)
    })
  }
  const x = oglas && po(oglas)
  const zadnji = p.at(-1)
  const noviOglas = oglas && zadnji?.na !== oglas && !radi && !zadnji?.greska
  const primjeri = oglas ? NA_OGLASU : PREDLOSCI[tema]

  return (
    <>
      <button ref={dugme} className="as-otvori" type="button" hidden={o} aria-label="Pitajte asistenta · Emporium AI" aria-haspopup="dialog" onClick={otvori}><Znak d={OBLAK} /><span>Pitajte<span className="as-dugo"> asistenta</span></span><b>AI</b></button>
      <dialog ref={d} className="asistent" aria-labelledby="as-n" onCancel={(e) => { e.preventDefault(); zatvori() }} onKeyDown={(e) => { if (e.key === 'Escape' && !e.currentTarget.matches(':modal')) zatvori() }}>
        <header className="as-gl">
          <span className="as-znak"><Znak d={OBLAK} /></span>
          <h2 id="as-n" ref={naslov} tabIndex={-1}>Emporium asistent <small>AI</small></h2>
          {p.length > 0 && !radi && <button className="as-novi" type="button" onClick={() => { setP([]); setUnos(''); setTema('Kupovina'); (telefon() ? naslov : polje).current.focus() }}>Novi<span className="skriven"> razgovor</span></button>}
          <button className="as-x" type="button" aria-label="Zatvorite asistenta" onClick={zatvori}><Znak d={IKS} /></button>
        </header>
        <Direktno x={x} />
        <div className="as-log" ref={log} role="log" aria-label="Razgovor" tabIndex={0}>
          {p.map((q, i) => {
            if (q.ja) return <p key={i} className="as-ja"><span className="skriven">Vaše pitanje: </span>{q.t}</p>
            const l = (q.o || []).map(po).filter(Boolean)
            return (
              <div key={i} className="as-on" data-nacin={q.nacin}>
                <p role={q.greska ? 'alert' : undefined}>{q.t}</p>
                {q.greska && i === p.length - 1 && <button className="as-d" type="button" onClick={() => pitaj(p[i - 1].t, true)}>Pokušajte ponovo</button>}
                {l.length > 0 && <ul className="as-ogl">{l.map((x) => (
                  <li key={x.id}><a href={v.linkNekretnine(x)}><img src={v.slika(x)} alt="" width="640" height="427" loading="lazy" /><span><b>{v.cijena(x)}</b><span>{kratko(x)}</span>{mjere(x, kratko(x)) && <small>{mjere(x, kratko(x))}</small>}</span></a></li>
                ))}</ul>}
                {q.jos && <a className="as-jos" href={`${v.OSNOVA}/nekretnine${q.jos.u === '?' ? '' : q.jos.u}`}>{q.jos.t || `Pogledajte svih ${q.jos.n}`}</a>}
                {(q.kon || q.greska) && <Kontakt k={q.ag} x={l[0] || (q.na && po(q.na))} p={recenica(p[i - 1]?.t)} nema={q.nema} />}
              </div>
            )
          })}
          {!radi && (!p.length || noviOglas) && (
            <div className="as-poc">
              {oglas ? (
                <>
                  <h3>O ovoj nekretnini</h3>
                  {x && <div className="as-kontekst"><img src={v.slika(x)} alt="" /><span><b>{v.cijena(x)}</b>{kratko(x)}</span></div>}
                </>
              ) : (
                <>
                  <h3>Kako Vam mogu pomoći?</h3>
                  <p>Pretražujem ponudu Emporiuma i odgovaram na pitanja o nekretninama.</p>
                  <div className="as-teme" role="group" aria-label="Tema pitanja">
                    {Object.keys(PREDLOSCI).map((t) => <button key={t} type="button" aria-pressed={tema === t} onClick={() => setTema(t)}>{t}</button>)}
                  </div>
                </>
              )}
              <p className="as-savjet">Odaberite pitanje pa ga prilagodite.</p>
              <ul>{primjeri.map((q) => <li key={q}><button type="button" onClick={() => predlozak(q)}>{q}<Znak d={UREDI} /></button></li>)}</ul>
            </div>
          )}
          {!radi && !noviOglas && zadnji && !zadnji.greska && !zadnji.ja && (
            <div className="as-dalje">
              <button type="button" onClick={() => predlozak(p.at(-2).t)}>Uredite pitanje</button>
              {zadnji.o?.length > 0 && !zadnji.nema && !oglas && !/jeftinij/i.test(p.at(-2).t) && <button type="button" onClick={() => pitaj('A jeftinije od toga?')}>Ima li jeftinije?</button>}
              {oglas && !zadnji.kon && <button type="button" onClick={() => pitaj('Kako da zakažem obilazak?')}>Dogovorite obilazak</button>}
            </div>
          )}
          {radi && <p className="as-radi" role="status">Provjeravam<i /><i /><i /></p>}
        </div>
        <form className="as-pi" onSubmit={(e) => { e.preventDefault(); pitaj(unos) }}>
          <label className="skriven" htmlFor="as-u">Vaše pitanje</label>
          <textarea id="as-u" ref={polje} rows={1} maxLength={NAJDUZE} value={unos} placeholder={oglas ? 'Pitajte o ovoj nekretnini' : 'Npr. kuća do 200.000 KM'} enterKeyHint="send" autoComplete="off"
            onChange={(e) => setUnos(e.target.value)}
            onKeyDown={(e) => { if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return; e.preventDefault(); if (!e.repeat) pitaj(unos) }} />
          <button type="submit" aria-label="Pošaljite pitanje" disabled={!unos.trim() || radi}><Znak d={GORE} /></button>
          <small>{p.length ? 'AI može pogriješiti, provjerite sa agencijom.' : 'Bez ličnih podataka. Google obrađuje pitanja, a agencija ih čuva 90 dana. AI može pogriješiti.'}</small>
        </form>
      </dialog>
    </>
  )
}
