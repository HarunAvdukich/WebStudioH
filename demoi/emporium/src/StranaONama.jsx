import { useEffect } from 'react'
import './onama.css'
import { poc, OSNOVA, kolicina } from './podaci'
import { GOOGLE, RECENZIJE } from './firma'
import { doma } from './put'
import { Agentice, Recenzija, Simboli } from './Sekcije'

// O nama: mirna strana za čitanje. Sve tvrdnje su sa njihovih stranica O nama, Usluge, Česta pitanja i Kontakt
// (21. 12. 2026), prepričane; broj nekretnina je iz kataloga. Fotografije: njihov auto i agentice. Snimka
// kancelarije nema, pa se uz adresu ne stavlja zgrada iz oglasa.
const USLUGE = [
  ['Kupovina', 'Pažljivo biramo šta ćemo ponuditi, organizujemo obilazak, provjerimo dokumentaciju i pomognemo oko ugovora.'],
  ['Prodaja', 'Nekretninu fotografišemo i snimimo, oglasimo i vodimo pregovore do isplate.'],
  ['Najam', 'Posredujemo u najmu. Za vlasnike naplaćujemo stanarinu, provjeravamo jesu li režije plaćene i brinemo o održavanju.'],
  ['Papiri i pravna pomoć', 'Pripremimo dokumentaciju za notara i uknjižbu. Sa stručnim saradnicima pomažemo i kod legalizacije, etažiranja i parcelacije.'],
  ['Stambeni kredit', 'Posredujemo kod stambenih kredita. U saradnji sa bankama u BiH dobijete informacije o mogućnostima kreditiranja i pomoć kroz cijeli proces.'],
  ['Procjena i savjet', 'Vrijednost procjenjujemo prema tržištu i savjetujemo Vas i kad kupujete i kad prodajete.'],
  ['Adaptacija', 'Za renoviranje sarađujemo s arhitektima, vodoinstalaterima, električarima, stolarima i molerima.'],
]
const KUPOVINA = ['Izaberete nekretninu.', 'Organizujemo obilazak, u terminu koji Vama odgovara.', 'Dobijete vlasničku dokumentaciju, prije bilo kakvog koraka prema kupovini.', 'Pripremimo potpisivanje kupoprodajnog ugovora.', 'Pomognemo oko upisa u zemljišne knjige.']
const PRODAJA = ['Cijenu određujete Vi, a mi Vam kažemo šta pokazuje tržište.', 'Napravimo fotografije i video i oglasimo nekretninu na portalima i društvenim mrežama.', 'Pregovaramo sa kupcima umjesto Vas.', 'Skupimo dokumentaciju i zakažemo notara.', 'Organizujemo isplatu po dogovorenim uslovima.']
const RADNO = [['Ponedjeljak do petak', '9 do 17 h'], ['Subota', '9 do 14 h'], ['Nedjelja', 'zatvoreno']]

export default function StranaONama() {
  useEffect(() => { document.title = 'O nama: ko smo i kako radimo | Emporium Nekretnine Brčko' }, [])
  return (
    <div className="strana-o">
      <section className="o-prvi" aria-labelledby="o-n">
        <div>
          <h1 id="o-n">Agencija iz Brčkog, od 2016.</h1>
          <p className="uvod">Emporium Nekretnine rade od početka 2016. godine. Danas u ponudi imamo {kolicina(poc.ukupno, 'sve')}, a naši agenti iza sebe imaju više od 17 godina iskustva.</p>
          <p>Vodimo Vas kroz kupovinu, prodaju ili najam, od prvog obilaska do papira.</p>
        </div>
        <img src={`${OSNOVA}/velike/47694.webp`} alt="Auto Emporium Nekretnina parkiran ispred kuće" width="1200" height="800" fetchpriority="high" />
      </section>

      <section className="o-usluge" aria-labelledby="o-u">
        <h2 id="o-u">Čime se bavimo</h2>
        <dl>{USLUGE.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </section>

      <section className="o-koraci" aria-labelledby="o-k">
        <h2 id="o-k">Kako to ide</h2>
        <div>
          <h3>Kad kupujete</h3>
          <ol>{KUPOVINA.map((t) => <li key={t}>{t}</li>)}</ol>
          <p className="kosta"><b>Za kupce je naša usluga besplatna.</b></p>
        </div>
        <div>
          <h3>Kad prodajete</h3>
          <ol>{PRODAJA.map((t) => <li key={t}>{t}</li>)}</ol>
          <p className="kosta"><b>Provizija je 3% od postignute cijene, a 2% uz ekskluzivno zastupanje.</b> Plaća se pri potpisivanju prvog pisanog akta ili ugovora. <a href={doma('#prodajete')}>Izračunajte koliko Vam ostaje</a></p>
        </div>
      </section>

      <Agentice />

      <section className="o-dole" aria-label="Kancelarija i recenzije">
        <div className="kanc">
          <h2>Kancelarija</h2>
          <p className="adr">Ive Andrića 11, Brčko</p>
          <dl>{RADNO.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <a className="dugme obris" href={GOOGLE} target="_blank" rel="noopener">Pokaži na karti</a>
        </div>
        <div className="kazu">
          <Simboli />
          <h2>Šta kažu na Googleu</h2>
          {RECENZIJE.slice(1, 3).map((r) => <Recenzija key={r.i} r={r} />)}
          <a href={GOOGLE} target="_blank" rel="noopener">Pročitajte sve recenzije na Googleu</a>
        </div>
      </section>
    </div>
  )
}
