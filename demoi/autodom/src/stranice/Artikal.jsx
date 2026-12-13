import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Kartica, { upitZa } from '../dijelovi/Kartica.jsx'
import Nema from './Nema.jsx'
import { useKatalog, useOpis, slika, km, godiste, odgovara, imaModel } from '../podaci.js'
import { useKorpa } from '../korpa.jsx'
import { useVozilo, imeVozila } from '../vozilo.jsx'
import { FIRMA, viber } from '../firma.js'
import { Kolica, WhatsApp, Kvacica, Pitanje } from '../ikone.jsx'

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const a = k?.poSlugu.get(slug)
  const o = useOpis(a, a && k.vrste[a.vr].o)
  const { dodaj } = useKorpa()
  const { vozilo } = useVozilo()
  const [i, setI] = useState(0)
  useEffect(() => { setI(0); window.scrollTo(0, 0) }, [slug])
  useEffect(() => { if (a) document.title = `${a.n} · AUTODOM` ; return () => { document.title = 'AUTODOM · Autodijelovi' } }, [a])

  const slicni = useMemo(() => {
    if (!a) return []
    const model = a.mo?.[0]?.split(':')
    const isti = model ? k.artikli.filter((x) => x.id !== a.id && x.c && imaModel(x, model[0], model[1]) && (!a.g || !x.g || x.g[0] === a.g[0])) : []
    return [...isti, ...k.artikli.filter((x) => x.id !== a.id && x.c && x.vr === a.vr && !isti.includes(x))].slice(0, 4)
  }, [a])

  if (!k) return <div className="sirina artikal" aria-busy="true"><p>Učitavam…</p></div>
  if (!a) return <Nema />

  const v = k.vrste[a.vr]
  const slike = o?.sl?.length ? o.sl : [a.img]
  const modeli = (a.mo || []).map((x) => x.split(':')[1])
  const redovi = [
    ['Vrsta dijela', v.j],
    ['Marka vozila', (a.m || []).map((m) => k.marke[m]).join(', ')],
    ['Model', modeli.join(', ')],
    ['Godište', godiste(a.g)],
    ['Strana', a.st === 'L' ? 'Lijeva (vozačeva)' : a.st === 'D' ? 'Desna (suvozačeva)' : ''],
    ['Pozicija', a.pz ? a.pz[0].toUpperCase() + a.pz.slice(1) : ''],
    ['Dimenzija', a.gu?.dim],
    ['Sezona', a.gu?.sez],
    ['Raspon šarafa', a.fe?.ras],
    ['Sijalica', o?.sij],
    ['Proizvođač', a.br],
    ['Stanje', a.u ? 'Korišteno' : 'Novo'],
    ['Šifra', a.id],
  ].filter((r) => r[1])
  const prov = vozilo.marka && a.m ? odgovara(a, vozilo) : null

  return (
    <>
      <div className="sirina artikal">
        <nav className="put" aria-label="Putanja">
          <Link to="/">Početna</Link> / <Link to={`/dijelovi?odjel=${v.o}`}>{k.odjeli.find((x) => x.s === v.o).n}</Link> / <Link to={`/dijelovi?vrsta=${a.vr}`}>{v.n}</Link>
        </nav>
        <div className="galerija">
          <div className="velika"><img src={slika(slike[i] || a.img)} alt={a.n} width="800" height="800" /></div>
          {slike.length > 1 && (
            <div className="male">
              {slike.map((s, n) => <button key={s} aria-pressed={n === i} onClick={() => setI(n)} aria-label={`Slika ${n + 1}`}><img src={slika(s)} alt="" width="80" height="80" loading="lazy" /></button>)}
            </div>
          )}
        </div>
        <div className="podaci">
          <h1>{a.n}</h1>
          <p className={a.c ? 'cijena' : 'cijena upit'}>{km(a.c)}</p>
          {prov != null && (
            <p className={prov ? 'provjera da' : 'provjera ne'}>
              {prov ? <><Kvacica /> Odgovara za Vaš {imeVozila(k, vozilo)}</> : <><Pitanje /> Nije naveden za {imeVozila(k, vozilo)}. Provjerite po broju šasije.</>}
            </p>
          )}
          <div className="akcije">
            {a.c > 0 && <button className="dugme tamno" onClick={() => dodaj(a)}><Kolica /> Dodaj u korpu</button>}
            <a className="dugme wa" href={upitZa(a)} target="_blank" rel="noopener"><WhatsApp /> {a.c ? 'Pitaj na WhatsApp' : 'Pošalji upit'}</a>
            <a className="dugme obris" href={viber()}>Viber</a>
          </div>
          <p className="isporuka">Isporuka {FIRMA.isporuka} na Vašu adresu. Rok za reklamaciju, zamjenu i povrat je {FIRMA.povrat} dana.</p>
          <table>
            <caption className="sr">Podaci o dijelu</caption>
            <tbody>{redovi.map(([t, x]) => <tr key={t}><th scope="row">{t}</th><td>{x}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <section className="sirina blok" aria-labelledby="h-slicni">
        <h2 id="h-slicni">{modeli[0] ? `Još za ${modeli[0]}` : `Još iz grupe ${v.n}`}</h2>
        <div className="mreza cetiri">{slicni.map((x) => <Kartica key={x.id} k={k} a={x} />)}</div>
      </section>
    </>
  )
}
