import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { KarticaPrazna } from '../dijelovi/Kartica.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, slika, km, naziv } from '../podaci.js'

// Hero radi i prije nego što stigne katalog.
const IPHONE = [
  { id: 79782772, n: 'Apple iPhone 17 256GB Mist Blue', s: 'apple-iphone-17-256gb-mist-blue-79782772', c: 2104, boja: 'Mist Blue', hex: '#9fb8d6', img: 'slike/79782772-0.webp' },
  { id: 79782770, n: 'Apple iPhone 17 256GB Black', s: 'apple-iphone-17-256gb-black-79782770', c: 2104, boja: 'Black', hex: '#1c1d1f', img: 'slike/79782770-0.webp' },
  { id: 79782784, n: 'Apple iPhone 17 256GB White', s: 'apple-iphone-17-256gb-white-79782784', c: 2104, boja: 'White', hex: '#f1f1ee', img: 'slike/79782784-0.webp' },
]
const HERO_MALI = [
  { id: 80131907, n: 'Roborock Saros 10R', opis: 'Robot usisivač sa stanicom', s: 'roborock-saros-10r-black-80131907', c: 2704.9, img: 'slike/80131907-0.webp' },
  { id: 79755853, n: 'Asus Vivobook 14 Flip', opis: 'OLED ekran na dodir, 32 GB RAM', s: 'asus-vivobook-14-flip-tp3407sa-sg155w-79755853', c: 2904, img: 'slike/79755853-0.webp' },
]
const SLIKA_GRUPE = {
  mobiteli: 'slike/79535836-0.webp', racunari: 'slike/79856349-0.webp', mreza: 'slike/80769572-0.webp',
  tv: 'slike/79831299-0.webp', dom: 'slike/79782996-0.webp',
}
const IZBOR = [
  { n: 'Mobiteli i tableti', ids: [79782772, 79535836, 80717116, 79831483, 79535870, 79535683, 79755659, 79808900] },
  { n: 'Laptopi i monitori', ids: [79755853, 79856349, 79755731, 79755838, 80397097, 79856359, 79808712, 79782316] },
  { n: 'TV i kuhinja', ids: [79830982, 79831299, 79831206, 80513847, 79609190, 79781758, 79782556, 79535581] },
  { n: 'Dom i satovi', ids: [80131907, 79782996, 79557814, 80356004, 79557519, 79557335, 79856380, 80112007] },
  { n: 'Gaming i oprema', ids: [79596385, 79731842, 79597206, 79594798, 79831750, 79855444, 79755318, 79685994] },
]
const POLOVNI = [81643504, 81649526, 81646955, 81758693, 81649114, 81646390]
const MREZA = [80769572, 79755429, 79755533, 80162492, 79686603, 79686771]

