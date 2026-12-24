import { useEffect } from 'react'
import './onama.css'
import { poc, OSNOVA, kolicina, uPonudi } from './podaci'
import { doma } from './put'
import { Agentice, Recenzije } from './Sekcije'

// O nama: mirna strana za čitanje. Sve tvrdnje su sa njihovih stranica O nama, Usluge, Česta pitanja i Kontakt
// (21. 12. 2026), prepričane; broj nekretnina je iz kataloga. Fotografije: njihov auto i agentice. Snimka
// kancelarije nema, pa se uz adresu ne stavlja zgrada iz oglasa.
// Tri glavna posla su krupno, svaki sa svojim sljedećim korakom, a ostalo je sitnije ispod.
const GLAVNO = [
  ['Kupovina', 'Pažljivo biramo šta ćemo ponuditi, organizujemo obilazak, provjerimo dokumentaciju i pomognemo oko ugovora.', `${OSNOVA}/nekretnine`, `U prodaji: ${kolicina(uPonudi('prodaja', 'sve'), 'sve')}`],
  ['Prodaja', 'Nekretninu fotografišemo i snimimo, oglasimo i vodimo pregovore do isplate.', doma('#prodajete'), 'Ponudite nekretninu'],
  ['Najam', 'Posredujemo u najmu. Za vlasnike naplaćujemo stanarinu, provjeravamo jesu li režije plaćene i brinemo o održavanju.', `${OSNOVA}/nekretnine?a=najam`, `U najmu: ${kolicina(uPonudi('najam', 'sve'), 'sve')}`],
]
const OSTALO = [
  ['Papiri i pravna pomoć', 'Pripremimo dokumentaciju za notara i uknjižbu. Sa stručnim saradnicima pomažemo i kod legalizacije, etažiranja i parcelacije.'],
  ['Stambeni kredit', 'U saradnji sa bankama u BiH dobijete informacije o mogućnostima kreditiranja i pomoć kroz cijeli proces.'],
  ['Procjena i savjet', 'Vrijednost procjenjujemo prema tržištu i savjetujemo Vas i kad kupujete i kad prodajete.'],
  ['Adaptacija', 'Za renoviranje sarađujemo s arhitektima, vodoinstalaterima, električarima, stolarima i molerima.'],
]
const KUPOVINA = ['Izaberete nekretninu.', 'Organizujemo obilazak, u terminu koji Vama odgovara.', 'Dobijete vlasničku dokumentaciju, prije bilo kakvog koraka prema kupovini.', 'Pripremimo potpisivanje kupoprodajnog ugovora.', 'Pomognemo oko upisa u zemljišne knjige.']
const PRODAJA = ['Cijenu određujete Vi, a mi Vam kažemo šta pokazuje tržište.', 'Napravimo fotografije i video i oglasimo nekretninu na portalima i društvenim mrežama.', 'Pregovaramo sa kupcima umjesto Vas.', 'Skupimo dokumentaciju i zakažemo notara.', 'Organizujemo isplatu po dogovorenim uslovima.']
const Put = ({ n, koraci, children }) => (
  <div className="o-put">
    <h3>{n}</h3>
    <ol>{koraci.map((t) => <li key={t}>{t}</li>)}</ol>
    <p>{children}</p>
  </div>
)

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
        <img src={`${OSNOVA}/velike/46031.webp`} alt="Kuća iz ponude i auto Emporium Nekretnina u dvorištu" width="1200" height="800" fetchpriority="high" />
      </section>

      <section className="o-usluge" aria-labelledby="o-u">
        <h2 id="o-u">Čime se bavimo</h2>
        <div className="o-tri">{GLAVNO.map(([a, b, h, t]) => <div key={a}><h3>{a}</h3><p>{b}</p><a className="veza" href={h}>{t}</a></div>)}</div>
        <dl>{OSTALO.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </section>

      <section className="o-koraci" aria-labelledby="o-k">
        <h2 id="o-k">Kako to ide</h2>
        <Put n="Kad kupujete" koraci={KUPOVINA}><b>Za kupce je naša usluga besplatna.</b></Put>
        <Put n="Kad prodajete" koraci={PRODAJA}><b>Možete nam povjeriti i ekskluzivno zastupanje.</b> Takve nekretnine nudimo samo mi i na sajtu stoje posebno izdvojene.</Put>
      </section>

      <Agentice />
      <Recenzije />
    </div>
  )
}
