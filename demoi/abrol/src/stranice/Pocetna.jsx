import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { KarticaPrazna } from '../dijelovi/Kartica.jsx'
import BiracVozila from '../dijelovi/BiracVozila.jsx'
import { UpitForma } from '../dijelovi/Upit.jsx'
import { useKatalog, slika, cijena, odgovara, broj, vozilaKratko } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'

// Slika svakog odjela: pravi artikal iz njihove ponude (lokalna webp kopija).
const SLIKA_ODJELA = {
  svjetla: 'slike/65006619-0.webp', ovjes: 'slike/67076193-0.webp', kvacilo: 'slike/67796345-0.webp', kocnice: 'slike/67391830-0.webp',
  karoserija: 'slike/65506829-0.webp', motor: 'slike/64854856-0.webp', servis: 'slike/67038093-0.webp', kamioni: 'slike/81752903-0.webp',
  vozila: 'slike/81775111-0.webp', ostalo: 'slike/81728071-0.webp',
}
// Setovi na upit sa dobrim slikama (bez logotipa marke umjesto dijela).
const SETOVI = [66551272, 65469997, 43093129, 65432696, 66809271, 65838513, 62591956, 64852179]
// Artikli na naslovnoj slici, sa cijenom koja vodi na artikal.
const NASLOVNA = [
  { id: 67391830, img: 'slike/67391830-0.webp', klasa: 'nas-disk' },
  { id: 67076193, img: 'slike/67076193-0.webp', klasa: 'nas-amortizer' },
  { id: 81730766, img: 'slike/81730766-0.webp', klasa: 'nas-plocice' },
  { id: 67038093, img: 'slike/67038093-0.webp', klasa: 'nas-filter', bezCijene: true },
]

function Naslovna() {
  const k = useKatalog()
  const marke = k?.marke.length || 30
  return (
    <section className="naslovna" aria-labelledby="nas-n">
      <div className="naslovna-tekst">
        <p className="nadnaslov"><span className="tacka" /> Novi autodijelovi · Mostar</p>
        <h1 id="nas-n">Od fara do kvačila, <em>za Vaše vozilo.</em></h1>
        <p className="naslovna-uvod">Preko {k ? (Math.floor(k.ukupno / 100) * 100).toLocaleString('de-DE') : '1.700'} dijelova za {broj(marke, 'marku', 'marke', 'marki')} vozila: farovi i štopke, amortizeri, kvačila, kočnice i dijelovi za kamione. Odaberite vozilo i vidite samo ono što mu odgovara.</p>
        <div className="naslovna-birac">
          <p className="birac-naslov"><Ikona ime="auto" vel={20} /> Za koje vozilo tražite dio?</p>
          <BiracVozila id="nb" />
          <BezModela />
        </div>
      </div>
      <div className="naslovna-slika">
        <div className="nas-scena">
        <div className="naslovna-mreza" aria-hidden="true" />
        {NASLOVNA.map((x) => {
          const a = k?.poId.get(x.id)
          return (
            <Link key={x.id} to={a ? '/artikal/' + a.s : '/dijelovi'} className={'nas-predmet ' + x.klasa}>
              <img src={slika(x.img)} alt={a?.n || ''} fetchpriority={x.klasa === 'nas-disk' ? 'high' : undefined} />
              {a && !x.bezCijene && <span className="nas-cijena"><small>{a.n}</small><b>{cijena(a)}</b></span>}
            </Link>
          )
        })}
        </div>
        <ul className="naslovna-brojke">
          <li><b>{k ? k.ukupno.toLocaleString('de-DE') : '1.781'}</b><span>oglas na PIK-u</span></li>
          <li><b>2021.</b><span>od tada na PIK-u</span></li>
          <li><b>~6 min</b><span>do odgovora na PIK-u</span></li>
        </ul>
      </div>
    </section>
  )
}

function BezModela() {
  const { otvoriUpit } = useVozilo()
  return (
    <p className="bez-modela">
      Ne znate tačan model ili motor? <button className="link-dugme svijetli" onClick={() => otvoriUpit({})}>Pošaljite broj šasije <Ikona ime="strelica" vel={15} /></button>
    </p>
  )
}

