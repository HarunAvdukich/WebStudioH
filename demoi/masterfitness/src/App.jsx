import { useEffect, useState } from 'react'
import {
  FIRMA, wa, ZONE, CLANARINE, TRAJANJA, cijena, km, DANI, PROGRAMI, FILTERI, MAMA, KORACI, RECENZIJE, ISTICU, NAGRADE,
} from './podaci.js'

const slika = (ime) => `${import.meta.env.BASE_URL}slike/${ime}`

// Koja zona je trenutno na ekranu: ona čiji vrh je zadnji prošao trećinu visine
function useZona() {
  const [zona, setZona] = useState('sala')
  useEffect(() => {
    const prati = () => {
      let tu = ZONE[0].id
      for (const z of ZONE) {
        const el = document.getElementById(z.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 3) tu = z.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) tu = ZONE.at(-1).id
      setZona(tu)
    }
    prati()
    window.addEventListener('scroll', prati, { passive: true })
    window.addEventListener('resize', prati)
    return () => {
      window.removeEventListener('scroll', prati)
      window.removeEventListener('resize', prati)
    }
  }, [])
  return zona
}

function Stub({ zona }) {
  // na telefonu je stub vodoravna traka, pa aktivna zona mora ostati vidljiva
  useEffect(() => {
    const a = document.querySelector('.stub a[aria-current="true"]')
    const traka = a?.parentElement
    if (traka && traka.scrollWidth > traka.clientWidth) traka.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' })
  }, [zona])
  return (
    <nav className="stub" aria-label="Zone teretane">
      <div className="stub-lista">
        {ZONE.map((z) => (
          <a key={z.id} href={`#${z.id}`} aria-current={zona === z.id}>
            <b>{z.br}</b>
            <span>{z.ime}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}

function Zaglavlje() {
  return (
    <header className="vrh">
      <a href="#sala" className="logo"><img src={slika('logo.svg')} alt="Master Fitness" width="132" height="44" /></a>
      <a className="vrh-tel" href={`tel:+${FIRMA.wa}`}>{FIRMA.tel}</a>
      <a className="dugme malo" href="#clanarine">Učlani se</a>
    </header>
  )
}

function Zona({ id, ime, className = '', children }) {
  const z = ZONE.find((x) => x.id === id)
  return (
    <section id={id} className={`zona ${className}`} aria-labelledby={`${id}-naslov`}>
      <div className="zona-glava">
        <span className="broj" aria-hidden="true">{z.br}</span>
        <h2 id={`${id}-naslov`}>{ime}</h2>
      </div>
      {children}
    </section>
  )
}

function Sala({ biraj }) {
  const termini = ['jutarnja', 'dnevna8', 'puna'].map((id) => CLANARINE.find((c) => c.id === id))
  return (
    <section id="sala">
      <div className="ulaz">
        <picture>
          <source media="(max-width: 759px)" srcSet={slika('sala-m.webp')} />
          <img src={slika('sala.webp')} alt="Sala Master Fitnessa: sprave Matrix, drveni pod i numerisani stubovi" fetchpriority="high" />
        </picture>
        <div className="ulaz-tekst">
          <span className="broj veliki" aria-hidden="true">01</span>
          <h1>Master your fitness.</h1>
          <p>750 m² sprava, kardio zona i funkcionalna dvorana na Putu za Aluminij u Mostaru. Fitness radi 0–24.</p>
          <div className="radnje">
            <a className="dugme" href="#clanarine">Izaberi članarinu</a>
            <a className="dugme prazno" href="#treneri">Besplatan termin s trenerom</a>
          </div>
        </div>
        <div className="termini" role="group" aria-label="Kada treniraš">
          {termini.map((c) => (
            <a key={c.id} href="#clanarine" onClick={() => biraj(c.id)}>
              <span>{c.ime} <em>{c.kad}</em></span>
              <b>{km(c.km)}</b>
            </a>
          ))}
        </div>
      </div>

      <div className="o-sali">
        <div>
          <h2>Samostalno ili s trenerom.</h2>
          <p>Sprave, slobodni utezi i rekviziti na 750 kvadrata. Brojevi na stubovima pomažu da se brzo snađeš, a trener ti prvi put sve pokaže.</p>
          <p className="ocjena"><b>{FIRMA.ocjena}</b> na Google mapama, {FIRMA.recenzija} recenzija</p>
        </div>
        <img src={slika('utezi.webp')} alt="Potisak bučicama na kosoj klupi" loading="lazy" width="640" height="800" />
        <img src={slika('funkcionalna.webp')} alt="Funkcionalna dvorana s veslačem i utezima" loading="lazy" width="640" height="800" />
      </div>
    </section>
  )
}

function Kardio() {
  return (
    <Zona id="kardio" ime="Kardio uz prozore." className="tamna">
      <p className="uvod">Trake, eliptični trenažeri i bicikli poredani uz staklo. Prije posla ili poslije ponoći, sala je otvorena.</p>
      <img className="siroka" src={slika('trake.webp')} alt="Niz traka za trčanje uz velike prozore" loading="lazy" width="1400" height="955" />
      <div className="par">
        <img src={slika('elipticki.webp')} alt="Eliptični trenažeri kod stuba 02" loading="lazy" width="640" height="800" />
        <img src={slika('pogled.webp')} alt="Hodanje na traci s pogledom na brda oko Mostara" loading="lazy" width="640" height="800" />
      </div>
    </Zona>
  )
}

function Grupni() {
  const [filter, setFilter] = useState('svi')
  const [odabran, setOdabran] = useState('training')
  const vidljivi = PROGRAMI.filter((p) => filter === 'svi' || p.grupa === filter)
  const p = vidljivi.find((x) => x.id === odabran) || vidljivi[0]
  const sati = ['18:00', '19:00', '20:00']
  return (
    <Zona id="grupni" ime="Treniraj u ekipi." className="lime">
      <div className="izbor" role="group" aria-label="Filter programa">
        {FILTERI.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.ime}</button>
        ))}
      </div>

      <div className="raspored">
        <div className="mreza" role="group" aria-label="Raspored po danima">
          <span />
          {DANI.map((d) => <span key={d} className="dan">{d}</span>)}
          {sati.map((sat) => (
            <div key={sat} className="red">
              <span className="sat">{sat}</span>
              {DANI.map((d, i) => (
                <span key={d} className="polje">
                  {vidljivi.filter((x) => x.sat === sat && x.dani.includes(i)).map((x) => (
                    <button key={x.id} type="button" aria-pressed={p.id === x.id} aria-label={`${x.ime}, ${d} u ${sat}`} onClick={() => setOdabran(x.id)}>
                      {x.ime}
                    </button>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="program" aria-live="polite">
          <h3>{p.ime}</h3>
          <p className="kad">{p.dani.map((i) => DANI[i]).join(', ')} u {p.sat}</p>
          <p>{p.opis}</p>
          <p>Trener: <b>{p.trener}</b></p>
          <p className="iznos"><b>{km(p.km)}</b> {p.za}</p>
          <a className="dugme crno" href={wa(`Zdravo, zanima me ${p.ime} (${p.sat}). Ima li mjesta?`)} target="_blank" rel="noopener">Prijavi se na WhatsApp</a>
        </div>
      </div>

      <img className="siroka" src={slika('ekipa.webp')} alt="Ekipa poslije grupnog treninga ispred natpisa Master your fitness" loading="lazy" width="1200" height="900" />

      <div className="mama">
        <div>
          <h3>Mama Fitness</h3>
          <p>Programe vodi Antonija Martinović, mag. sportsko-medicinskog treninga.</p>
        </div>
        <ul>
          {MAMA.map((m) => (
            <li key={m.ime}>
              <div><b>{m.ime}</b><span>{m.opis}</span></div>
              <b className="iznos">{km(m.km)}</b>
            </li>
          ))}
        </ul>
      </div>
    </Zona>
  )
}

// sljedećih pet radnih dana, od sutra
function radniDani() {
  const out = []
  const d = new Date()
  while (out.length < 5) {
    d.setDate(d.getDate() + 1)
    const w = d.getDay()
    if (w !== 0 && w !== 6) out.push(`${DANI[w - 1]} ${d.getDate()}. ${d.getMonth() + 1}.`)
  }
  return out
}

function PrviTermin() {
  const [dani] = useState(radniDani)
  const [dan, setDan] = useState(dani[0])
  const [sat, setSat] = useState('10:00')
  return (
    <Zona id="treneri" ime="Kreni bez pritiska." className="bijela">
      <p className="uvod">Prvi termin s trenerom je besplatan. Ne moraš znati koristiti sprave, ni biti u formi da bi krenuo/la.</p>
      <div className="prvi">
        <ol>
          {KORACI.map((k, i) => (
            <li key={k}><b>{String(i + 1).padStart(2, '0')}</b>{k}</li>
          ))}
        </ol>
        <div className="rezervacija">
          <h3>Rezerviši termin</h3>
          <p>Radnim danom od 08:00 do 14:00</p>
          <div className="izbor" role="group" aria-label="Dan">
            {dani.map((d) => <button key={d} type="button" aria-pressed={dan === d} onClick={() => setDan(d)}>{d}</button>)}
          </div>
          <div className="izbor" role="group" aria-label="Vrijeme">
            {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00'].map((s) => <button key={s} type="button" aria-pressed={sat === s} onClick={() => setSat(s)}>{s}</button>)}
          </div>
          <a className="dugme puno" href={wa(`Zdravo, želim besplatan termin s trenerom: ${dan} u ${sat}.`)} target="_blank" rel="noopener">Pošalji za {dan} u {sat}</a>
        </div>
      </div>
    </Zona>
  )
}

function Clanarine({ vrsta, biraj }) {
  const [mj, setMj] = useState(1)
  const c = CLANARINE.find((x) => x.id === vrsta)
  const r = cijena(c, mj)
  const trajanje = c.popust ? mj : null
  const poruka = `Zdravo, želim članarinu "${c.ime}" (${c.kad})${trajanje ? `, ${trajanje} mj` : ''}, ${km(r.ukupno)}.`
  return (
    <Zona id="clanarine" ime="Plati kad treniraš." className="tamna">
      <div className="cjenik">
        <ul role="radiogroup" aria-label="Članarina">
          {CLANARINE.map((x) => (
            <li key={x.id}>
              <button type="button" role="radio" aria-checked={x.id === vrsta} onClick={() => biraj(x.id)}>
                <span><b>{x.ime}</b> {x.kad}</span>
                <b>{km(x.km)}</b>
              </button>
            </li>
          ))}
        </ul>
        <div className="racun" aria-live="polite">
          <h3>{c.ime}, {c.kad}</h3>
          {c.popust ? (
            <div className="izbor" role="group" aria-label="Trajanje">
              {TRAJANJA.map((t) => (
                <button key={t.mj} type="button" aria-pressed={mj === t.mj} onClick={() => setMj(t.mj)}>
                  {t.mj} mj{t.p ? <small>−{t.p}%</small> : null}
                </button>
              ))}
            </div>
          ) : null}
          <p className="ukupno">{km(r.ukupno)}</p>
          <p>{r.usteda ? `${km(r.mjesecno)} mjesečno, ušteda ${km(r.usteda)}` : c.popust ? 'za jedan mjesec' : 'jednokratno'}</p>
          <a className="dugme puno" href={wa(poruka)} target="_blank" rel="noopener">Javi se za učlanjenje</a>
          <p className="sitno">Učlanjenje na info pultu: pon–pet 08–14 i 16–21. Heroes Membership za policiju, vatrogasce i hitnu pomoć: −25%.</p>
        </div>
      </div>
    </Zona>
  )
}

function Clan() {
  const [bodovi, setBodovi] = useState(340)
  const [dolasci, setDolasci] = useState(11)
  const [prijavljen, setPrijavljen] = useState(false)
  const sljedeca = NAGRADE.find((n) => n.bodova > bodovi)
  return (
    <div className="moj-mreza">
      <div className="telefon">
        <p className="primjer">Primjer, izmišljen član</p>
        <div className="dani">
          <b>18</b>
          <span>dana do isteka<br />Bez ograničenja, 0–24</span>
          <i style={{ '--v': '60%' }} />
        </div>
        <dl>
          <div><dt>Bodovi</dt><dd>{bodovi}</dd></div>
          <div><dt>Dolasci ovaj mjesec</dt><dd>{dolasci}</dd></div>
          <div><dt>Sljedeći trening</dt><dd>Training Camp, sri 18:00</dd></div>
        </dl>
        <button type="button" className="dugme puno" disabled={prijavljen} onClick={() => { setPrijavljen(true); setBodovi((b) => b + 10); setDolasci((d) => d + 1) }}>
          {prijavljen ? 'Dolazak upisan, +10 bodova' : 'Upiši današnji dolazak'}
        </button>
        <button type="button" className="dugme puno prazno tamno" onClick={() => setBodovi((b) => b + 100)}>Preporuči prijatelja, +100</button>
      </div>
      <div>
        <h3>Bodovi se pretvaraju u nagrade</h3>
        <ul className="nagrade">
          {NAGRADE.map((n) => (
            <li key={n.bodova} data-ima={bodovi >= n.bodova}>
              <b>{n.bodova}</b>
              <span>{n.ime}</span>
              <em>{bodovi >= n.bodova ? 'Otključano' : `još ${n.bodova - bodovi}`}</em>
            </li>
          ))}
        </ul>
        <p>{sljedeca ? `Do sljedeće nagrade fali ${sljedeca.bodova - bodovi} bodova.` : 'Sve nagrade su otključane.'} Nagrade i vrijednost bodova određujete vi.</p>
      </div>
    </div>
  )
}

function Vlasnik() {
  const [poslano, setPoslano] = useState([])
  return (
    <div className="vlasnik">
      <p className="primjer">Primjer, izmišljeni podaci</p>
      <dl className="brojke">
        <div><dt>Dolazaka danas</dt><dd>86</dd></div>
        <div><dt>Aktivnih članova</dt><dd>312</dd></div>
        <div><dt>Ističe ovaj tjedan</dt><dd>{ISTICU.length}</dd></div>
      </dl>
      <h3>Kome ističe članarina</h3>
      <ul>
        {ISTICU.map((c) => (
          <li key={c.ime}>
            <b>{c.ime}</b>
            <span>{c.clanarina}</span>
            <em>{c.dana === 1 ? 'sutra' : `za ${c.dana} dana`}</em>
            <button type="button" disabled={poslano.includes(c.ime)} onClick={() => setPoslano((p) => [...p, c.ime])}>
              {poslano.includes(c.ime) ? 'Podsjetnik spreman' : 'Podsjeti'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Moj() {
  const [pogled, setPogled] = useState('clan')
  return (
    <Zona id="moj" ime="Članarina i bodovi u telefonu." className="stubna">
      <p className="uvod">Prijedlog proširenja stranice. Član vidi dokle mu traje članarina i skuplja bodove, a vi vidite kome ističe.</p>
      <div className="izbor" role="group" aria-label="Pogled">
        <button type="button" aria-pressed={pogled === 'clan'} onClick={() => setPogled('clan')}>Šta vidi član</button>
        <button type="button" aria-pressed={pogled === 'vlasnik'} onClick={() => setPogled('vlasnik')}>Šta vidite vi</button>
      </div>
      {pogled === 'clan' ? <Clan /> : <Vlasnik />}
    </Zona>
  )
}

function Dolazak() {
  return (
    <Zona id="dolazak" ime="Put za Aluminij bb." className="tamna">
      <div className="dolazak">
        <div>
          <dl>
            <div><dt>Fitness</dt><dd>0–24, 7 dana u tjednu</dd></div>
            <div><dt>Info pult</dt><dd>pon–pet 08–14 i 16–21</dd></div>
            <div><dt>Telefon</dt><dd><a href={`tel:+${FIRMA.wa}`}>{FIRMA.tel}</a></dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${FIRMA.mail}`}>{FIRMA.mail}</a></dd></div>
          </dl>
          <div className="radnje">
            <a className="dugme" href={FIRMA.mapa} target="_blank" rel="noopener">Otvori na mapi</a>
            <a className="dugme prazno" href={FIRMA.ig} target="_blank" rel="noopener">Instagram</a>
            <a className="dugme prazno" href={FIRMA.fb} target="_blank" rel="noopener">Facebook</a>
          </div>
        </div>
        <div>
          <h3>{FIRMA.ocjena} od 5 na Google mapama</h3>
          {RECENZIJE.map((r) => (
            <figure key={r.ko}>
              <blockquote>{r.tekst}</blockquote>
              <figcaption>{r.ko}, Google recenzija</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <footer>
        <img src={slika('logo.svg')} alt="" width="132" height="44" loading="lazy" />
        <p>Skica koju je za Master Fitness napravio <a href="https://hunar.ba/?utm_source=demo-masterfitness">Hunar</a>. Nije službena stranica.</p>
      </footer>
    </Zona>
  )
}

export default function App() {
  const zona = useZona()
  const [vrsta, biraj] = useState('puna')
  return (
    <>
      <Zaglavlje />
      <Stub zona={zona} />
      <main>
        <Sala biraj={biraj} />
        <Kardio />
        <Grupni />
        <PrviTermin />
        <Clanarine vrsta={vrsta} biraj={biraj} />
        <Moj />
        <Dolazak />
      </main>
      <div className="traka">
        <a href={`tel:+${FIRMA.wa}`}>Pozovi</a>
        <a href={wa('Zdravo, imam pitanje o članarini.')} target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </>
  )
}
