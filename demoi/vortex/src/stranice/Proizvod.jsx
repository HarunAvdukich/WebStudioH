import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Platno from '../dijelovi/Platno.jsx'
import { Uzorci, Cijena, Ikona, Kartica } from '../dijelovi/Zajednicko.jsx'
import { Klizac } from '../dijelovi/Probaj.jsx'
import { PROIZVODI, MADRACI, DIMENZIJE, proizvod, dimenzijeZa, cijena, mjera } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import { slika } from '../slike.js'
import Nema from './Nema.jsx'

export default function Proizvod() {
  const { slug } = useParams()
  const p = proizvod(slug)
  // key: izbor se resetuje kad se otvori drugi proizvod
  return p ? <Sadrzaj key={slug} p={p} /> : <Nema />
}

function Sadrzaj({ p }) {
  const { stof, dodaj } = useStanje()
  const dims = p.vrsta === 'krevet' || p.vrsta === 'madrac' || p.vrsta === 'nadmadrac' ? dimenzijeZa(p) : []
  const [sl, setSl] = useState(0)
  const [dim, setDim] = useState(dims.includes('160×200') ? '160×200' : dims[dims.length - 1] || '')
  const [svoja, setSvoja] = useState('')
  const [boja, setBoja] = useState(p.boje?.[0][1] || '')
  const [pokaziBoju, setPokaziBoju] = useState(false)
  const [mad, setMad] = useState('')
  const [kutije, setKutije] = useState('')

  const poMjeri = dim === 'po-mjeri'
  const svojaOk = mjera(svoja)
  const greska = poMjeri && svoja !== '' && !svojaOk
  const c = cijena(p, dim)
  const tapacirano = p.vrsta === 'krevet' || p.vrsta === 'fotelja' || p.vrsta === 'tabure'
  const slikaBoje = p.boje && `${p.slug === 'lazy-bag' ? 'lazy' : 'puf'}-${p.boje.find(([, n]) => n === boja)[0]}`
  const glavna = pokaziBoju ? slikaBoje : p.slike[sl]

  const uUpit = () => {
    if (poMjeri && !svojaOk) { document.getElementById('svoja')?.focus(); return }
    dodaj({
      slug: p.slug, ime: p.ime, img: slikaBoje || p.slike[0],
      mjera: poMjeri ? `${svojaOk[0]}×${svojaOk[1]} (po mjeri)` : dim || undefined,
      madrac: mad || undefined, boja: boja || undefined,
      stof: tapacirano ? stof.ime : undefined,
      kutije: kutije || undefined,
      cijena: !mad && !poMjeri ? c?.iznos : undefined,
    })
  }

  const slicni = PROIZVODI.filter((x) => x.vrsta === p.vrsta && x.slug !== p.slug).slice(0, 4)

  return (
    <>
      <article className="proizvod">
        <div className="galerija">
          <div className="velika-foto" style={{ viewTransitionName: `foto-${p.slug}`, '--pozadina': p.recolor && sl === 0 ? 'none' : `url(${slika(glavna)})` }}>
            {p.recolor && sl === 0
              ? <Platno model={p.slug} boja={stof.hex} alt={`Krevet ${p.ime} u štofu ${stof.ime.toLowerCase()}`} prioritet />
              : <img src={slika(glavna)} alt={`${p.ime}: ${p.crta}`} />}
          </div>
          {p.slike.length > 1 && (
            <div className="umanjene" role="group" aria-label="Fotografije">
              {p.slike.map((s, i) => (
                <button key={s} type="button" aria-pressed={!pokaziBoju && i === sl} aria-label={`Fotografija ${i + 1}`} onClick={() => { setSl(i); setPokaziBoju(false) }}>
                  <img src={slika(s)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detalji">
          <h1>{p.ime}</h1>
          <p className="crta">{p.crta}</p>
          {p.opis && <p>{p.opis}</p>}
          <Cijena p={p} dimenzija={dim} velika />

          {tapacirano && (
            <div className="izbor">
              <h2>Štof: <span>{stof.ime}</span></h2>
              <Uzorci klasa="kruzici" ime="stof-proizvod" />
              {p.recolor && <p className="sitno">Boje su okvirne. Prave uzorke pogledajte u showroomu.</p>}
            </div>
          )}

          {p.boje && (
            <div className="izbor">
              <h2>Boja</h2>
              <div className="mjere" role="group" aria-label="Boja">
                {p.boje.map(([, n]) => <button key={n} type="button" aria-pressed={boja === n} onClick={() => { setBoja(n); setPokaziBoju(true) }}>{n}</button>)}
              </div>
            </div>
          )}

          {dims.length > 0 && (
            <div className="izbor">
              <h2>Mjera ležaja (cm)</h2>
              <div className="mjere" role="group" aria-label="Mjera ležaja">
                {dims.map((x) => <button key={x} type="button" aria-pressed={dim === x} onClick={() => setDim(x)}>{x}</button>)}
                {p.vrsta !== 'nadmadrac' && <button type="button" aria-pressed={poMjeri} onClick={() => setDim('po-mjeri')}>Po mjeri</button>}
              </div>
              {poMjeri && (
                <label className="polje">
                  <span>Širina × dužina u cm</span>
                  <input id="svoja" inputMode="text" placeholder="165 x 210" value={svoja} onChange={(e) => setSvoja(e.target.value)} aria-invalid={greska} aria-describedby="svoja-pomoc" />
                  <small id="svoja-pomoc" className={greska ? 'greska' : ''}>{greska ? 'Upišite dva broja, npr. 165 x 210 (širina 60 do 220, dužina 140 do 230).' : 'Radimo krevete i madrace po mjeri.'}</small>
                </label>
              )}
            </div>
          )}

          {p.vrsta === 'krevet' && (
            <div className="izbor">
              <h2>Madrac</h2>
              <select value={mad} onChange={(e) => setMad(e.target.value)} aria-label="Madrac uz krevet">
                <option value="">Madrac iz ponude modela</option>
                {MADRACI.map((m) => <option key={m.slug} value={m.ime}>{m.ime}, {m.visina} cm</option>)}
              </select>
              {p.kutije && parseInt(dim, 10) >= 140 && (
                <div className="mjere" role="group" aria-label="Kutije">
                  {['Jedna kutija', 'Dvije kutije'].map((x) => <button key={x} type="button" aria-pressed={kutije === x} onClick={() => setKutije(kutije === x ? '' : x)}>{x}</button>)}
                </div>
              )}
            </div>
          )}

          <div className="radnje">
            <button type="button" className="dugme veliko" onClick={uUpit}><Ikona ime="plus" />Dodaj u upit</button>
            {p.vrsta === 'krevet' && <Link className="dugme tanko" to={`/slozi?m=${p.slug}&s=${stof.id}`} viewTransition>Provjerite stane li u sobu</Link>}
          </div>

          <h2 className="spec-h">Od čega je</h2>
          <ul className="spec">
            {p.spec.map((s) => <li key={s}><Ikona ime="kvacica" v={18} />{s}</li>)}
          </ul>
        </div>
      </article>

      {p.slug === 'butterfly' && <section className="odjel"><Klizac naziv="Otvorite kutije" slike={['butterfly', 'butterfly-pola', 'butterfly-otvoren']} opisi={['Zatvoren', 'Jedna strana', 'Obje strane']} /></section>}
      {p.slug === 'cloud' && <section className="odjel"><Klizac naziv="Otvorite podnicu" slike={['cloud', 'cloud-otvoren']} opisi={['Zatvoren', 'Otvoren']} /></section>}
      {p.koraci && <section className="odjel"><Klizac naziv="Razvucite u ležaj" slike={p.koraci} opisi={['Fotelja', 'Razvlačenje', 'Ležaj']} /></section>}

      {slicni.length > 0 && (
        <section className="odjel">
          <header className="naslov"><h2>Pogledajte i ovo</h2></header>
          <div className="mreza ravna">{slicni.map((x) => <Kartica key={x.slug} p={x} />)}</div>
        </section>
      )}
    </>
  )
}