function Prednosti() {
  const L = [
    ['sasija', 'Provjera po broju šasije', 'Prije slanja provjerimo da dio odgovara baš Vašem autu.'],
    ['poruka', 'Brz odgovor na upit', 'Na PIK-u u prosjeku odgovaramo za nekoliko minuta.'],
    ['lokacija', 'Mostar i cijela BiH', 'Preuzmite u Mostaru ili dogovorite slanje na adresu.'],
    ['kamion', 'Putnička i teretna', 'VW, Audi, Škoda i Peugeot, ali i MAN, Scania i DAF.'],
  ]
  return (
    <section className="omot prednosti" aria-label="Zašto kod nas">
      {L.map(([i, n, t]) => (
        <div key={n} className="prednost"><span className="prednost-ik"><Ikona ime={i} vel={22} /></span><div><h2>{n}</h2><p>{t}</p></div></div>
      ))}
    </section>
  )
}

function Odjeli() {
  const k = useKatalog()
  if (!k) return null
  const glavni = ['svjetla', 'ovjes', 'kvacilo', 'kocnice']
  const red = [...glavni, ...k.kategorije.map((g) => g.s).filter((s) => !glavni.includes(s))]
  return (
    <section className="omot odjeljak" aria-labelledby="odj-n">
      <div className="odjeljak-glava red">
        <div><p className="nadnaslov tamni">Katalog</p><h2 id="odj-n">Dijelovi po sistemu vozila</h2></div>
        <Link to="/dijelovi" className="link-strelica">Svih {k.ukupno} dijelova <Ikona ime="strelica" vel={16} /></Link>
      </div>
      <div className="odjeli">
        {red.map((s, i) => {
          const g = k.grupa[s]
          return (
            <Link key={s} to={'/kategorija/' + s} className={'odjel' + (i < 2 ? ' veliki' : '')}>
              <div className="odjel-tekst">
                <h3>{g.n}</h3>
                <p>{broj(g.broj, 'dio', 'dijela', 'dijelova')}</p>
                {i < 2 && <ul>{g.pod.slice(0, 4).map((p) => <li key={p.id}>{p.n}</li>)}</ul>}
              </div>
              <img src={slika(SLIKA_ODJELA[s])} alt="" loading="lazy" />
              <span className="odjel-strelica" aria-hidden="true"><Ikona ime="strelica" vel={18} /></span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function Marke() {
  const k = useKatalog()
  const { setVoz } = useVozilo()
  const nav = useNavigate()
  if (!k) return null
  return (
    <section className="marke-traka" aria-labelledby="mar-n">
      <div className="omot">
        <div className="odjeljak-glava">
          <p className="nadnaslov tamni">Po marki</p>
          <h2 id="mar-n">Dijelovi za {k.marke.length} marki vozila</h2>
        </div>
        <ul className="marke">
          {k.marke.slice(0, 18).map((m) => (
            <li key={m.s}>
              <button onClick={() => { setVoz({ m: m.s }); nav('/dijelovi') }}>
                <b>{m.n}</b><small>{broj(m.broj, 'dio', 'dijela', 'dijelova')}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Setovi() {
  const k = useKatalog()
  const { otvoriUpit } = useVozilo()
  const setovi = k ? SETOVI.map((id) => k.poId.get(id)).filter(Boolean) : []
  if (!setovi.length) return null
  return (
    <section className="setovi" aria-labelledby="set-n">
      <div className="omot">
        <div className="odjeljak-glava red">
          <div>
            <p className="nadnaslov">Na upit</p>
            <h2 id="set-n">Kvačilo, kočnice i veliki servis za Vaš motor</h2>
            <p className="odjeljak-uvod">Kod ovih setova dio zavisi od motora i godišta. Pošaljite podatke vozila, a mi provjerimo set i javimo cijenu.</p>
          </div>
        </div>
        <div className="setovi-mreza">
          {setovi.map((a) => (
            <button key={a.id} className="set" onClick={() => otvoriUpit({ dio: a.n, a })}>
              <img src={slika(a.img)} alt={a.n} loading="lazy" />
              <span className="set-dno"><b>{a.n}<small>{vozilaKratko(k, a, 1)}</small></b><span>Pitaj cijenu <Ikona ime="strelica" vel={16} /></span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Izlog({ naslov, nad, artikli, link, linkTekst, id }) {
  return (
    <section className="omot odjeljak" aria-labelledby={id}>
      <div className="odjeljak-glava red">
        <div><p className="nadnaslov tamni">{nad}</p><h2 id={id}>{naslov}</h2></div>
        {link && <Link to={link} className="link-strelica">{linkTekst} <Ikona ime="strelica" vel={16} /></Link>}
      </div>
      <div className="mreza-artikala">
        {artikli ? artikli.map((a) => <Kartica key={a.id} a={a} />) : Array.from({ length: 4 }, (_, i) => <KarticaPrazna key={i} />)}
      </div>
    </section>
  )
}

// Oglasi "dijelovi za model": jedan klik otvara upit za taj auto.
function PoModelu() {
  const k = useKatalog()
  const { otvoriUpit } = useVozilo()
  if (!k) return null
  const l = k.artikli.filter((a) => a.g === 'vozila' && a.n.startsWith('Dijelovi za ') && a.v?.[0].includes(':'))
  const vidjeni = new Set()
  const modeli = k.marke.flatMap((m) => l.filter((a) => a.v[0].startsWith(m.s + ':')).slice(0, 4))
    .filter((a) => !vidjeni.has(a.n) && vidjeni.add(a.n)).slice(0, 18)
  if (!modeli.length) return null
  return (
    <section className="servis" aria-labelledby="mod-n">
      <div className="omot">
        <div className="odjeljak-glava red">
          <div className="servis-tekst">
            <p className="nadnaslov">Po modelu</p>
            <h2 id="mod-n">Tražite više dijelova za isti auto?</h2>
            <p>Odaberite model i napišite šta Vam treba. Odgovorimo jednom porukom, sa cijenama.</p>
          </div>
          <Link to="/kategorija/vozila" className="link-strelica svijetli">Svi modeli <Ikona ime="strelica" vel={16} /></Link>
        </div>
        <ul className="modeli">
          {modeli.map((a) => (
            <li key={a.id}><button onClick={() => otvoriUpit({ dio: a.n, a })}><b>{a.n.replace('Dijelovi za ', '')}</b><Ikona ime="strelica" vel={16} /></button></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Sasija() {
  return (
    <section className="omot odjeljak sasija" id="sasija" aria-labelledby="sas-n">
      <div className="sasija-tekst">
        <p className="nadnaslov tamni">Ne nalazite dio?</p>
        <h2 id="sas-n">Pošaljite broj šasije, mi nađemo dio.</h2>
        <p>Na PIK-u nije sve. Za dio koji ne vidite pošaljite broj šasije, pa provjerimo i javimo cijenu.</p>
        <ol className="koraci">
          <li><span><b>Broj šasije</b> je u saobraćajnoj dozvoli, polje E. Ima 17 znakova.</span></li>
          <li><span><b>Mi provjerimo</b> koji dio tačno ide na Vaš motor i godište.</span></li>
          <li><span><b>Javimo cijenu i rok</b>, a Vi odlučite. Bez obaveze.</span></li>
        </ol>
      </div>
      <div className="sasija-forma"><UpitForma id="sa" /></div>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  const { voz } = useVozilo()
  const { hash } = useLocation()
  useEffect(() => { document.title = 'ABROL · Autodijelovi · Mostar' }, [])
  useEffect(() => { if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50) }, [hash, k])

  const svjetla = k?.artikli.filter((a) => a.g === 'svjetla' && !a.up && a.img).slice(0, 4)
  const zaVozilo = voz && k ? k.artikli.filter((a) => !a.up && odgovara(a, voz) === 'da').slice(0, 8) : null
  const novo = k?.artikli.filter((a) => !a.up && a.img && a.v && a.g !== 'vozila' && a.g !== 'svjetla').slice(0, 8)

  return (
    <>
      <Naslovna />
      <Prednosti />
      {zaVozilo?.length > 0 && <Izlog id="zv-n" nad="Za Vaše vozilo" naslov={`Dijelovi za ${k.marka[voz.m]?.n} ${voz.mo || ''}`} artikli={zaVozilo} link="/dijelovi" linkTekst="Svi za ovo vozilo" />}
      <Odjeli />
      <Setovi />
      <Izlog id="nov-n" nad="Sa cijenom" naslov="Najnovije u ponudi" artikli={novo} link="/dijelovi" linkTekst="Cijeli katalog" />
      <Marke />
      <Izlog id="sv-n" nad="Rasvjeta" naslov="Farovi i štop lampe" artikli={svjetla} link="/kategorija/svjetla" linkTekst="Sva svjetla" />
      <PoModelu />
      <Sasija />
    </>
  )
}
