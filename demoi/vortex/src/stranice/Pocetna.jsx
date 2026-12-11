import { useState } from 'react'
import { Link } from 'react-router-dom'
import Platno from '../dijelovi/Platno.jsx'
import { Uzorci, Kartica, Ikona } from '../dijelovi/Zajednicko.jsx'
import { Klizac, Boje, UMjeri, Nadmadraci } from '../dijelovi/Probaj.jsx'
import { KREVETI, FOTELJE, LAZY, PUF, FIRMA, KM, cijena, proizvod, krevet } from '../podaci.js'
import { useStanje } from '../stanje.jsx'
import { slika } from '../slike.js'

const PRVI = KREVETI.filter((k) => k.recolor)

function PrviEkran() {
  const { stof } = useStanje()
  const [m, setM] = useState('diamond')
  const k = krevet(m)
  const c = cijena({ ...k, vrsta: 'krevet' })
  return (
    <section className="prvi">
      <div className="prvi-tekst">
        <h1>Prvo štof.<br />Onda san.</h1>
        <p>Izaberite štof, mjeru i madrac, pa naručite online. Krojimo ga u svojoj radionici u Tešnju.</p>
        <Link className="dugme veliko" to={`/slozi?m=${m}&s=${stof.id}`} viewTransition>Naručite svoj krevet <Ikona ime="strelica" /></Link>
      </div>
      <figure className="prvi-foto">
        <Platno model={m} boja={stof.hex} alt={`Krevet ${k.ime} u štofu ${stof.ime.toLowerCase()}`} prioritet />
        <figcaption><span><Link to={`/proizvod/${m}`} viewTransition>{k.ime}</Link> <b>{KM(c.iznos)}</b></span><Link className="naruci" to={`/slozi?m=${m}&s=${stof.id}`} viewTransition><Ikona ime="korpa" v={18} />Naruči</Link></figcaption>
      </figure>
      <div className="prvi-modeli" role="group" aria-label="Model na slici">
        {PRVI.map((x) => (
          <button key={x.slug} type="button" aria-pressed={x.slug === m} onClick={() => setM(x.slug)}>{x.ime}</button>
        ))}
      </div>
      <Uzorci klasa="listovi" ime="stof-listovi" />
    </section>
  )
}

export default function Pocetna() {
  const poredak = ['diamond', 'bravo', 'butterfly', 'cloud', 'king', 'laura', 'luna', 'kosmos', 'aria', 'square'].map(proizvod)
  return (
    <>
      <PrviEkran />

      <section className="odjel" aria-labelledby="h-kreveti">
        <header className="naslov">
          <h2 id="h-kreveti">Kreveti iz naše radionice</h2>
          <p>Naručite online. Vlastiti dizajn i proizvodnja, svaki model i po mjeri.</p>
        </header>
        <div className="mreza">
          {poredak.map((p, i) => <Kartica key={p.slug} p={p} velika={i < 2} />)}
        </div>
        <Link className="dugme tanko" to="/ponuda/kreveti" viewTransition>Svih {KREVETI.length} kreveta <Ikona ime="strelica" /></Link>
      </section>

      <section className="odjel na-stofu" aria-labelledby="h-kutija">
        <header className="naslov">
          <h2 id="h-kutija">Pod krevetom stane pola ormara</h2>
          <p>Povucite klizač i otvorite kutiju. Ovo su fotografije iz naše hale.</p>
        </header>
        <div className="kutije">
          <Klizac naziv="Butterfly: dvije kutije" slike={['butterfly', 'butterfly-pola', 'butterfly-otvoren']}
            opisi={['Zatvoren', 'Jedna strana', 'Obje strane']} />
          <Klizac naziv="Cloud: cijela podnica" slike={['cloud', 'cloud-otvoren']} opisi={['Zatvoren', 'Otvoren']} />
        </div>
      </section>

      <section className="odjel" id="madraci" aria-labelledby="h-madraci">
        <header className="naslov">
          <h2 id="h-madraci">Pet madraca, nacrtanih u istoj mjeri</h2>
          <p>Visine i slojevi su iz kataloga. Dodirnite stupac da vidite presjek.</p>
        </header>
        <UMjeri />
        <Nadmadraci />
      </section>

      <section className="odjel" aria-labelledby="h-dnevni">
        <header className="naslov">
          <h2 id="h-dnevni">I za dnevni boravak</h2>
          <p>Fotelje na razvlačenje, lazy bag od mljevene spužve i pufovi po mjeri.</p>
        </header>
        <div className="dnevni">
          <div className="fotelje">
            {FOTELJE.map((f) => (
              <Klizac key={f.slug} naziv={`Fotelja ${f.ime}`} slike={f.koraci} opisi={['Fotelja', 'Razvlačenje', 'Ležaj']} />
            ))}
          </div>
          <Boje p={LAZY} prefiks="lazy" />
          <Boje p={PUF} prefiks="puf" />
        </div>
      </section>

      <Radionica />
    </>
  )
}

export function Radionica() {
  return (
    <section className="odjel radionica" id="radionica" aria-labelledby="h-radionica">
      <header className="naslov">
        <h2 id="h-radionica">Dođite sjesti na krevet</h2>
        <p>Showroom je u sjedištu firme. Pogledajte štofove, probajte madrace i dobijte besplatan savjet.</p>
      </header>
      <div className="radionica-slike">
        <figure className="velika"><img src={slika('zgrada')} alt="Zgrada Vortex namještaja u Poslovnoj zoni Vila u Tešnju" loading="lazy" /><figcaption>Ovdje smo: Poslovna zona Vila 29</figcaption></figure>
        <figure><img src={slika('krojenje')} alt="Dina za stolom za krojenje štofa" loading="lazy" /><figcaption>Dina kroji štof</figcaption></figure>
        <figure><img src={slika('majstor')} alt="Osman u hali sa postoljima kreveta" loading="lazy" /><figcaption>Osman u hali</figcaption></figure>
        <figure><img src={slika('tim')} alt="Ekipa Vortexa" loading="lazy" /><figcaption>Dio ekipe</figcaption></figure>
      </div>
      <div className="posjeta">
        <p><b>{FIRMA.radno}</b><br />{FIRMA.adresa}</p>
        <p>{FIRMA.mobiteli.map((t) => <a key={t.e164} href={`tel:+${t.e164}`}>{t.prikaz}</a>)}</p>
        <a className="dugme" href={FIRMA.mapa} target="_blank" rel="noopener noreferrer">Put do showrooma <Ikona ime="strelica" /></a>
        <p className="sitno">Naše modele možete vidjeti i u salonu Jadrina u Gračanici.</p>
      </div>
    </section>
  )
}
