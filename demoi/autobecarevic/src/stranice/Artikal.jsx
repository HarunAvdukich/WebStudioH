import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Bok from '../dijelovi/Bok.jsx'
import { Mreza, Sezona, komplet } from '../dijelovi/Kartica.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, useOpis, slika, km, nosivost, brzina, promjerGume, SEZONE } from '../podaci.js'
import { Mrvice } from './Katalog.jsx'
import Nema from './Nema.jsx'

function specifikacija(a, k) {
  if (a.g) {
    const g = a.g
    return [
      ['Dimenzija', `${g.sir}/${g.vis} R${g.pr}${g.c ? 'C' : ''}`],
      ['Sezona', SEZONE[g.sez].jed],
      ['Brend i model', `${g.br} ${g.mod}`],
      ['Širina', `${g.sir} mm`],
      ['Visina boka', `${g.vis}% (${Math.round((g.sir * g.vis) / 100)} mm)`],
      ['Promjer felge', `${g.pr} inča`],
      ['Vanjski promjer gume', `oko ${promjerGume(g)} mm`],
      ...(g.li ? [['Indeks nosivosti', `${g.li}${nosivost(g.li) ? ` (do ${nosivost(g.li)} kg po gumi)` : ''}`]] : []),
      ...(g.si ? [['Indeks brzine', `${g.si}${brzina(g.si) ? ` (do ${brzina(g.si)} km/h)` : ''}`]] : []),
      ...(g.xl ? [['Izvedba', 'XL, ojačana (veća nosivost)']] : []),
      ...(g.c ? [['Namjena', 'Kombi i laka dostavna vozila (C)']] : []),
      ...(g.rf ? [['Run flat', 'Da']] : []),
      ...(g.god ? [['Godina proizvodnje', g.god]] : []),
      ['Stanje', a.u ? 'Polovno' : 'Novo'],
    ]
  }
  if (a.f) {
    const f = a.f
    return [
      ['Veličina', `${f.inc}"${f.j ? ` × ${f.j}J` : ''}`],
      ['Raspon šarafa', f.ras],
      ...(f.et != null ? [['ET (offset)', f.et]] : []),
      ...(f.cb ? [['Centralna rupa', `${f.cb} mm`]] : []),
      ...(f.boja ? [['Boja', f.boja]] : []),
      ...(f.v ? [['Marka vozila', f.v.map((m) => k.marke[m]).join(', ')]] : []),
      ...(f.za ? [['Iz oglasa', f.za]] : []),
      ...(f.mix ? [['Napomena', 'Komplet ima uže prednje i šire zadnje felge']] : []),
      ['Materijal', f.mat === 'celik' ? 'Čelik' : 'Aluminij'],
      ['Stanje', a.u ? 'Polovno' : 'Novo'],
    ]
  }
  if (a.a) {
    const x = a.a
    return [
      ['Kapacitet', `${x.ah} Ah`], ['Napon', '12 V'],
      ...(x.en ? [['Struja hladnog starta', `${x.en} A (EN)`]] : []),
      ['Tehnologija', x.tip === 'Standard' ? 'Standardni (olovni)' : `${x.tip}, za start-stop`],
      ...(x.pol ? [['Polaritet', x.pol === 'L+' ? 'Plus lijevo (L+)' : 'Plus desno (D+)']] : []),
      ...(x.az ? [['Izvedba', 'Azijska (Japan, Koreja)']] : []),
      ['Brend', x.br], ['Stanje', a.u ? 'Polovno' : 'Novo'],
    ]
  }
  return [...(a.b ? [['Proizvođač', a.b]] : []), ...(a.v ? [['Za vozila', a.v.map((m) => k.marke[m]).join(', ')]] : []), ['Stanje', a.u ? 'Polovno' : 'Novo']]
}

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const a = k?.poSlugu.get(slug)
  const o = useOpis(a)
  const { dodaj } = useKorpa()
  const [sl, setSl] = useState(0)
  const [kol, setKol] = useState(1)
  useEffect(() => { setSl(0); if (a) setKol(komplet(a)) }, [a?.id])
  useEffect(() => { if (a) document.title = `${a.n} ${a.d} · Auto Bečarević` }, [a])

  // Ista dimenzija, drugi brendovi (gume) ili gume za ovu felgu
  const slicni = useMemo(() => {
    if (!a || !k) return []
    if (a.g) return k.artikli.filter((x) => x.g && x.id !== a.id && x.g.sir === a.g.sir && x.g.vis === a.g.vis && x.g.pr === a.g.pr).sort((x, y) => x.c - y.c)
    if (a.f) return k.artikli.filter((x) => x.f && x.id !== a.id && x.f.inc === a.f.inc && x.f.ras === a.f.ras).slice(0, 4)
    if (a.a) return k.artikli.filter((x) => x.a && x.id !== a.id && Math.abs(x.a.ah - a.a.ah) <= 10).slice(0, 4)
    return k.artikli.filter((x) => x.o === a.o && x.id !== a.id).slice(0, 4)
  }, [a?.id, k])

  if (!k) return <div className="ucitava" aria-busy="true" />
  if (!a) return <Nema />
  const slike = o?.sl?.length ? o.sl : [a.img]
  const max = a.f ? Math.max(1, Math.floor((a.q || 4) / 4)) : a.q || 20
  const odj = k.odjel[a.o]
  const sp = specifikacija(a, k)

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[[odj.n, '/' + a.o], ...(a.g ? [[`${a.g.sir}/${a.g.vis} R${a.g.pr}`, `/gume?sir=${a.g.sir}&vis=${a.g.vis}&pr=${a.g.pr}`]] : []), [a.n]]} />
      <div className="artikal">
        <div className="galerija">
          <div className="galerija-glavna">
            <img src={slika(slike[sl])} alt={`${a.n} ${a.d}`} />
            {a.g && <Sezona s={a.g.sez} />}
          </div>
          {slike.length > 1 && (
            <div className="galerija-male">
              {slike.map((s, i) => <button key={s} className={i === sl ? 'da' : ''} onClick={() => setSl(i)} aria-label={`Slika ${i + 1}`} aria-pressed={i === sl}><img src={slika(s)} alt="" /></button>)}
            </div>
          )}
        </div>
        <div className="artikal-info">
          {a.g ? (
            <>
              <p className="a-brend">{a.g.br}</p>
              <h1>{a.g.mod || a.n}</h1>
              <p className="a-dim">{a.g.sir}/{a.g.vis} R{a.g.pr}{a.g.c ? 'C' : ''}{a.g.li && <span>{a.g.li}{a.g.si}</span>}{a.g.xl ? <span>XL</span> : null}</p>
            </>
          ) : a.f ? (
            <>
              <p className="a-brend">Alu felge · komplet 4 kom</p>
              <h1>{a.f.za ? `Felge za ${a.f.za}` : a.n}</h1>
              <p className="a-dim">{a.f.inc}"{a.f.j ? ` × ${a.f.j}J` : ''}<span>{a.f.ras}</span>{a.f.et != null && <span>ET{a.f.et}</span>}</p>
            </>
          ) : a.a ? (
            <>
              <p className="a-brend">{a.a.br}</p>
              <h1>Akumulator {a.n}</h1>
              <p className="a-dim">{a.a.ah} Ah<span>12 V</span>{a.a.en ? <span>{a.a.en} A</span> : null}</p>
            </>
          ) : <h1>{a.n}</h1>}

          <div className="a-kupi">
            <div className="a-cijena">
              <b>{km(a.c)}</b>
              <span>{a.g ? 'po komadu' : a.f ? 'komplet' : 'po komadu'}</span>
              {a.g && kol > 1 && <span className="a-ukupno">{kol} kom = <b>{km(a.c * kol)}</b></span>}
            </div>
            <p className={'a-stanje' + (a.q === 0 ? ' ne' : '')}><i />{a.q == null || a.f ? 'Na stanju' : a.q === 0 ? 'Trenutno nema' : `Na stanju: ${a.q} kom`}</p>
            <div className="a-dodaj">
              <Kolicina kol={kol} onKol={(n) => setKol(Math.max(1, Math.min(n, max)))} ime={a.n} />
              <button className="dugme dugme-zuto veliko" onClick={() => dodaj(a, kol)}><Ikona ime="korpa" vel={20} />Dodaj u korpu</button>
            </div>
            <ul className="a-prednosti">
              <li><Ikona ime="kamion" vel={18} />Dostava na cijelu BiH, ili preuzimanje u Gračanici</li>
              <li><Ikona ime="novac" vel={18} />Plaćanje pouzećem, karticom ili na račun</li>
              {a.g && <li><Ikona ime="stit" vel={18} />Prije slanja provjerimo dimenziju sa Vama</li>}
            </ul>
          </div>

          <table className="spec">
            <caption className="vidljivo-skriveno">Specifikacija</caption>
            <tbody>{sp.map(([n, v]) => <tr key={n}><th scope="row">{n}</th><td>{v}</td></tr>)}</tbody>
          </table>
        </div>
      </div>

      {a.g && (
        <section className="a-bok">
          <div className="a-bok-guma" aria-hidden="true"><Bok g={a.g} /></div>
          <div>
            <h2>Ovako piše na boku gume</h2>
            <p>Uporedite sa gumom koju sada vozite: <b>{a.g.sir}/{a.g.vis} R{a.g.pr}</b>. Prva tri broja moraju biti ista. Indeks nosivosti i brzine smije biti jednak ili veći od onog u saobraćajnoj dozvoli.</p>
            <Link to="/#kako-citati" className="link-strelica">Kako pročitati oznaku <Ikona ime="strelica" vel={18} /></Link>
          </div>
        </section>
      )}

      {o?.o && (
        <section className="a-opis">
          <h2>Opis</h2>
          {o.o.split('\n').map((r, i) => <p key={i}>{r}</p>)}
        </section>
      )}

      {a.g && slicni.length > 0 && (
        <section className="a-slicni">
          <h2>Ista dimenzija, {slicni.length === 1 ? 'drugi brend' : 'drugi brendovi'}</h2>
          <div className="usporedi" role="table" aria-label={`Gume ${a.d}`}>
            {[a, ...slicni].map((x) => (
              <Link key={x.id} to={'/artikal/' + x.s} className={'usp-red' + (x.id === a.id ? ' ovaj' : '')} role="row">
                <span role="cell"><b>{x.g.br}</b> {x.g.mod}</span>
                <span role="cell"><Sezona s={x.g.sez} malo /></span>
                <span role="cell" className="mono">{x.g.li}{x.g.si}{x.g.xl ? ' XL' : ''}</span>
                <span role="cell" className="usp-c">{km(x.c)}<small>/kom</small></span>
              </Link>
            ))}
          </div>
        </section>
      )}
      {!a.g && slicni.length > 0 && (
        <section className="a-slicni">
          <h2>{a.f ? `Još felgi ${a.f.inc}" ${a.f.ras}` : a.a ? 'Slični akumulatori' : 'Još iz ovog odjela'}</h2>
          <Mreza lista={slicni} />
          {a.f && <p className="a-gume-za"><Link to={`/gume?pr=${a.f.inc}`} className="link-strelica">Gume R{a.f.inc} za ove felge <Ikona ime="strelica" vel={18} /></Link></p>}
        </section>
      )}
    </div>
  )
}
