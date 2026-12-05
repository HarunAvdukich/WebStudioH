import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { KarticaPrazna } from '../dijelovi/Kartica.jsx'
import BiracVozila from '../dijelovi/BiracVozila.jsx'
import { UpitForma } from '../dijelovi/Upit.jsx'
import { useKatalog, slika, km, odgovara, broj, imeVozila } from '../podaci.js'
import { useVozilo } from '../vozilo.jsx'

// Slika svakog odjela: pravi artikal iz njihove ponude (lokalna webp kopija).
const SLIKA_ODJELA = {
  kocnice: 'slike/39128054-0.webp', ovjes: 'slike/38715794-0.webp', motor: 'slike/72262791-0.webp', filteri: 'slike/39340581-0.webp',
  hladjenje: 'slike/81511794-0.webp', elektrika: 'slike/38718681-0.webp', kvacilo: 'slike/38753869-0.webp', karoserija: 'slike/81447329-0.webp',
  felge: 'slike/75395243-0.webp', ostalo: 'slike/39672285-0.webp',
}
// Artikli na naslovnoj slici, sa cijenom koja vodi na artikal.
const NASLOVNA = [
  { id: 39128054, img: 'slike/39128054-0.webp', klasa: 'nas-disk' },
  { id: 38715794, img: 'slike/38715794-0.webp', klasa: 'nas-amortizer' },
  { id: 38840405, img: 'slike/38840405-0.webp', klasa: 'nas-plocice' },
  { id: 39340581, img: 'slike/39340581-0.webp', klasa: 'nas-filter', bezCijene: true },
]

