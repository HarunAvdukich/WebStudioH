// "Složite svoj krevet": štof, model, mjera, madrac i provjera stane li u sobu.
// Izbor je u adresi, pa se link može poslati nekome na mišljenje.
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Platno from '../dijelovi/Platno.jsx'
import { Uzorci, Ikona } from '../dijelovi/Zajednicko.jsx'
import { KREVETI, MADRACI, KM, DOPLATA, cijena, krevet, madrac, dimenzijeZa, mjera, prostor } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import { slika } from '../slike.js'

export default function Slozi() {
  const { stof, setStof, dodaj } = useStanje()
  const [q, setQ] = useSearchParams()
  const k = krevet(q.get('m')) || krevet('diamond')
  const dims = dimenzijeZa(k)
  const dq = q.get('d') || ''
  const poMjeri = dq === 'po-mjeri'
  const dim = dims.includes(dq) || poMjeri ? dq : dims.includes('160×200') ? '160×200' : dims[dims.length - 1]
  const [svoja, setSvoja] = useState(q.get('sv') || '')
  const md = madrac(q.get('md'))
  const brojevi = poMjeri ? mjera(svoja) : mjera(dim)
  const greska = poMjeri && svoja !== '' && !brojevi
  const idi = useNavigate()
  const c = cijena({ ...k, vrsta: 'krevet' }, { dim, svoja: brojevi || undefined, madrac: md?.slug })

  const postavi = (kljuc, v) => setQ((p) => { const n = new URLSearchParams(p); if (v) n.set(kljuc, v); else n.delete(kljuc); return n }, { replace: true, preventScrollReset: true })
  useEffect(() => { postavi('s', stof.id) }, [stof.id])

  const uKorpu = (odmah) => {
    if (!brojevi) { document.getElementById('svoja-k')?.focus(); return }
    dodaj({ slug: k.slug, ime: k.ime, img: k.slike[0], stof: stof.ime, mjera: `${brojevi[0]}×${brojevi[1]}${poMjeri ? ' (po mjeri)' : ''}`, madrac: md?.ime, jed: c.iznos, probna: c.probna }, { otvori: !odmah })
    if (odmah) idi('/narudzba', { viewTransition: true })
  }

  return (
    <section className="slozi">
      <div className="pregled">
        {k.recolor
          ? <Platno model={k.slug} boja={stof.hex} alt={`Krevet ${k.ime} u štofu ${stof.ime.toLowerCase()}`} prioritet />
          : <div className="cijela-slika"><img src={slika(k.slike[0])} alt={`Krevet ${k.ime}`} /></div>}
        <p className="pregled-traka" aria-live="polite">
          <b>{k.ime}</b>
          <span>{brojevi ? `${brojevi[0]}×${brojevi[1]}` : 'mjera?'}</span>
          <span>{stof.ime}</span>
          {md && <span>{md.ime}</span>}
          {!k.recolor && <em>Za ovaj model boju na slici ne mijenjamo.</em>}
          <Podijeli ime={k.ime} />
        </p>
      </div>

      <div className="koraci">
        <h1>Složite svoj krevet</h1>

        <section aria-labelledby="k1">
          <h2 id="k1">1. Štof</h2>
          <Uzorci klasa="kruzici" ime="stof-slozi" onIzbor={setStof} />
          <p className="sitno">Boje su okvirne. Prave uzorke pogledajte u showroomu.</p>
        </section>

        <section aria-labelledby="k2">
          <h2 id="k2">2. Model</h2>
          <div className="modeli" role="group" aria-label="Model kreveta">
            {KREVETI.map((x) => (
              <button key={x.slug} type="button" aria-pressed={x.slug === k.slug} onClick={() => postavi('m', x.slug)}>
                <img src={slika(x.slike[0])} alt="" loading="lazy" />
                <span>{x.ime}</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="k3">
          <h2 id="k3">3. Mjera ležaja</h2>
          <div className="mjere" role="group" aria-label="Mjera ležaja">
            {dims.map((x) => <button key={x} type="button" aria-pressed={dim === x} onClick={() => postavi('d', x)}>{x}</button>)}
            <button type="button" aria-pressed={poMjeri} onClick={() => postavi('d', 'po-mjeri')}>Po mjeri</button>
          </div>
          {poMjeri && (
            <label className="polje">
              <span>Širina × dužina u cm</span>
              <input id="svoja-k" placeholder="165 x 210" value={svoja} onChange={(e) => { setSvoja(e.target.value); postavi('sv', e.target.value) }} aria-invalid={greska} />
              {greska && <small className="greska">Upišite dva broja, npr. 165 x 210 (širina 60 do 220, dužina 140 do 230).</small>}
            </label>
          )}
        </section>

        <section aria-labelledby="k4">
          <h2 id="k4">4. Madrac</h2>
          <div className="mjere" role="group" aria-label="Madrac">
            <button type="button" aria-pressed={!md} onClick={() => postavi('md', '')}>Uz model</button>
            {MADRACI.map((x) => <button key={x.slug} type="button" aria-pressed={md?.slug === x.slug} onClick={() => postavi('md', x.slug)}>{x.ime}<span>{x.visina} cm{DOPLATA[x.slug] ? `, +${KM(DOPLATA[x.slug])}` : ''}</span></button>)}
          </div>
          {md && <p className="sitno">{md.crta} {md.tvrdoca}. <Link to={`/proizvod/${md.slug}`}>Detalji madraca</Link></p>}
        </section>

        <section aria-labelledby="k5">
          <h2 id="k5">5. Stane li u sobu?</h2>
          {brojevi ? <Soba dim={brojevi} /> : <p>Upišite mjeru kreveta u trećem koraku.</p>}
        </section>

        <div className="radnje lijepljivo">
          <p className="cijena" aria-live="polite"><b>{KM(c.iznos)}</b>{c.stara && <s>{KM(c.stara)}</s>}{c.probna && <small>probna cijena</small>}</p>
          <button type="button" className="dugme" onClick={() => uKorpu(false)}><Ikona ime="korpa" />U korpu</button>
          <button type="button" className="dugme tanko" onClick={() => uKorpu(true)}>Kupite odmah</button>
        </div>
      </div>
    </section>
  )
}

// Cijeli izbor je u adresi: kupac ga pošalje ukućanima ili nama.
function Podijeli({ ime }) {
  const [poruka, setPoruka] = useState('')
  const javi = (t) => { setPoruka(t); setTimeout(() => setPoruka(''), 2500) }
  const klik = async () => {
    const url = location.href
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: `Vortex krevet ${ime}`, url })
      else { await navigator.clipboard.writeText(url); javi('Link kopiran') }
    } catch (e) {
      if (e?.name !== 'AbortError') javi('Kopirajte adresu') // AbortError: kupac je odustao
    }
  }
  return (
    <button type="button" className="podijeli" onClick={klik}>
      <Ikona ime={poruka === 'Link kopiran' ? 'kvacica' : 'podijeli'} v={18} /><span role="status">{poruka || 'Podijelite'}</span>
    </button>
  )
}

