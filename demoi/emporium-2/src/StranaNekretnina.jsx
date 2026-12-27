import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import './nekretnina.css'
import { OSNOVA, ZAJEDNO, VRSTE, cijena, rok, poKvadratu, broj, km, kratko, mn, slika, upl, ucitajKatalog, katalogOdmah, ucitajNekretninu, nekretninaOdmah, ucitajGaleriju } from './podaci'
import { AGENTICE, ZVANJE, MAIL, TEL, TEL_T, wa, termini } from '../../emporium/src/firma'
import { Kartica, Srce } from './Kartica'

const mirno = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const VRSTA1 = { stan: 'Stan', kuca: 'Kuća', zemljiste: 'Zemljište', poslovni: 'Poslovni prostor', garaza: 'Garaža' }
// "1.300 KM mjesečno": iznos je velik, a rok sitan pored njega.
const Cijena = ({ x }) => <p className="cijena-n">{rok(x) ? <>{km(x.c)} <small>{rok(x)}</small></> : cijena(x)}</p>
const Ikona = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const STRELICA_L = 'M15 4l-8 8 8 8', STRELICA_D = 'M9 4l8 8-8 8'

// Traka slika: prevlači se prstom (scroll-snap), dugmad i strelice na tastaturi pomjeraju istu traku.
function useTraka(n) {
  const film = useRef(null), cilj = useRef(null)
  const [i, setI] = useState(0)
  const idi = (p, apsolutno) => {
    if (n < 2) return
    const od = cilj.current?.n ?? i, z = apsolutno ? p : (od + p + n) % n, e = film.current
    clearTimeout(cilj.current?.t)
    cilj.current = { n: z, t: setTimeout(() => { cilj.current = null }, 700) }
    setI(z)
    e.scrollTo({ left: z * e.clientWidth, behavior: mirno() || Math.abs(z - od) > 1 || apsolutno ? 'instant' : 'smooth' })
  }
  const pomak = (e) => { if (!cilj.current) setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)) }
  const strelica = (e) => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); idi(p) } }
  return { film, i, idi, pomak, strelica }
}