function Naslovna() {
  const k = useKatalog()
  const marke = k?.marke.length || 30
  return (
    <section className="naslovna" aria-labelledby="nas-n">
      <div className="naslovna-tekst">
        <p className="nadnaslov"><span className="tacka" /> Autodijelovi i servis · Brčko</p>
        <h1 id="nas-n">Pravi dijelovi za <em>Vaše vozilo.</em></h1>
        <p className="naslovna-uvod">Preko {k ? Math.floor(k.ukupno / 100) * 100 : 500} dijelova za {broj(marke, 'marku', 'marke', 'marki')} vozila, od kočnica do felgi. Odaberite vozilo i vidite samo ono što mu odgovara. Šaljemo na cijelu BiH.</p>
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
              {a && !x.bezCijene && <span className="nas-cijena"><small>{a.n}</small><b>{km(a.c)}</b></span>}
            </Link>
          )
        })}
        </div>
        <ul className="naslovna-brojke">
          <li><b>13</b><span>godina na OLX-u</span></li>
          <li><b>105</b><span>pozitivnih ocjena</span></li>
          <li><b>~1,5 h</b><span>do odgovora</span></li>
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
    ['kamion', 'Dostava na cijelu BiH', 'Šaljemo BH Poštom, a u Brčkom preuzmete lično.'],
    ['kartica', 'Kartica ili pouzeće', 'Platite online karticom ili gotovinom kad paket stigne.'],
    ['kljuc', 'Ugradnja u našem servisu', 'Dio koji kupite kod nas možemo i ugraditi.'],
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
  const glavni = ['ovjes', 'kocnice', 'karoserija', 'motor']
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
  const setovi = useMemo(() => {
    if (!k) return []
    const red = ['MALI SERVIS', 'ZUPČASTOG', 'PK REMENA', 'KVAČILA', 'DISKOVI', 'AMORTIZERI', 'LEŽAJ', 'TRAPA', 'HLADNJAK', 'ALTERNATOR', 'DIZNE']
    const mjesto = (a) => { const i = red.findIndex((r) => a.ot.includes(r)); return i < 0 ? 99 : i }
    return k.artikli.filter((a) => a.up && a.img && a.sv).sort((x, y) => mjesto(x) - mjesto(y)).slice(0, 8)
  }, [k])
  if (!setovi.length) return null
  return (
    <section className="setovi" aria-labelledby="set-n">
      <div className="omot">
        <div className="odjeljak-glava red">
          <div>
            <p className="nadnaslov">Na upit</p>
            <h2 id="set-n">Setovi za servis, složeni za Vaš motor</h2>
            <p className="odjeljak-uvod">Za veliki servis, kvačilo ili kočnice dio zavisi od motora i godišta. Pošaljite podatke vozila, a mi složimo set i javimo cijenu.</p>
          </div>
        </div>
        <div className="setovi-mreza">
          {setovi.map((a) => (
            <button key={a.id} className="set" onClick={() => otvoriUpit({ dio: a.n, a })}>
              <img src={slika(a.img)} alt={a.n} loading="lazy" />
              <span className="set-dno"><b>{a.n}</b><span>Pitaj cijenu <Ikona ime="strelica" vel={16} /></span></span>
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

function Servis() {
  const L = ['Mali i veliki servis', 'Zupčasti i PK remen', 'Kočnice, diskovi i pločice', 'Amortizeri i ovjes', 'Kvačilo i zamajac', 'Alternator, anlaser i hlađenje']
  return (
    <section className="servis" id="servis" aria-labelledby="ser-n">
      <div className="omot servis-red">
        <div className="servis-tekst">
          <p className="nadnaslov">Servis u Brčkom</p>
          <h2 id="ser-n">Kupite dio, a mi ga ugradimo.</h2>
          <p>Radionica sa opremom i kvalifikovanim majstorima, uz savjet kako da se auto duže održi. Dijelove za Vaš termin naručimo unaprijed, pa auto ne stoji.</p>
          <ul className="servis-lista">{L.map((x) => <li key={x}><Ikona ime="kvacica" vel={18} />{x}</li>)}</ul>
        </div>
        <ServisForma />
      </div>
    </section>
  )
}

const USLUGE = ['Mali servis (ulje i filteri)', 'Veliki servis (zupčasti remen)', 'Kočnice', 'Ovjes i amortizeri', 'Kvačilo', 'Nešto drugo']
function ServisForma() {
  const k = useKatalog()
  const { voz } = useVozilo()
  const [p, setP] = useState({ usluga: USLUGE[0], vozilo: '', dan: '', ime: '', telefon: '' })
  const [greske, setGreske] = useState({})
  const [poslano, setPoslano] = useState(false)
  useEffect(() => { if (k && voz && !p.vozilo) setP((x) => ({ ...x, vozilo: imeVozila(k, voz) })) }, [k, voz])
  function posalji(e) {
    e.preventDefault()
    const g = {}
    if (p.vozilo.trim().length < 2) g.vozilo = 'Upišite marku i model.'
    if (p.telefon.replace(/\D/g, '').length < 8) g.telefon = 'Upišite broj da potvrdimo termin.'
    setGreske(g)
    if (Object.keys(g).length) { document.getElementById('sf-' + Object.keys(g)[0])?.focus(); return }
    setPoslano(true)
  }
  const polje = (ime) => ({ id: 'sf-' + ime, value: p[ime], 'aria-invalid': !!greske[ime], 'aria-describedby': greske[ime] ? 'sf-g-' + ime : undefined, onChange: (e) => setP({ ...p, [ime]: e.target.value }) })
  return (
    <div className="servis-forma">
      <h3><Ikona ime="kalendar" vel={22} /> Zakažite termin</h3>
      {poslano ? (
        <div className="upit-hvala" role="status">
          <span className="hvala-krug"><Ikona ime="kvacica" vel={30} /></span>
          <h3>Termin je zabilježen</h3>
          <p>Javimo se na {p.telefon} da potvrdimo dan i sat{p.dan ? ` (željeni: ${p.dan})` : ''}.</p>
          <p className="sitno">Skica: zahtjev se ne šalje nikome.</p>
        </div>
      ) : (
        <form className="upit-forma" onSubmit={posalji} noValidate>
          <div className="usluge" role="radiogroup" aria-label="Šta treba uraditi">
            {USLUGE.map((u) => (
              <label key={u} className={'usluga' + (p.usluga === u ? ' akt' : '')}><input type="radio" name="usluga" checked={p.usluga === u} onChange={() => setP({ ...p, usluga: u })} />{u}</label>
            ))}
          </div>
          <div className="polja">
            <div className="polje"><label htmlFor="sf-vozilo">Vozilo</label><input {...polje('vozilo')} placeholder="npr. Škoda Octavia 1.9 TDI" />{greske.vozilo && <p className="greska" id="sf-g-vozilo">{greske.vozilo}</p>}</div>
            <div className="polje"><label htmlFor="sf-dan">Željeni dan <small>nije obavezno</small></label><input {...polje('dan')} type="date" /></div>
            <div className="polje"><label htmlFor="sf-ime">Ime</label><input {...polje('ime')} autoComplete="given-name" /></div>
            <div className="polje"><label htmlFor="sf-telefon">Telefon ili Viber</label><input {...polje('telefon')} type="tel" autoComplete="tel" />{greske.telefon && <p className="greska" id="sf-g-telefon">{greske.telefon}</p>}</div>
          </div>
          <button className="dugme dugme-crveno puno" type="submit">Zatraži termin <Ikona ime="strelica" vel={18} /></button>
        </form>
      )}
    </div>
  )
}

function Sasija() {
  return (
    <section className="omot odjeljak sasija" aria-labelledby="sas-n">
      <div className="sasija-tekst">
        <p className="nadnaslov tamni">Ne nalazite dio?</p>
        <h2 id="sas-n">Pošaljite broj šasije, mi nađemo dio.</h2>
        <p>Na OLX-u imamo dio ponude. Ostalo naručimo od dobavljača, obično za dan ili dva.</p>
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
  useEffect(() => { document.title = 'ZAKIMobil · Autodijelovi i servis · Brčko' }, [])
  useEffect(() => { if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50) }, [hash, k])

  const metlice = k?.artikli.filter((a) => a.k === 2012 && a.b === 'Bosch').slice(0, 4)
  const zaVozilo = voz && k ? k.artikli.filter((a) => !a.up && odgovara(a, voz) === 'da').slice(0, 8) : null
  const novo = k?.artikli.filter((a) => !a.up && a.g !== 'felge' && a.v).slice(0, 8)

  return (
    <>
      <Naslovna />
      <Prednosti />
      {zaVozilo?.length > 0 && <Izlog id="zv-n" nad="Za Vaše vozilo" naslov={`Dijelovi za ${k.marka[voz.m]?.n} ${voz.mo || ''}`} artikli={zaVozilo} link="/dijelovi" linkTekst="Svi za ovo vozilo" />}
      <Odjeli />
      <Setovi />
      <Izlog id="nov-n" nad="Na stanju" naslov="Najnovije u ponudi" artikli={novo} link="/dijelovi" linkTekst="Cijeli katalog" />
      <Marke />
      <Izlog id="met-n" nad="Bosch" naslov="Metlice brisača za Vaš model" artikli={metlice} link="/kategorija/karoserija?pod=2012" linkTekst="Sve metlice" />
      <Servis />
      <Sasija />
    </>
  )
}
