import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Auto from '../dijelovi/Auto.jsx'
import IzborVozila from '../dijelovi/IzborVozila.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
import { useKatalog, slika, odgovara, imaModel, dijelova, tisuce } from '../podaci.js'
import { useVozilo, imeVozila } from '../vozilo.jsx'
import { FIRMA, whatsapp } from '../firma.js'
import { Strelica, WhatsApp } from '../ikone.jsx'

const NASLOVNE = { rasvjeta: ['stop', 'far'], branici: ['branik'], limarija: ['blatobran'], retrovizori: ['retrovizor', 'staklo'], tockovi: ['gume'], unutrasnjost: ['patosnice'], servis: ['kvacilo'] }
const MODELI = [['vw', 'Golf 5'], ['vw', 'Golf 6'], ['vw', 'Golf 7'], ['vw', 'Passat'], ['skoda', 'Octavia'], ['audi', 'A4'], ['audi', 'A6'], ['bmw', 'Serija 3'], ['mercedes', 'C klasa'], ['opel', 'Astra'], ['renault', 'Megane'], ['peugeot', '308']]
const BRENDOVI = ['Sachs', 'LuK', 'Continental', 'Mann-Filter', 'Castrol', 'Marelli', 'Depo', 'Gledring', 'Rigum']

// Po jedan od svake vrste, sa cijenom, da izlog pokaže širinu ponude
function izlog(lista, n) {
  const po = {}
  for (const a of lista) if (a.c && a.img) (po[a.vr] ||= []).push(a)
  const redom = ['far', 'stop', 'branik', 'patosnice', 'kvacilo', 'felge', 'retrovizor', 'blatobran', 'maska', 'remen', 'hauba', 'maglenka', 'gume', 'izolacija', 'zastita', 'staklo', 'lajsna', 'veznilim', 'greda', 'rucke', 'ratkape', 'filter', 'ostalo', 'zmigavac']
  const out = []
  for (let krug = 0; out.length < n && krug < 8; krug++) for (const v of redom) if (po[v]?.[krug] && out.length < n) out.push(po[v][krug])
  return out
}

function Upit({ k }) {
  const { vozilo } = useVozilo()
  const [f, setF] = useState({ dio: '', auto: '', sasija: '' })
  const auto = f.auto || imeVozila(k, vozilo)
  const polje = (id, ime, props) => (
    <label><span>{ime}</span><input value={id === 'auto' ? auto : f[id]} onChange={(e) => setF({ ...f, [id]: e.target.value })} {...props} /></label>
  )
  return (
    <form className="upit" onSubmit={(e) => {
      e.preventDefault()
      window.open(whatsapp(`Poštovani, tražim: ${f.dio}\nVozilo: ${auto}${f.sasija ? `\nBroj šasije: ${f.sasija}` : ''}`), '_blank', 'noopener')
    }}>
      {polje('dio', 'Koji dio tražite', { required: true, placeholder: 'desni retrovizor, grijani' })}
      {polje('auto', 'Vozilo i godište', { required: true, placeholder: 'VW Passat B8, 2017.' })}
      {polje('sasija', 'Broj šasije (nije obavezan)', { placeholder: 'WVWZZZ3CZ...', maxLength: 17, autoCapitalize: 'characters' })}
      <button className="dugme wa" type="submit"><WhatsApp /> Pošalji upit na WhatsApp</button>
    </form>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  const { vozilo, setVozilo } = useVozilo()
  const idi = useNavigate()
  const naslovne = useMemo(() => {
    if (!k) return {}
    return Object.fromEntries(Object.entries(NASLOVNE).map(([o, v]) => [o, (k.artikli.find((a) => v.includes(a.vr) && a.c && a.img.startsWith('slike/')) || k.artikli.find((a) => v.includes(a.vr) && a.c))?.img]))
  }, [k])
  const zaMoje = useMemo(() => (k && vozilo.marka ? izlog(k.artikli.filter((a) => odgovara(a, vozilo)), 8) : []), [k, vozilo])
  const istaknuto = useMemo(() => (zaMoje.length ? zaMoje : k ? izlog(k.artikli, 8) : []), [k, zaMoje])

  return (
    <>
      <section className="junak">
        <div className="sirina">
          <div className="uvod">
            <h1>Šta je stradalo?</h1>
            <p>Kliknite dio na autu. Izaberite i vozilo, pa ostaju samo dijelovi za njega.</p>
            <IzborVozila k={k} dugme onPrikazi={() => idi('/dijelovi')} />
          </div>
          <div className="crtez">
            <Auto k={k} />
          </div>
        </div>
      </section>

      <section className="sirina blok" aria-labelledby="h-odjeli">
        <h2 id="h-odjeli">Od fara do patosnica</h2>
        <div className="plocice">
          {k?.odjeli.map((o) => (
            <article key={o.s} className={'plocica ' + o.s}>
              <Link to={`/dijelovi?odjel=${o.s}`} className="glavni">
                <img src={slika(naslovne[o.s])} alt="" loading="lazy" width="300" height="300" />
                <h3>{o.n}</h3>
                <span>{dijelova(o.broj)}</span>
              </Link>
              <ul>
                {Object.entries(k.vrste).filter(([, v]) => v.o === o.s && v.broj).map(([s, v]) => <li key={s}><Link to={`/dijelovi?vrsta=${s}`}>{v.n}</Link></li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="modeli" aria-labelledby="h-modeli">
        <div className="sirina">
          <h2 id="h-modeli">Koji auto vozite?</h2>
          <div>
            {k && MODELI.map(([m, model]) => {
              const n = k.artikli.filter((a) => a.m?.includes(m) && imaModel(a, m, model)).length
              return n > 0 && (
                <button key={m + model} onClick={() => { setVozilo({ marka: m, model }); idi('/dijelovi') }}>
                  <small>{k.marke[m]}</small><b>{model}</b><span>{dijelova(n)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="sirina blok" aria-labelledby="h-izlog">
        <div className="naslov-red">
          <h2 id="h-izlog">{zaMoje.length ? `Za Vaš ${imeVozila(k, vozilo)}` : 'Iz ponude'}</h2>
          <Link to="/dijelovi">Svi dijelovi <Strelica /></Link>
        </div>
        <div className="mreza cetiri">{istaknuto.map((a) => <Kartica key={a.id} k={k} a={a} />)}</div>
        <ul className="brendovi" aria-label="Proizvođači u ponudi">
          {BRENDOVI.filter((b) => k?.artikli.some((a) => a.br === b)).map((b) => <li key={b}><Link to={`/dijelovi?br=${encodeURIComponent(b)}`}>{b}</Link></li>)}
        </ul>
      </section>

      <section className="pomoc" aria-labelledby="h-pomoc" id="upit">
        <div className="sirina">
          <div>
            <h2 id="h-pomoc">Ne vidite svoj dio?</h2>
            <p>Na PIK-u imamo {k ? tisuce(k.naPiku) : 'hiljade'} oglasa, a ovdje je dio ponude. Napišite šta tražite i za koje vozilo, pa provjeravamo.</p>
            <dl>
              <div><dt>Isporuka</dt><dd>{FIRMA.isporuka} na Vašu adresu</dd></div>
              <div><dt>Reklamacija i povrat</dt><dd>rok {FIRMA.povrat} dana</dd></div>
              <div><dt>Na PIK-u</dt><dd>više od 7 godina, Platinum shop, 24 pozitivne i nijedna negativna ocjena (7. 12. 2026.)</dd></div>
            </dl>
          </div>
          <Upit k={k} />
        </div>
      </section>
    </>
  )
}
