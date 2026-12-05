import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { Mreza } from '../dijelovi/Kartica.jsx'
import { useKatalog, slika, km, broj } from '../podaci.js'

// Parovi sa lokalnim slikama (slike.py): naslovna, linije i "slikano uživo".
export const NASLOVNA = [73249949, 78261797, 72883595]
export const LINIJA_SL = { tn: 73250025, scorpion: 73251406, shox: 78261688, '9060': 72883412, ugg: 73252046 }
export const POL_SL = { muske: 73248302, zenske: 73247531 }
export const UZIVO = [78261797, 72882728, 78261836, 72883595]

function nadji(k, id) { return k.artikli.find((a) => a.id === id) }

function Naslovna({ k }) {
  const sl = NASLOVNA.map((id) => nadji(k, id)).filter(Boolean)
  return (
    <section className="naslovna omot" aria-labelledby="nas-n">
      <div className="nas-tekst">
        <p className="nad">Bijeljina · {k.ukupno} modela u ponudi</p>
        <h1 id="nas-n">Originalne patike, <em>u kutiji sa tagom.</em></h1>
        <p className="uvod">Nike Air Max TN, Shox TL i Scorpion, New Balance 9060 i UGG. Svaki par slikamo uživo. Naručeno do 13 h šaljemo isti dan, a paket otvarate pre plaćanja.</p>
        <div className="nas-dugmad">
          <Link to="/muske" className="dugme">Muške patike <Ikona ime="strelica" vel={18} /></Link>
          <Link to="/zenske" className="dugme dugme-obrub">Ženske patike</Link>
        </div>
        <dl className="nas-brojke">
          <div><dt>Modela</dt><dd>{k.ukupno}</dd></div>
          <div><dt>Cene od</dt><dd>{km(Math.min(...k.artikli.map((a) => a.c)))}</dd></div>
          <div><dt>Dostava</dt><dd>24 do 48 h</dd></div>
        </dl>
      </div>
      <div className="nas-slike">
        {sl.map((a, i) => (
          <Link key={a.id} to={'/patike/' + a.s} className={'nas-sl s' + i}>
            <img src={slika(a.sl[0])} alt={`${a.n} ${a.cw}`} fetchpriority={i === 0 ? 'high' : undefined} />
            <span className="nas-oznaka"><b>{a.n}</b>{a.cw} · {km(a.c)}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function Linije({ k }) {
  return (
    <section className="omot odjeljak" aria-labelledby="lin-n">
      <div className="odj-glava">
        <h2 id="lin-n">Izaberite model</h2>
        <Link to="/sve" className="link-strelica">Svi modeli <Ikona ime="strelica" vel={17} /></Link>
      </div>
      <div className="linije">
        {k.linije.map((l) => {
          const a = nadji(k, LINIJA_SL[l.s]) || k.artikli.find((x) => x.l === l.s)
          return (
            <Link key={l.s} to={'/model/' + l.s} className="linija">
              <span className="linija-sl"><img src={slika(a.sl[0])} alt="" loading="lazy" /></span>
              <small>{l.b}</small>
              <b>{l.n}</b>
              <span>{broj(l.broj, 'model', 'modela', 'modela')} · od {km(l.od)}</span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function Novo({ k }) {
  const [pol, setPol] = useState('muske')
  const lista = useMemo(() => k.artikli.filter((a) => a.p === pol && a.v === 'patike').slice(0, 8), [k, pol])
  return (
    <section className="omot odjeljak" aria-labelledby="nov-n">
      <div className="odj-glava">
        <h2 id="nov-n">Novo u ponudi</h2>
        <div className="prekidac" role="group" aria-label="Za koga">
          {[['muske', 'Muške'], ['zenske', 'Ženske']].map(([v, n]) => (
            <button key={v} type="button" aria-pressed={pol === v} onClick={() => setPol(v)}>{n}</button>
          ))}
        </div>
      </div>
      <Mreza lista={lista} pol={false} />
      <p className="centar-link"><Link to={'/' + pol} className="dugme dugme-obrub">Sve {pol === 'muske' ? 'muške' : 'ženske'} patike <Ikona ime="strelica" vel={18} /></Link></p>
    </section>
  )
}

function Polovi({ k }) {
  return (
    <section className="omot polovi" aria-label="Muške i ženske">
      {[['muske', 'Za njega', 'Muške patike'], ['zenske', 'Za nju', 'Ženske patike i UGG']].map(([p, nad, n]) => {
        const a = nadji(k, POL_SL[p]) || k.artikli.find((x) => x.p === p)
        const b = k.artikli.filter((x) => x.p === p).length
        return (
          <Link key={p} to={'/' + p} className="pol-panel">
            <img src={slika(a.sl[1] || a.sl[0])} alt="" loading="lazy" />
            <span className="pol-tekst"><small>{nad}</small><b>{n}</b><span>{broj(b, 'model', 'modela', 'modela')} <Ikona ime="strelica" vel={18} /></span></span>
          </Link>
        )
      })}
    </section>
  )
}

function Uzivo({ k }) {
  const parovi = UZIVO.map((id) => nadji(k, id)).filter(Boolean)
  const sl = parovi.flatMap((a) => a.sl.slice(1, 3).map((s) => [a, s])).slice(0, 6)
  return (
    <section className="uzivo" aria-labelledby="uz-n">
      <div className="omot uzivo-mreza">
        <div className="uzivo-tekst">
          <p className="nad">Slikano uživo</p>
          <h2 id="uz-n">Par sa slike je <em>par koji dobijate.</em></h2>
          <p>Sve slike su naše. Svaki par slikamo u ruci, sa kutijom, tagom i serijskim brojem, pa vidite tačno ono što stiže na Vašu adresu.</p>
          <ul className="cinjenice">
            <li><Ikona ime="kutija" vel={20} /><span><b>Originalna kutija i tag</b>Uz račun, serijski broj i QR kod.</span></li>
            <li><Ikona ime="sat" vel={20} /><span><b>Isti dan na put</b>Za narudžbe do 13 h.</span></li>
            <li><Ikona ime="oko" vel={20} /><span><b>Otvorite pre plaćanja</b>Plaćate kad vidite par.</span></li>
          </ul>
        </div>
        <div className="uzivo-slike">
          {sl.map(([a, s], i) => (
            <Link key={i} to={'/patike/' + a.s} className="uz-sl"><img src={slika(s)} alt={`${a.n} ${a.cw}, detalj`} loading="lazy" /></Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Zima({ k }) {
  const lista = k.artikli.filter((a) => a.l === 'ugg').slice(0, 4)
  if (!lista.length) return null
  return (
    <section className="omot odjeljak" aria-labelledby="zi-n">
      <div className="odj-glava">
        <div><p className="nad">Za hladne dane</p><h2 id="zi-n">UGG čizme i papuče</h2></div>
        <Link to="/model/ugg" className="link-strelica">Svi UGG modeli <Ikona ime="strelica" vel={17} /></Link>
      </div>
      <div className="mreza">{lista.map((a) => <Kartica key={a.id} a={a} pol={false} />)}</div>
    </section>
  )
}

function Naruciti() {
  const K = [
    ['Izaberite model i broj', 'Tabela brojeva je uz svaki model. Ako niste sigurni, pišite nam dužinu stopala.'],
    ['Pošaljite narudžbu', 'Ime, adresa i telefon. Javimo se da potvrdimo broj pre slanja.'],
    ['Otvorite pa platite', 'Kurir stiže za 24 do 48 sati. Paket otvarate, pa plaćate pouzećem.'],
  ]
  return (
    <section className="omot odjeljak naruciti" id="kako-naruciti" aria-labelledby="kn-n">
      <h2 id="kn-n">Kako naručiti</h2>
      <ol className="koraci">
        {K.map(([n, t], i) => <li key={n}><span className="korak-br">0{i + 1}</span><b>{n}</b><p>{t}</p></li>)}
      </ol>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  useEffect(() => { document.title = 'M&A Fashion · Originalne patike · Bijeljina' }, [])
  if (!k) return <div className="ucitava omot" aria-busy="true" />
  return (
    <>
      <Naslovna k={k} />
      <Linije k={k} />
      <Novo k={k} />
      <Polovi k={k} />
      <Uzivo k={k} />
      <Zima k={k} />
      <Naruciti />
    </>
  )
}