function Hero() {
  const { dodaj } = useKorpa()
  const [i, setI] = useState(0)
  const t = IPHONE[i]
  return (
    <section className="hero" aria-labelledby="hero-naslov">
      <div className="omot hero-mreza">
        <div className="hero-tekst ulaz">
          <p className="oko">Vitez · trgovina elektronike od 2014.</p>
          <h1 id="hero-naslov">Mobiteli, laptopi i tehnika za kuću, <em>sa dostavom na cijelu BiH.</em></h1>
          <p className="hero-uvod">Preko 2.000 artikala, od iPhonea 17 do tonera za Vaš printer. Naručite ovdje, a platite kad Vam poštar donese paket.</p>
          <div className="hero-akcije">
            <Link to="/kategorija/mobiteli" className="dugme dugme-lime">Pogledajte ponudu <Ikona ime="strelica" vel={18} /></Link>
            <Link to="/kategorija/toneri" className="dugme dugme-obrub">Nađite toner</Link>
          </div>
          <ul className="hero-cinjenice">
            <li><b>2.000+</b><span>artikala u ponudi</span></li>
            <li><b>18 / 0</b><span>pozitivnih i negativnih ocjena</span></li>
            <li><b>~2 h</b><span>do odgovora na poruku</span></li>
          </ul>
        </div>
        <div className="hero-ploce ulaz ulaz-2">
          <div className="ploca ploca-velika">
            <div className="ploca-vrh"><span className="oznaka">Novo</span><span className="marka svijetla">Apple</span></div>
            <Link to={'/artikal/' + t.s} className="ploca-slika" aria-label={t.n}>
              {IPHONE.map((x, j) => <img key={x.id} src={slika(x.img)} alt={j === i ? x.n : ''} className={j === i ? 'vidljiva' : ''} fetchpriority={j === 0 ? 'high' : 'low'} />)}
            </Link>
            <div className="ploca-dno">
              <div>
                <h2>iPhone 17, 256 GB</h2>
                <div className="boje" role="group" aria-label="Boja">
                  {IPHONE.map((x, j) => (
                    <button key={x.id} type="button" className={'boja' + (j === i ? ' izabrana' : '')} style={{ '--b': x.hex }} aria-label={x.boja} aria-pressed={j === i} onClick={() => setI(j)} />
                  ))}
                  <span className="boja-ime">{t.boja}</span>
                </div>
              </div>
              <div className="ploca-cijena">
                <b>{km(t.c)}</b>
                <button type="button" className="dugme dugme-lime dugme-malo" onClick={() => dodaj(t)}><Ikona ime="korpa" vel={17} /> U korpu</button>
              </div>
            </div>
          </div>
          {HERO_MALI.map((x) => (
            <Link to={'/artikal/' + x.s} className="ploca ploca-mala" key={x.id}>
              <span className="ploca-slika"><img src={slika(x.img)} alt={x.n} /></span>
              <span className="ploca-mala-tekst"><b>{x.n}</b><small>{x.opis}</small><em>{km(x.c)}</em></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Kategorije({ k }) {
  return (
    <section className="odjeljak" aria-labelledby="kat-naslov">
      <div className="omot">
        <div className="odjeljak-glava">
          <h2 id="kat-naslov">Sedam odjela, preko 2.000 artikala</h2>
          <p>Broj pored odjela je broj artikala koje trenutno prodajemo.</p>
        </div>
        <div className="kat-mreza">
          {(k?.kategorije || []).map((g, i) => {
            const img = SLIKA_GRUPE[g.s] || k.artikli.find((a) => a.g === g.s && a.img)?.img
            return (
              <Link key={g.s} to={'/kategorija/' + g.s} className={'kat-ploca kp-' + i}>
                <span className="kat-tekst"><b>{g.n}</b><small>{g.broj} artikala</small>
                  <span className="kat-pod">{g.pod.slice(0, 3).map((p) => p.n).join(' · ')}</span></span>
                {g.s === 'toneri' ? <span className="kat-ikona"><Ikona ime="printer" vel={64} /></span> : <img src={slika(img)} alt="" loading="lazy" />}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Izdvojeno({ k }) {
  const [t, setT] = useState(0)
  const lista = k ? IZBOR[t].ids.map((id) => k.poId.get(id)).filter(Boolean) : []
  return (
    <section className="odjeljak odjeljak-bijeli" aria-labelledby="izd-naslov">
      <div className="omot">
        <div className="odjeljak-glava red">
          <h2 id="izd-naslov">Najtraženije ove sedmice</h2>
          <div className="jezicci" role="tablist" aria-label="Odjel">
            {IZBOR.map((x, i) => (
              <button key={x.n} role="tab" aria-selected={i === t} className={i === t ? 'akt' : ''} onClick={() => setT(i)}>{x.n}</button>
            ))}
          </div>
        </div>
        <div className="mreza-artikala" role="tabpanel" aria-label={IZBOR[t].n}>
          {k ? lista.map((a) => <Kartica key={a.id} a={a} />) : Array.from({ length: 8 }, (_, i) => <KarticaPrazna key={i} />)}
        </div>
      </div>
    </section>
  )
}

function Polovni({ k }) {
  const lista = k ? POLOVNI.map((id) => k.poId.get(id)).filter(Boolean) : []
  return (
    <section className="odjeljak tamni" aria-labelledby="pol-naslov">
      <div className="omot">
        <div className="odjeljak-glava red">
          <div>
            <p className="oko">Polovni iPhone</p>
            <h2 id="pol-naslov">Pregledani telefoni, sa zdravljem baterije na vidiku.</h2>
          </div>
          <p className="desno">Svaki telefon slikamo u radnji. Uz cijenu piše stanje i koliko je baterija još zdrava, pa znate šta kupujete.</p>
        </div>
        <div className="polovni-mreza">
          {lista.map((a) => {
            const bat = parseInt((a.p || '').match(/Baterija (\d+)/)?.[1] || '0', 10)
            return (
              <Link key={a.id} to={'/artikal/' + a.s} className="polovni">
                <span className="polovni-slika"><img src={slika(a.img)} alt={a.n} loading="lazy" /></span>
                <span className="polovni-tijelo">
                  <b>{a.n.replace(/^Apple /, '')}</b>
                  <span className="baterija" style={{ '--p': bat + '%' }}><Ikona ime="baterija" vel={18} /> Baterija {bat}%</span>
                  <span className="polovni-dno"><em>Stanje 10/10</em><strong>{km(a.c)}</strong></span>
                </span>
              </Link>
            )
          })}
        </div>
        <Link to="/kategorija/mobiteli?stanje=polovno" className="dugme dugme-obrub centar">Svi polovni telefoni <Ikona ime="strelica" vel={18} /></Link>
      </div>
    </section>
  )
}

function Toneri({ k }) {
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const broj = k?.grupa.toneri.broj || 383
  return (
    <section className="odjeljak toner-pojas" aria-labelledby="ton-naslov">
      <div className="omot toner-mreza">
        <div>
          <p className="oko tamno">Toneri i tinte</p>
          <h2 id="ton-naslov">Toner za Vaš printer, od {broj} na stanju.</h2>
          <p className="uvod">Upišite oznaku sa kertridža ili model printera. Za firme i škole pripremamo jednu ponudu za sve printere odjednom.</p>
          <form className="toner-forma" onSubmit={(e) => { e.preventDefault(); nav('/kategorija/toneri' + (q.trim() ? '?q=' + encodeURIComponent(q.trim()) : '')) }}>
            <label className="sr" htmlFor="toner-q">Oznaka tonera</label>
            <input id="toner-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="npr. CF259A, TN-2420, MLT-D111" />
            <button className="dugme">Pronađi toner</button>
          </form>
          <div className="cipovi">
            {['HP', 'Canon', 'Brother', 'Samsung', 'Kyocera'].map((b) => <Link key={b} className="cip" to={'/kategorija/toneri?brend=' + b}>{b}</Link>)}
          </div>
        </div>
        <ul className="toner-primjeri" aria-label="Primjeri tonera">
          {(k ? k.artikli.filter((a) => a.g === 'toneri' && ['HP', 'Brother', 'Canon', 'Samsung', 'Kyocera'].includes(a.tb)).filter((a, i, l) => l.findIndex((x) => x.tb === a.tb) === i) : []).map((a) => (
            <li key={a.id}><Link to={'/artikal/' + a.s}><span className="marka">{a.tb}</span><b className="mono">{a.n.replace(/^(Toner|Tinta)\s+/, '')}</b><em>{km(a.c)}</em></Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Istaknuto({ k }) {
  const { dodaj } = useKorpa()
  const a = k?.poId.get(79830982)
  return (
    <section className="odjeljak istaknuto" aria-labelledby="ist-naslov">
      <div className="omot istaknuto-mreza">
        <div className="istaknuto-slika"><img src={slika('slike/79830982-1.webp')} alt="Fobem televizor od 100 inča" loading="lazy" /></div>
        <div className="istaknuto-tekst">
          <p className="oko tamno">Kućni bioskop</p>
          <h2 id="ist-naslov">Televizor od 100 inča za 3.204 KM.</h2>
          <ul className="kvacice">
            <li><Ikona ime="kvacica" vel={18} /> QLED panel i 4K slika, 144 Hz za igrice i sport</li>
            <li><Ikona ime="kvacica" vel={18} /> Google TV: Netflix i YouTube bez dodatnog uređaja</li>
            <li><Ikona ime="kvacica" vel={18} /> Za manju sobu: Hisense od 50 do 65 inča, od 604,90 KM</li>
          </ul>
          <div className="istaknuto-akcije">
            {a && <button className="dugme dugme-lime" onClick={() => dodaj(a)}><Ikona ime="korpa" vel={18} /> Dodaj u korpu</button>}
            <Link to="/kategorija/tv?pod=1748" className="dugme dugme-obrub-tamni">Svi televizori</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Mreza({ k }) {
  const lista = k ? MREZA.map((id) => k.poId.get(id)).filter(Boolean) : []
  return (
    <section className="odjeljak odjeljak-bijeli" aria-labelledby="mr-naslov">
      <div className="omot">
        <div className="odjeljak-glava red">
          <div>
            <p className="oko tamno">Za firme</p>
            <h2 id="mr-naslov">Kamere, ruteri i switchevi za radnju i kancelariju.</h2>
          </div>
          <Link to="/kategorija/mreza" className="dugme dugme-obrub-tamni">Sva mrežna oprema ({k?.grupa.mreza.broj || 229})</Link>
        </div>
        <div className="mreza-artikala sest">{lista.map((a) => <Kartica key={a.id} a={a} />)}</div>
      </div>
    </section>
  )
}

function Kupovina() {
  return (
    <section className="odjeljak" aria-labelledby="kup-naslov">
      <div className="omot">
        <div className="odjeljak-glava"><h2 id="kup-naslov">Kako kupujete kod nas</h2></div>
        <ol className="koraci">
          <li><span className="korak-ik"><Ikona ime="korpa" vel={26} /></span><b>Dodate artikle u korpu</b><p>Ime, telefon i adresa su dovoljni. Bez pravljenja računa i lozinke.</p></li>
          <li><span className="korak-ik"><Ikona ime="poruka" vel={26} /></span><b>Mi potvrdimo narudžbu</b><p>Javljamo se porukom ili pozivom, obično za oko 2 sata.</p></li>
          <li><span className="korak-ik"><Ikona ime="kamion" vel={26} /></span><b>Paket stiže BH Poštom</b><p>Šaljemo na cijelu BiH. Plaćate poštaru kad preuzmete paket.</p></li>
        </ol>
        <div className="ocjene">
          <span className="zvijezde" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Ikona key={i} ime="zvijezda" vel={20} />)}</span>
          <p><b>18 pozitivnih ocjena kupaca na OLX-u, nijedna negativna.</b> Prodajemo preko OLX-a od 2014. godine.</p>
        </div>
      </div>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  return (
    <>
      <Hero />
      <Kategorije k={k} />
      <Izdvojeno k={k} />
      <Polovni k={k} />
      <Toneri k={k} />
      <Istaknuto k={k} />
      <Mreza k={k} />
      <Kupovina />
    </>
  )
}
