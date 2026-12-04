import { Link } from 'react-router-dom'
import { AMBULANTA, USLUGE, RECENZIJE, DANI, RADNO, sat, slika, sljedecaVakcina, danaDo, uDanima, datumLijepo } from '../podaci.js'
import { Ikona } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'
import PorukaPodsjetnik from '../dijelovi/PorukaPodsjetnik.jsx'

export default function Pocetna() {
  const { ljubimci } = useStanje()
  const prvi = ljubimci[0]
  const sljedeca = prvi && sljedecaVakcina(prvi)
  const redoslijed = [1, 2, 3, 4, 5, 6, 0]
  const danas = new Date().getDay()

  return (
    <>
      <section className="hero">
        <div className="omot hero__mreza">
          <div className="hero__tekst">
            <p className="nadnaslov"><Ikona ime="lokacija" velicina={16} />Veterinarska ambulanta u Lukavici</p>
            <h1>Pregled zakažete sami.<br /><em>Na vakcinu</em> Vas podsjetimo mi.</h1>
            <p className="hero__uvod">
              Dr. Milan i tim brinu o psima, mačkama i drugim ljubimcima iz Istočnog Sarajeva i okoline.
              Termin izaberete u minuti, a sedam dana prije vakcine stiže Vam poruka.
            </p>
            <div className="hero__dugmad">
              <Link to="/zakazivanje" className="dugme dugme--glavno dugme--veliko">Zakažite pregled<Ikona ime="strelica" velicina={18} /></Link>
              <a href={`tel:${AMBULANTA.telefonTel}`} className="dugme dugme--obrub dugme--veliko"><Ikona ime="telefon" velicina={18} />{AMBULANTA.telefon}</a>
            </div>
            <a className="ocjena" href={AMBULANTA.maps} target="_blank" rel="noreferrer">
              <span className="ocjena__broj">{AMBULANTA.ocjena}</span>
              <span className="ocjena__zvijezde" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Ikona key={i} ime="zvijezda" velicina={16} />)}</span>
              <span>{AMBULANTA.recenzija} recenzija na Google mapama</span>
            </a>
          </div>
          <div className="hero__slika">
            <div className="luk">
              <img src={slika('dr-milan-macka')} alt="Dr. Milan pregleda mačku u ambulanti Vetanova" width="1100" height="1290" fetchpriority="high" />
            </div>
            {sljedeca && (
              <Link to="/karton" className="lebdi lebdi--vakcina">
                <span className="lebdi__ikona"><Ikona ime="zvono" velicina={18} /></span>
                <span><small>Sljedeća vakcina · {prvi.ime}</small><b>{datumLijepo(sljedeca.datum)}, {uDanima(danaDo(sljedeca.datum))}</b><small className="ok"><Ikona ime="kvacica" velicina={13} />Podsjetnik uključen</small></span>
              </Link>
            )}
            <div className="lebdi lebdi--dezurni">
              <small>Dežurni telefon</small>
              <b>{AMBULANTA.dezurni[0]}</b>
            </div>
          </div>
        </div>
      </section>

      <section className="traka-info" aria-label="Osnovne informacije">
        <div className="omot traka-info__red">
          <div><Ikona ime="sat" /><span><b>Pon do pet 08 do 16</b><small>Subota 08 do 14</small></span></div>
          <div><Ikona ime="lokacija" /><span><b>{AMBULANTA.adresa}</b><small>Lukavica, Istočno Novo Sarajevo</small></span></div>
          <div><Ikona ime="telefon" /><span><b>Dežurni: {AMBULANTA.dezurni.join(' · ')}</b><small>Hitni slučajevi i van radnog vremena</small></span></div>
          <div><Ikona ime="torba" /><span><b>Pet shop u ambulanti</b><small>Hrana i oprema, rezervišete online</small></span></div>
        </div>
      </section>

      <section className="sekcija" id="usluge">
        <div className="omot">
          <div className="sekcija__glava">
            <p className="nadnaslov">Usluge</p>
            <h2>Od prve vakcine do operacije, na jednom mjestu</h2>
            <p>Prvo pregled, pa terapija prema nalazu. Ne radimo ništa što ljubimcu ne treba.</p>
          </div>
          <div className="usluge">
            {USLUGE.map((u) => (
              <Link key={u.id} to={`/zakazivanje?razlog=${u.id === 'rendgen' || u.id === 'infuzija' ? 'pregled' : u.id}`} className="usluga">
                <span className="usluga__ikona"><Ikona ime={u.ikona} velicina={26} /></span>
                <h3>{u.naziv}</h3>
                <p>{u.opis}</p>
                <span className="usluga__dalje">Zakažite<Ikona ime="strelica" velicina={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sekcija sekcija--tamna" id="podsjetnik">
        <div className="omot podsjetnik">
          <div className="podsjetnik__tekst">
            <p className="nadnaslov nadnaslov--svijetao">Karton ljubimca</p>
            <h2>Vakcina više neće proći nezapaženo</h2>
            <ol className="koraci">
              <li><b>Upišete ljubimca</b><span>Ime, vrsta i datum zadnje vakcine. Ostalo pratimo mi.</span></li>
              <li><b>Sedam dana prije stiže poruka</b><span>Na WhatsApp, sa slobodnim terminom koji Vam odgovara.</span></li>
              <li><b>Potvrdite jednom riječju</b><span>Odgovorite DA i termin je Vaš. Bez zvanja i čekanja na vezu.</span></li>
            </ol>
            <Link to="/karton" className="dugme dugme--svijetlo dugme--veliko">Otvorite karton ljubimca<Ikona ime="strelica" velicina={18} /></Link>
          </div>
          <div className="podsjetnik__telefon">
            <PorukaPodsjetnik ljubimac={prvi?.ime || 'Bobi'} datum={sljedeca?.datum} vakcina={sljedeca?.naziv || 'godišnja vakcina'} />
          </div>
        </div>
      </section>

      <section className="sekcija" id="doktor">
        <div className="omot doktor">
          <div className="doktor__slike">
            <img className="doktor__glavna" src={slika('dr-milan-infuzija')} alt="Dr. Milan stavlja infuziju psu" loading="lazy" width="899" height="1200" />
            <img className="doktor__mala" src={slika('pas-infuzija')} alt="Pas na infuziji, miran na stolu za pregled" loading="lazy" width="800" height="1139" />
          </div>
          <div className="doktor__tekst">
            <p className="nadnaslov">Ko radi kod nas</p>
            <h2>„Mogu Vam uzeti pare, ali mi nije cilj.“</h2>
            <p className="doktor__uvod">
              Tako je dr. Milan rekao vlasnici malteza koja je bila sigurna da treba rendgen. Dao je infuziju,
              rekao da prate psa, a rendgen samo ako ne bude bolje. Dok je stigla kući, pas je bio dobro.
            </p>
            <p>
              Ljudi nam se vraćaju godinama zbog toga: sve objasnimo, terapiju određujemo prema nalazu
              i dostupni smo i poslije radnog vremena, na dežurni telefon.
            </p>
            <ul className="cinjenice">
              <li><b>{AMBULANTA.ocjena}</b><span>prosjek na Googleu</span></li>
              <li><b>{AMBULANTA.recenzija}</b><span>recenzija vlasnika</span></li>
              <li><b>6 dana</b><span>u sedmici otvoreno</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sekcija sekcija--krem" id="recenzije">
        <div className="omot">
          <div className="sekcija__glava sekcija__glava--red">
            <div>
              <p className="nadnaslov">Recenzije</p>
              <h2>Šta kažu vlasnici</h2>
            </div>
            <a className="dugme dugme--obrub" href={AMBULANTA.maps} target="_blank" rel="noreferrer">Sve recenzije na Googleu<Ikona ime="strelica" velicina={16} /></a>
          </div>
          <div className="recenzije">
            {RECENZIJE.map((r, i) => (
              <figure key={i} className={`recenzija ${i === 0 ? 'recenzija--velika' : ''}`}>
                <span className="recenzija__zvijezde" aria-label="5 od 5">{[0, 1, 2, 3, 4].map((k) => <Ikona key={k} ime="zvijezda" velicina={14} />)}</span>
                <blockquote>{r.tekst}</blockquote>
                <figcaption>Google recenzija · {r.kad}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sekcija" id="shop">
        <div className="omot shop-najava">
          <div className="shop-najava__slike">
            <img src={slika('shop-gosbi')} alt="Police sa hranom i poslasticama Gosbi u ambulanti" loading="lazy" width="900" height="1358" />
            <img src={slika('shop-premil')} alt="Hrana za pse Premil na polici" loading="lazy" width="900" height="1438" />
          </div>
          <div className="shop-najava__tekst">
            <p className="nadnaslov">Pet shop u ambulanti</p>
            <h2>Hrana koju preporučimo, spremna kad dođete</h2>
            <p>Premil, Gosbi i poslastice za trening. Rezervišite online, mi spremimo, a Vi preuzmete uz pregled ili kad prolazite.</p>
            <Link to="/shop" className="dugme dugme--glavno dugme--veliko">Pogledajte ponudu<Ikona ime="strelica" velicina={18} /></Link>
          </div>
        </div>
      </section>

      <section className="sekcija sekcija--krem" id="kontakt">
        <div className="omot kontakt">
          <div className="kontakt__tekst">
            <p className="nadnaslov">Kontakt</p>
            <h2>Nađite nas u Lukavici</h2>
            <p className="kontakt__adresa">{AMBULANTA.adresa}<br />{AMBULANTA.mjesto}</p>
            <dl className="sati">
              {redoslijed.map((d) => (
                <div key={d} className={d === danas ? 'danas' : ''}><dt>{DANI[d]}</dt><dd>{RADNO[d] ? `${sat(RADNO[d][0])} do ${sat(RADNO[d][1])}` : 'zatvoreno'}</dd></div>
              ))}
            </dl>
            <div className="kontakt__hitno">
              <Ikona ime="telefon" />
              <div><b>Hitan slučaj van radnog vremena?</b><span>Pozovite dežurni: {AMBULANTA.dezurni.map((t, i) => <span key={t}>{i > 0 && ' ili '}<a href={`tel:+387${t.replace(/\D/g, '').slice(1)}`}>{t}</a></span>)}</span></div>
            </div>
            <div className="hero__dugmad">
              <a className="dugme dugme--glavno" href={AMBULANTA.maps} target="_blank" rel="noreferrer"><Ikona ime="lokacija" velicina={18} />Upute do ambulante</a>
              <a className="dugme dugme--obrub" href={`https://wa.me/${AMBULANTA.whatsapp}`} target="_blank" rel="noreferrer"><Ikona ime="poruka" velicina={18} />WhatsApp</a>
            </div>
          </div>
          <div className="kontakt__slike">
            <img src={slika('izlog')} alt="Izlog ambulante Vetanova sa natpisom i dežurnim telefonima" loading="lazy" width="1400" height="1050" />
            <iframe title="Mapa: Veterinarska ambulanta Vetanova" src={AMBULANTA.mapaUgradi} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  )
}