// Tlocrt sobe u mjeri. Krevet se pomjera mišem, prstom ili strelicama.
function Soba({ dim }) {
  const [soba, setSoba] = useState({ s: 320, d: 360 })
  const [pomak, setPomak] = useState(null)
  const svg = useRef(null)
  const hvat = useRef(null)
  const sredina = Math.max(0, (soba.s - dim[0] - 8) / 2)
  const p = prostor(soba, dim, pomak ?? sredina)
  const uCm = (e) => {
    const r = svg.current.getBoundingClientRect()
    const mj = Math.max((soba.s + 40) / r.width, (soba.d + 40) / r.height)
    return e.clientX * mj
  }
  const polje = (kljuc, naziv) => (
    <label className="polje">
      <span>{naziv} (cm)</span>
      <input type="number" inputMode="numeric" min="150" max="900" step="10" value={soba[kljuc] || ''}
        onChange={(e) => setSoba((s) => ({ ...s, [kljuc]: Math.min(900, Number(e.target.value)) }))} />
    </label>
  )
  const valjana = soba.s >= 100 && soba.d >= 100
  const tijesno = p.stane && (p.dno < 60 || Math.max(p.lijevo, p.desno) < 60)
  return (
    <div className="soba">
      <div className="soba-polja">{polje('s', 'Širina zida iza uzglavlja')}{polje('d', 'Dužina sobe')}</div>
      {valjana && (
        <>
          <svg ref={svg} viewBox={`-20 -20 ${soba.s + 40} ${soba.d + 40}`} role="img" aria-label={`Tlocrt sobe ${soba.s} puta ${soba.d} cm sa krevetom`}>
            <rect className="zid" x="0" y="0" width={soba.s} height={soba.d} />
            <g className={`lezaj${p.stane ? '' : ' ne'}`} transform={`translate(${p.x} 0)`} tabIndex={0} role="slider" aria-label="Položaj kreveta uz zid" aria-valuemin={0} aria-valuemax={Math.max(0, soba.s - p.sirina)} aria-valuenow={Math.round(p.x)} aria-valuetext={`${Math.round(p.lijevo)} cm lijevo, ${Math.round(p.desno)} cm desno`}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); hvat.current = { x: uCm(e), p: p.x } }}
              onPointerMove={(e) => { if (hvat.current) setPomak(Math.round(hvat.current.p + uCm(e) - hvat.current.x)) }}
              onPointerUp={() => { hvat.current = null }}
              onKeyDown={(e) => { const k = { ArrowLeft: -10, ArrowRight: 10 }[e.key]; if (k) { e.preventDefault(); setPomak(Math.max(0, Math.min(soba.s - p.sirina, p.x + k))) } }}>
              <rect className="ram" width={p.sirina} height={p.duzina} rx="6" />
              <rect className="uzglavlje" width={p.sirina} height="12" rx="3" />
              <rect className="jastuk" x={p.sirina * 0.08} y="24" width={p.sirina * (dim[0] >= 120 ? 0.38 : 0.84)} height="34" rx="12" />
              {dim[0] >= 120 && <rect className="jastuk" x={p.sirina * 0.54} y="24" width={p.sirina * 0.38} height="34" rx="12" />}
              <text x={p.sirina / 2} y={p.duzina / 2 + 20} textAnchor="middle">{dim[0]}×{dim[1]}</text>
            </g>
          </svg>
          <p className={`ocjena${!p.stane || tijesno ? ' pazi' : ''}`} role="status">
            {!p.stane
              ? `Ne stane: krevet sa ramom zauzima oko ${p.sirina}×${p.duzina} cm.`
              : <>Lijevo <b>{Math.round(p.lijevo)} cm</b>, desno <b>{Math.round(p.desno)} cm</b>, ispred <b>{Math.round(p.dno)} cm</b>. {tijesno ? 'Tijesno: za prolaz treba oko 60 cm.' : 'Ima dovoljno mjesta za prolaz.'}</>}
          </p>
          <p className="sitno">Mjere rama su okvirne. Tačne potvrđujemo prije izrade.</p>
        </>
      )}
    </div>
  )
}
