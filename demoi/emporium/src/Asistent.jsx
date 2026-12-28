// AI asistent: dugme dolje desno i razgovor o ponudi. Isti je u oba izgleda (demoi/emporium-2 ga uvozi odavde), a boje i
// slova uzima iz njihovih promjenljivih. Pitanje ide funkciji /api/emporium-pitanje, a oglasi se crtaju iz kataloga,
// pa su cijena, površina i slika uvijek one iz ponude. Na telefonu je preko cijelog ekrana i dugme Nazad ga zatvara.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AGENTICE, TEL, TEL_T, wa } from './firma'
import { kratko, mjere } from './rijeci'
import './asistent.css'

const telefon = () => matchMedia('(max-width:699.98px)').matches
const PRIMJERI = ['Dvosoban stan do 150.000 KM u centru', 'Kuća sa dvorištem do 200.000 KM', 'Stan za najam do 600 KM', 'Kako ide prodaja preko agencije?']
const NA_OGLASU = ['Šta je važno u ovom oglasu?', 'Ima li nešto slično, a jeftinije?', 'Kako da zakažem obilazak?']
const NAJDUZE = 300
const Znak = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const OBLAK = 'M4 5h16v11h-8.5L7 20v-4H4zM8 9.2h8M8 12.2h5', IKS = 'M6 6l12 12M18 6L6 18', GORE = 'M12 19V5M6 11l6-6 6 6', DESNO = 'M9 5l7 7-7 7'

const recenica = (t) => (t ? `${t[0].toUpperCase()}${t.slice(1)}${/[.!?]$/.test(t) ? '' : /(^| )(li|jel|koliko|kolik[ao]|kada?|gdje|kako|kak[av]\S*|[sš]ta|ko|koj[aei]|za[sš]to|ima)( |$)/i.test(t) ? '?' : '.'}` : '')
const citaj = (k) => { try { const l = JSON.parse(sessionStorage.getItem(k)); return Array.isArray(l) ? l : [] } catch { return [] } }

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
    v.ucitajKatalog().then(setKat, () => {})
    setO(true)
  }
  const zatvori = () => (history.state?.asistent ? history.back() : setO(false))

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
  useEffect(() => { if (p.length) v.ucitajKatalog().then(setKat, () => {}) }, [])   // razgovor iz ove kartice preglednika
  useEffect(() => { try { sessionStorage.setItem(KLJUC, JSON.stringify(p.slice(-20))) } catch { /* bez spremišta traje do osvježavanja */ } }, [p])

  useLayoutEffect(() => {
    const e = d.current
    if (!o) {
      if (e.open) e.close()
      if (bio.current) dugme.current?.focus({ preventScroll: true })
      return
    }
    bio.current = true
    const tel = telefon(), html = document.documentElement, vv = window.visualViewport
    if (!e.open) (tel ? e.showModal() : e.show());
    (tel ? naslov : polje).current.focus({ preventScroll: true })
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
    if (z) l.scrollTop = z.offsetTop - 14
  }, [p, radi, o, kat])

  const pitaj = async (tekst, ponovo) => {
    const t = tekst.trim().slice(0, NAJDUZE)
    if (!t || radi) return
    const prije = (ponovo ? p.slice(0, -2) : p).filter((q, i, l) => !q.greska && !l[i + 1]?.greska)
    setP([...prije, { ja: true, t }]); setUnos(''); setRadi(true)
    let n
    try {
      const [r, k] = await Promise.all([
        fetch('/api/emporium-pitanje', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(35000), body: JSON.stringify({ pitanje: t, oglas: oglas || null, ranije: prije.slice(-6).map((q) => ({ ja: !!q.ja, t: q.t, o: q.o })) }) }),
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
  const primjeri = oglas ? NA_OGLASU : PRIMJERI

  return (
    <>
      <button ref={dugme} className="as-otvori" type="button" hidden={o} aria-haspopup="dialog" onClick={otvori}><Znak d={OBLAK} />Pitajte<span className="skriven"> asistenta</span></button>
      <dialog ref={d} className="asistent" aria-labelledby="as-n" onCancel={(e) => { e.preventDefault(); zatvori() }} onKeyDown={(e) => { if (e.key === 'Escape' && !e.currentTarget.matches(':modal')) zatvori() }}>
        <header className="as-gl">
          <h2 id="as-n" ref={naslov} tabIndex={-1}>Pitajte o ponudi</h2>
          {p.length > 0 && !radi && <button className="as-novi" type="button" onClick={() => { setP([]); if (!telefon()) polje.current.focus() }}>Novi razgovor</button>}
          <button className="as-x" type="button" aria-label="Zatvorite asistenta" onClick={zatvori}><Znak d={IKS} /></button>
        </header>
        <div className="as-log" ref={log} role="log" aria-label="Razgovor" tabIndex={0}>
          {!p.length && (
            <div className="as-poc">
              <p>{oglas ? 'Pitajte šta Vas zanima o ovoj nekretnini ili tražite dalje po ponudi.' : 'Napišite šta tražite svojim riječima. AI asistent pretraži cijelu ponudu i pokaže prave oglase.'}</p>
              <ul>{primjeri.map((q) => <li key={q}><button type="button" onClick={() => pitaj(q)}>{q}<Znak d={DESNO} /></button></li>)}</ul>
            </div>
          )}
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
          {radi && <p className="as-radi" role="status">Tražim po ponudi<i /><i /><i /></p>}
        </div>
        <form className="as-pi" onSubmit={(e) => { e.preventDefault(); pitaj(unos) }}>
          <label className="skriven" htmlFor="as-u">Vaše pitanje</label>
          <textarea id="as-u" ref={polje} rows={1} maxLength={NAJDUZE} value={unos} placeholder={oglas ? 'Pitajte o ovoj nekretnini' : 'Npr. kuća do 200.000 KM'} enterKeyHint="send" autoComplete="off"
            onChange={(e) => setUnos(e.target.value)}
            onKeyDown={(e) => { if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return; e.preventDefault(); if (!e.repeat) pitaj(unos) }} />
          <button type="submit" aria-label="Pošaljite pitanje" disabled={!unos.trim() || radi}><Znak d={GORE} /></button>
          <small>{p.length ? 'AI može pogriješiti, provjerite sa agencijom.' : 'Pitanja obrađuje Google i čuvaju se 90 dana, pa ne upisujte lične podatke. AI može pogriješiti, važno potvrdite sa agencijom.'}</small>
        </form>
      </dialog>
    </>
  )
}