// Sve slike preko cijelog ekrana: prevlačenje, strelice, Escape zatvara.
// Otvorena galerija je jedan korak u historiji: Nazad (i na Androidu) samo je zatvori.
function Galerija({ slike, od, naslov, zatvori }) {
  const d = useRef(null)
  const t = useTraka(slike.length)
  useEffect(() => {
    d.current.showModal()
    t.film.current.scrollTo({ left: od * t.film.current.clientWidth, behavior: 'instant' })
    t.idi(od, true)
    history.pushState({ ...history.state, galerija: 1 }, '')
    const nazad = () => d.current?.close()
    addEventListener('popstate', nazad)
    return () => removeEventListener('popstate', nazad)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const zatvoriG = () => (history.state?.galerija ? history.back() : d.current.close())
  return (
    <dialog ref={d} className="galerija" aria-label={`Slike: ${naslov}`} onClose={zatvori} onCancel={(e) => { e.preventDefault(); zatvoriG() }} onKeyDown={t.strelica}>
      <div className="g-vrh"><span aria-live="polite">{t.i + 1} od {slike.length}</span><button type="button" onClick={zatvoriG}><Ikona d="M5 5l14 14M19 5L5 19" />Zatvori</button></div>
      <div className="g-film" ref={t.film} onScroll={t.pomak} tabIndex={0}>
        {slike.map((s, j) => <img key={s[0]} src={upl(s[0])} alt={`${naslov}, slika ${j + 1}`} loading={Math.abs(j - od) > 1 ? 'lazy' : undefined} decoding="async" />)}
      </div>
      {slike.length > 1 && <>
        <button type="button" className="g-str lijevo" aria-label="Prethodna slika" onClick={() => t.idi(-1)}><Ikona d={STRELICA_L} /></button>
        <button type="button" className="g-str desno" aria-label="Sljedeća slika" onClick={() => t.idi(1)}><Ikona d={STRELICA_D} /></button>
        <div className="g-sitne">{slike.map((s, j) => <button key={s[0]} type="button" aria-label={`Slika ${j + 1}`} aria-current={j === t.i || undefined} onClick={() => t.idi(j, true)}><img src={upl(s[1] || s[0])} alt="" loading="lazy" width="143" height="83" /></button>)}</div>
      </>}
    </dialog>
  )
}

// Ključne brojke velikim slovima: kvadratura, spavaće sobe, kupatila, sprat ili parcela.
function kljucne(x, det) {
  const l = []
  if (x.m) l.push([broj(x.m), 'm²'])
  if (x.s) l.push([x.s, mn(x.s, 'spavaća soba', 'spavaće sobe', 'spavaćih soba')])
  if (x.k) l.push([x.k, mn(x.k, 'kupatilo', 'kupatila', 'kupatila')])
  const sp = det.Sprat, par = det.Parcela
  if (sp) l.push(/^\d+$/.test(sp) ? [`${sp}.`, 'sprat'] : [sp, 'sprat'])
  else if (par && x.v !== 'zemljiste') l.push([par.replace(/\u00a0m²$/, ''), 'm² parcela'])
  return l.slice(0, 4)
}

function Podijeli({ x, stampaj }) {
  const [kop, setKop] = useState(false)
  const url = typeof location === 'undefined' ? '' : location.origin + location.pathname
  const t = `${x.n}${x.e ? ` (ID ${x.e})` : ''}${x.c || x.p ? `, ${cijena(x)}` : ''}`
  const kopiraj = () => navigator.clipboard?.writeText(url).then(() => { setKop(true); setTimeout(() => setKop(false), 2000) }, () => {})
  return (
    <section className="podijeli" aria-labelledby="pod-n">
      <h2 id="pod-n">Pošaljite nekome</h2>
      <div className="red">
        <a className="cip" href={`https://wa.me/?text=${encodeURIComponent(`${t} ${url}`)}`} target="_blank" rel="noopener">WhatsApp</a>
        <a className="cip" href={`viber://forward?text=${encodeURIComponent(`${t} ${url}`)}`}>Viber</a>
        <a className="cip" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener">Facebook</a>
        <button className="cip" type="button" onClick={kopiraj} aria-live="polite">{kop ? 'Link je kopiran' : 'Kopirajte link'}</button>
        <button className="cip" type="button" onClick={stampaj}>Odštampajte</button>
      </div>
    </section>
  )
}

// Prijedlog termina: dan kad agencija radi i dio dana, pa se poruka agentici napiše sama. Termin potvrđuje ona.
function Obilazak({ x, ag, tel }) {
  const dani = useMemo(() => termini(), [])
  const [i, setI] = useState(0)
  const [pop, setPop] = useState(false)
  const d = dani[i], popodne = pop && d.popodne, kad = `${d.dan}, ${d.datum} ${popodne ? 'poslije' : 'prije'} podne`
  const t = `Dobar dan${ag ? ` ${ag.k}` : ''}, želim pogledati nekretninu „${kratko(x)}“${x.e ? ` (ID ${x.e})` : ''}${x.c || x.p ? `, ${cijena(x)}` : ''}. Odgovara mi ${kad}. Može li tad?`
  return (
    <section className="obilazak" id="obilazak" aria-labelledby="obi-n">
      <h2 id="obi-n">Kad možete doći pogledati?</h2>
      <div className="dani" role="group" aria-label="Dan">
        {dani.map((y, j) => <button key={y.datum} type="button" aria-pressed={j === i} aria-label={`${y.dan.slice(2)}, ${y.datum}`} onClick={() => setI(j)}><span>{y.kratko}</span><b>{y.datum}</b></button>)}
      </div>
      <div className="pola">
        <div className="red" role="group" aria-label="Dio dana">
          <button className="cip" type="button" aria-pressed={!popodne} onClick={() => setPop(false)}>Prije podne</button>
          <button className="cip" type="button" aria-pressed={popodne} disabled={!d.popodne} onClick={() => setPop(true)}>Poslije podne</button>
        </div>
        <a className="dugme pun" href={wa(t, tel)} target="_blank" rel="noopener">Predložite termin</a>
      </div>
      <p>Poruka je već napisana i otvara se u WhatsAppu. {ag ? `${ag.k} Vam potvrdi` : 'Mi Vam potvrdimo'} tačno vrijeme.</p>
    </section>
  )
}

export default function StranaNekretnina({ id }) {
  const [k, setK] = useState(katalogOdmah)
  const [d, setD] = useState(() => nekretninaOdmah(id))
  const [uzivo, setUzivo] = useState(null)
  const [gal, setGal] = useState(null)
  const [stampa, setStampa] = useState(false)
  const x = k?.find((y) => y.id === id)
  useEffect(() => { if (!k) ucitajKatalog().then(setK, () => setK([])) }, [k])
  useEffect(() => { if (!d) ucitajNekretninu(id).then(setD, () => setD({ opis: [], slike: [], detalji: [], grupe: [], oznake: [] })) }, [id])
  // Bez slika u podacima galerija se čita uživo iz njihovog WordPressa.
  useEffect(() => {
    if (!d || d.slike.length > 1) return
    const a = new AbortController()
    ucitajGaleriju(id, a.signal).then((l) => setUzivo(l.map((u) => [u.split('/wp-content/uploads/')[1]]).filter((s) => s[0])), () => {})
    return () => a.abort()
  }, [d, id])
  useEffect(() => { if (x) document.title = `${x.n}${x.e ? `, ID ${x.e}` : ''} | Emporium Nekretnine`; else if (k) document.title = 'Nekretnina nije u ponudi | Emporium Nekretnine' }, [x, k])
  const slike = useMemo(() => {
    const l = uzivo?.length ? uzivo : d?.slike || []
    return l.length ? l : x?.i ? [[x.i]] : []
  }, [d, uzivo, x])
  const t = useTraka(slike.length)
  // Jeftinija i skuplja nekretnina iste vrste: ista mehanika kao Jeftinije i Skuplje na početnoj.
  const susjedi = useMemo(() => {
    if (!x?.c || !k) return []
    const l = k.filter((y) => y.c && y.a === x.a && y.v === x.v && y.dan === x.dan).sort((a, b) => a.c - b.c || a.id - b.id)
    return [l.filter((y) => y.c < x.c).pop(), l.find((y) => y.c > x.c)]
  }, [k, x])
  const slicni = useMemo(() => {
    if (!x || !k) return []
    const l = k.filter((y) => y.id !== x.id && y.a === x.a && y.v === x.v)
    return (x.c ? l.filter((y) => y.c).sort((a, b) => (a.dan !== x.dan) - (b.dan !== x.dan) || Math.abs(a.c - x.c) - Math.abs(b.c - x.c)) : l).slice(0, 4)
  }, [k, x])
  // Štampa: prvo se učitaju četiri slike za papir, pa se otvori prozor za štampanje.
  useEffect(() => {
    if (!stampa) return
    const sl = [...document.querySelectorAll('.za-papir img')]
    Promise.race([Promise.all(sl.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 3000))]).then(() => { print(); setStampa(false) })
  }, [stampa])
  useEffect(() => { const b = () => setStampa(true); addEventListener('beforeprint', b); return () => removeEventListener('beforeprint', b) }, [])

  if (k && !x) return (
    <section className="nema"><h1>Ova nekretnina više nije u ponudi</h1><p>Možda je prodana ili izdana. Pogledajte šta još imamo.</p><p><a className="dugme pun" href={`${OSNOVA}/nekretnine`}>Pogledajte ponudu</a></p></section>
  )
  // Crta se tek kad su tu i lista i stranica oglasa (zajedno se traže), da se ništa ne pomjeri dok kupac gleda.
  if (!x || !d) return <div className="cekaj" />

  const det = Object.fromEntries(d.detalji)
  const ag = AGENTICE.find((y) => y.k === x.g)
  const kome = ag?.koga || 'nas', tel = ag?.tel || TEL, telT = ag?.telT || TEL_T
  // WhatsApp ide na broj agentice koja vodi nekretninu, kao i poziv.
  const pitanje = wa(`Dobar dan, zanima me ${VRSTA1[x.v].toLowerCase()} „${x.n}“${x.e ? ` (Emporium ID ${x.e})` : ''}${x.c || x.p ? `, ${cijena(x)}` : ''}. Je li još u ponudi i kada se može pogledati?`, tel)
  const od = typeof history !== 'undefined' && history.state?.od
  const nazad = (e) => { if (od?.startsWith(`${OSNOVA}/nekretnine`)) { e.preventDefault(); history.back() } }
  const kl = kljucne(x, det)
  // Ostali podaci: samo ono što već ne piše krupno iznad opisa. Grad i adresa kod njih su uvijek agencijini, pa ih nema;
  // naselje stoji samo kad je u naslovu.
  const uKl = ['Cijena', 'ID nekretnine', 'Emporium ID', x.m && 'Površina', x.s && 'Spavaće sobe', x.k && 'Kupatila', det.Sprat ? 'Sprat' : x.v !== 'zemljiste' && 'Parcela']
  const detalji = [...d.detalji.filter(([a]) => !uKl.includes(a)).map(([a, b]) => [a === 'Sobe' ? 'Ukupno soba' : a, b]), d.naselje && ['Naselje', d.naselje], x.e && ['Emporium ID', x.e], d.azurirano && ['Ažurirano', d.azurirano.replace(/\./g, '. ').trim()]].filter(Boolean)
  const ukratko = `${VRSTA1[x.v]}, ${x.a === 'najam' ? 'najam' : 'prodaja'}${x.e ? ` · ID ${x.e}` : ''}`
  const vr = VRSTE[x.v][1]
  return (
    <article className="nekretnina" aria-labelledby="nek-n">
      <nav className="put" aria-label="Putanja">
        <a href={od?.startsWith(`${OSNOVA}/nekretnine`) ? od : `${OSNOVA}/nekretnine?${x.a === 'najam' ? 'a=najam&' : ''}v=${x.v}`} onClick={nazad}><Ikona d={STRELICA_L} /><span>Nazad<i> na ponudu</i></span></a>
        <Srce x={x} rijec />
      </nav>

      {/* Na telefonu cijena stoji odmah ispod slike, a oznake u istom redu. */}
      <header className="nek-naslov">
        <div className="cijena-tel"><Cijena x={x} /></div>
        {d.oznake?.length > 0 && <ul className="oznake">{d.oznake.map((o) => <li key={o} className={{ Ekskluzivno: 'ek', 'Top ponuda': 'tp', 'Sniženo': 'sn', 'Nova ponuda': 'np' }[o] || ''}>{o}</li>)}</ul>}
        <h1 id="nek-n">{x.n.split('²').map((t, i) => (i ? <Fragment key={i}><sup>2</sup>{t}</Fragment> : t))}</h1>
        <p className="vrsta-n"><span>{ukratko}</span>{poKvadratu(x) && <span className="po-tel">{poKvadratu(x)}</span>}</p>
      </header>

      <div className={`slike-n broj-${Math.min(slike.length, 3)}`}>
        <div className="film-n" ref={t.film} onScroll={t.pomak} onKeyDown={t.strelica} role="group" aria-label="Slike" tabIndex={slike.length > 1 ? 0 : undefined}>
          {(slike.length ? slike : [[null]]).map((s, j) => (
            <button key={s[0] || j} type="button" className={j ? '' : 'prva'} onClick={() => s[0] && setGal(j)} aria-label={`Otvori sliku ${j + 1} preko cijelog ekrana`}>
              {s[0] ? <img src={upl(s[0])} alt={j ? '' : x.n} loading={j ? 'lazy' : undefined} fetchpriority={j ? undefined : 'high'} decoding="async" style={j ? undefined : { backgroundImage: `url(${slika(x)})` }} /> : <img src={slika(x)} alt={x.n} />}
            </button>
          ))}
        </div>
        {slike.length > 1 && <>
          <span className="brojac" aria-live="polite">{t.i + 1} / {slike.length}</span>
          <button type="button" className="g-str lijevo" aria-label="Prethodna slika" onClick={() => t.idi(-1)}><Ikona d={STRELICA_L} /></button>
          <button type="button" className="g-str desno" aria-label="Sljedeća slika" onClick={() => t.idi(1)}><Ikona d={STRELICA_D} /></button>
        </>}
        {slike.length > 0 && <button type="button" className="dugme bijelo sve-slike" onClick={() => setGal(t.i)}><Ikona d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />Sve slike ({slike.length})</button>}
      </div>

        <div className="nek-glavno">
          {kl.length > 0 && (
            <section className="kljucno" aria-labelledby="osn-n">
              <h2 id="osn-n" className="skriven">Osnovne informacije</h2>
              <ul>{kl.map(([b, t]) => <li key={t}><b className={/^\d/.test(b) ? undefined : 'tekst'}>{b}</b><span>{t}</span></li>)}</ul>
            </section>
          )}

          {d.opis.length > 0 && <section className="opis-n" aria-labelledby="opis-n">
            <h2 id="opis-n">Opis</h2>
            {d.opis.map((p, j) => <p key={j} className={j ? '' : 'uvod'}>{p}</p>)}
          </section>}

          {detalji.length > 0 && (
            <section className="detalji-n" aria-labelledby="det-n">
              <h2 id="det-n">Detalji</h2>
              <dl>{detalji.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </section>
          )}

          {d.grupe?.length > 0 && (
            <section className="karakteristike" aria-labelledby="kar-n">
              <h2 id="kar-n">Karakteristike</h2>
              <div>{d.grupe.map(([g, l]) => (
                <div className="kar-red" key={g}><h3>{g}</h3><ul>{l.map((s) => <li key={s}><Ikona d="M5 12.5l4.5 4.5L19 7.5" />{s}</li>)}</ul></div>
              ))}</div>
            </section>
          )}

          <Obilazak x={x} ag={ag} tel={tel} />
          <Podijeli x={x} stampaj={() => setStampa(true)} />
        </div>

        <aside className="nek-strana" aria-label="Cijena i kontakt"><div className="uz-stranu">
          <div className="kartica-n">
            <Cijena x={x} />
            {poKvadratu(x) && <p className="po-m">{poKvadratu(x)}</p>}
            <div className="agentica-n">
              {ag && <img src={`${ZAJEDNO}/tim/${ag.slika}.webp`} alt="" width="640" height="491" />}
              <p><b>{ag?.ime || 'Emporium Nekretnine'}</b><span>{ag ? ZVANJE : 'Pozovite našu kancelariju'}</span></p>
            </div>
            <a className="dugme pun zovi-n" href={`tel:${tel}`}>Nazovite {kome} <b>{telT}</b></a>
            <a className="dugme obris" href="#obilazak">Zakažite obilazak</a>
            <p className="pisi-n"><a className="veza" href={pitanje} target="_blank" rel="noopener">WhatsApp</a><a className="veza" href={`mailto:${ag?.mail || MAIL}?subject=${encodeURIComponent(`${x.n}${x.e ? ` (ID ${x.e})` : ''}`)}`}>Email</a></p>
          </div>
          {susjedi.some(Boolean) && (
            <nav className="susjedi" aria-label="Jeftinije i skuplje u ponudi">
              {[[0, 'Jeftinije', 'M15 4l-8 8 8 8'], [1, 'Skuplje', 'M9 4l8 8-8 8']].map(([q, t, p]) => susjedi[q] ? (
                <a key={t} className={`susjed s${q}`} href={`${OSNOVA}/nekretnina/${susjedi[q].id}`}><Ikona d={p} /><span><b>{t}</b><small>{vr} {km(susjedi[q].c)}</small></span></a>
              ) : <span key={t} className={`susjed s${q} kraj`}><span><b>{t}</b><small>{q ? 'skuplje nema' : 'jeftinije nema'}</small></span></span>)}
            </nav>
          )}
        </div></aside>

      {slicni.length > 0 && (
        <section className="slicni" aria-labelledby="slicni-n">
          <div className="glava"><h2 id="slicni-n">Slično u ponudi</h2><a className="vise-link" href={`${OSNOVA}/nekretnine?${x.a === 'najam' ? 'a=najam&' : ''}v=${x.v}`}>{VRSTE[x.v][0]}: sva ponuda</a></div>
          <div className="mreza">{slicni.map((y) => <Kartica key={y.id} x={y} />)}</div>
        </section>
      )}

      {stampa && <div className="za-papir" aria-hidden="true">{slike.slice(1, 5).map((s) => <img key={s[0]} src={upl(s[0])} alt="" />)}</div>}
      <p className="papir-dno">emporium-nekretnine.com · {TEL_T}{x.e ? ` · Emporium ID ${x.e}` : ''}</p>
      {gal !== null && <Galerija slike={slike} od={gal} naslov={x.n} zatvori={() => setGal(null)} />}
      <div className="traka traka-n"><a className="dugme bijelo" href={`tel:${tel}`}>Nazovite {kome} <b>{telT}</b></a><a className="dugme obris" href={pitanje} target="_blank" rel="noopener">WhatsApp</a></div>
    </article>
  )
}
