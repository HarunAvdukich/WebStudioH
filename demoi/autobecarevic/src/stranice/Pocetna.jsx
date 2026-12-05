import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Bok from '../dijelovi/Bok.jsx'
import Trazilica from '../dijelovi/Trazilica.jsx'
import { Mreza, Sezona } from '../dijelovi/Kartica.jsx'
import { useKatalog, km, broj, SEZONE, nosivost, brzina } from '../podaci.js'

const PREMIUM = ['Michelin', 'Bridgestone', 'Goodyear', 'Pirelli', 'Continental', 'Dunlop', 'Hankook', 'Kumho']
const PRIMJER = { sir: 205, vis: 55, pr: 16, li: '91', si: 'V' }

// Najtraženije dimenzije: koliko guma ima i od koje cijene
function dimenzije(k, n = 12) {
  const m = new Map()
  for (const a of k.artikli) {
    if (!a.g || a.g.c) continue
    const d = `${a.g.sir}/${a.g.vis}/${a.g.pr}`
    const x = m.get(d) || { g: a.g, b: 0, od: Infinity, sez: new Set() }
    x.b++; x.od = Math.min(x.od, a.c); x.sez.add(a.g.sez); m.set(d, x)
  }
  return [...m.values()].sort((x, y) => y.b - x.b).slice(0, n)
}

function Junak({ k }) {
  const [odjel, setOdjel] = useState('gume')
  const [izb, setIzbS] = useState({})
  const [aktivno, setAktivno] = useState(null)
  const [okret, setOkret] = useState(0)
  const prije = useRef({})
  function setIzb(n) {
    const promjena = Object.keys({ ...prije.current, ...n }).find((kk) => (prije.current[kk] || '') !== (n[kk] || ''))
    prije.current = n
    setIzbS(n)
    if (promjena && promjena !== 'sez') { setAktivno(promjena); setOkret((o) => o + 72) }
  }
  let tekst = null, rupe = 5
  const g = { sir: izb.sir || '205', vis: izb.vis || '55', pr: izb.pr || '16' }
  if (odjel === 'felge') {
    rupe = +(izb.ras || '5').split('×')[0]
    tekst = [['inc', (izb.inc || '17') + '"'], ['', '  '], ['ras', izb.ras || '5×112'], ...(izb.m ? [['', '  '], ['m', k.marke[izb.m].toUpperCase()]] : [])]
  } else if (odjel === 'akumulatori') {
    tekst = [['', '12V  '], ['ah', izb.ah ? { 'do-60': '≤60', '61-75': '61–75', '76-90': '76–90', 91: '91+' }[izb.ah] + ' Ah' : 'Ah'], ...(izb.tip ? [['', '  '], ['tip', izb.tip.toUpperCase()]] : [])]
  }
  const prazno = odjel === 'gume' ? !izb.sir && !izb.vis && !izb.pr : odjel === 'felge' ? !izb.inc && !izb.ras : !izb.ah
  return (
    <section className="junak">
      <div className="omot junak-mreza">
        <div className="junak-tekst">
          <p className="nadnaslov"><span className="tacka" />Gračanica · na PIK-u od 2017.</p>
          <h1>Gume, felge i akumulatori. <em>Na stanju, sa dostavom na cijelu BiH.</em></h1>
          <p className="junak-uvod">{k.odjel.gume.broj} guma, {k.odjel.felge.broj} kompleta felgi i {k.odjel.akumulatori.broj} akumulatora. Odaberite dimenziju i odmah vidite šta imamo i po kojoj cijeni.</p>
          <Trazilica k={k} odjel={odjel} setOdjel={(o) => { setOdjel(o); setAktivno(null) }} izb={izb} setIzb={setIzb} />
        </div>
        <div className="junak-guma" aria-hidden="true">
          <Bok g={g} tekst={tekst} aktivno={aktivno} rupe={rupe} okret={okret} prazno={prazno} />
        </div>
      </div>
    </section>
  )
}

function Brojke({ k }) {
  const brendova = Object.keys(k.fasete.brG).length
  return (
    <section className="brojke" aria-label="Ukratko">
      <div className="omot brojke-red">
        <div><b>{k.ukupno}</b><span>artikala na stanju, sa cijenom</span></div>
        <div><b>{brendova}</b><span>brendova guma, od Michelina do Leaa</span></div>
        <div><b>21<small>/21</small></b><span>pozitivnih ocjena kupaca na PIK-u</span></div>
        <div><b>2017.</b><span>od kada prodajemo preko PIK-a</span></div>
      </div>
    </section>
  )
}

function Sezone({ k }) {
  const gume = k.artikli.filter((a) => a.g)
  const kartice = ['zimske', 'cjelogodisnje', 'ljetne'].map((s) => {
    const l = gume.filter((a) => a.g.sez === s)
    const od = Math.min(...l.map((a) => a.c))
    const pr = Object.entries(l.reduce((m, a) => ((m[a.g.pr] = (m[a.g.pr] || 0) + 1), m), {})).sort((x, y) => y[1] - x[1]).slice(0, 4).map((x) => x[0]).sort((x, y) => x - y)
    return { s, b: l.length, od, pr }
  })
  return (
    <section className="odjeljak sezone-odj">
      <div className="omot">
        <div className="naslov-red">
          <h2>Gume po sezoni</h2>
          <p>Zima je stigla: zimskih guma imamo najviše, od malih gradskih auta do SUV-ova.</p>
        </div>
        <div className="sezone-mreza">
          {kartice.map((x, i) => (
            <Link key={x.s} to={'/gume?sez=' + x.s} className={'sezona-kartica ' + SEZONE[x.s].boja + (i === 0 ? ' glavna' : '')}>
              <Sezona s={x.s} />
              <h3>{SEZONE[x.s].n} gume</h3>
              <p className="sk-broj"><b>{x.b}</b> na stanju · od {km(x.od)}</p>
              <p className="sk-pr">{x.pr.map((p) => <span key={p}>R{p}</span>)}</p>
              <span className="sk-strelica"><Ikona ime="strelica" vel={22} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Dimenzije({ k }) {
  const d = dimenzije(k)
  return (
    <section className="odjeljak">
      <div className="omot">
        <div className="naslov-red">
          <h2>Najtraženije dimenzije</h2>
          <p>Dimenzije kojih imamo najviše, u više brendova i cijena. Klik otvara sve gume te dimenzije.</p>
        </div>
        <ul className="dimenzije">
          {d.map((x) => (
            <li key={`${x.g.sir}${x.g.vis}${x.g.pr}`}>
              <Link to={`/gume?sir=${x.g.sir}&vis=${x.g.vis}&pr=${x.g.pr}`}>
                <span className="dm-oznaka">{x.g.sir}/{x.g.vis} <i>R{x.g.pr}</i></span>
                <span className="dm-info">{broj(x.b, 'guma', 'gume', 'guma')} · od <b>{km(x.od)}</b></span>
                <span className="dm-sez">{['zimske', 'cjelogodisnje', 'ljetne'].filter((s) => x.sez.has(s)).map((s) => <i key={s} className={SEZONE[s].boja} title={SEZONE[s].n} />)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Premium({ k }) {
  const izbor = useMemo(() => {
    const gume = k.artikli.filter((a) => a.g && !a.u).sort((x, y) => (y.g.sez === 'zimske') - (x.g.sez === 'zimske') || (y.img.startsWith('slike/')) - (x.img.startsWith('slike/')))
    const out = PREMIUM.map((b) => gume.find((a) => a.g.br === b)).filter(Boolean)
    for (const a of gume) { if (out.length >= 8) break; if (!out.some((x) => x.g.br === a.g.br)) out.push(a) }
    return out.slice(0, 8)
  }, [k])
  return (
    <section className="odjeljak siva">
      <div className="omot">
        <div className="naslov-red">
          <h2>Premium brendovi guma</h2>
          <Link to="/gume" className="link-strelica">Sve gume <Ikona ime="strelica" vel={18} /></Link>
        </div>
        <Mreza lista={izbor} />
      </div>
    </section>
  )
}

function Felge({ k }) {
  const marke = Object.entries(k.fasete.mF).sort((x, y) => y[1] - x[1]).slice(0, 10)
  const raspon = Object.entries(k.fasete.ras).sort((x, y) => y[1] - x[1])
  const izbor = useMemo(() => {
    const l = k.artikli.filter((a) => a.f)
    const out = []
    for (const m of ['vw', 'audi', 'bmw', 'mercedes']) { const a = l.find((x) => x.f.v?.[0] === m && x.f.za.split(' ').length > 1 && !out.includes(x)); if (a) out.push(a) }
    return out
  }, [k])
  return (
    <section className="odjeljak felge-odj">
      <div className="omot">
        <div className="felge-glava">
          <div>
            <h2>Felge po vozilu</h2>
            <p>{k.odjel.felge.broj} kompleta alu felgi od 15 do 22 inča. Uz svaku piše raspon šarafa, ET i centralna rupa, pa lako provjerite da li odgovara.</p>
          </div>
          <div className="felge-filteri">
            <h3>Marka vozila</h3>
            <ul className="marke">{marke.map(([m, b]) => <li key={m}><Link to={'/felge?m=' + m}>{k.marke[m]}<small>{b}</small></Link></li>)}</ul>
            <h3>Raspon šarafa</h3>
            <ul className="marke raspon">{raspon.map(([r, b]) => <li key={r}><Link to={'/felge?ras=' + encodeURIComponent(r)}>{r}<small>{b}</small></Link></li>)}</ul>
          </div>
        </div>
        <Mreza lista={izbor} />
      </div>
    </section>
  )
}

function Akumulatori({ k }) {
  const izbor = useMemo(() => {
    const l = k.artikli.filter((a) => a.a)
    const out = []
    for (const b of ['Bosch', 'Varta', 'Exide', 'Topla']) { const a = l.find((x) => x.a.br === b); if (a) out.push(a) }
    return out
  }, [k])
  return (
    <section className="odjeljak siva">
      <div className="omot">
        <div className="naslov-red">
          <h2>Akumulatori</h2>
          <p>Bosch, Varta, Exide i drugi, za mala auta, dizele i kombije. Za auta sa start-stop sistemom imamo AGM i EFB.</p>
        </div>
        <ul className="marke ah">
          <li><Link to="/akumulatori?ah=do-60">do 60 Ah<small>mala auta</small></Link></li>
          <li><Link to="/akumulatori?ah=61-75">61 do 75 Ah<small>srednja klasa</small></Link></li>
          <li><Link to="/akumulatori?ah=76-90">76 do 90 Ah<small>veća i dizel auta</small></Link></li>
          <li><Link to="/akumulatori?ah=91">91 Ah i više<small>SUV i kombi</small></Link></li>
          <li><Link to="/akumulatori?tip=AGM">AGM<small>start-stop</small></Link></li>
        </ul>
        <Mreza lista={izbor} />
      </div>
    </section>
  )
}

const DIJELOVI = [
  ['sir', '205', 'Širina gume', 'u milimetrima, od boka do boka.'],
  ['vis', '55', 'Visina boka', 'u postotcima od širine: 55% od 205 mm je 113 mm.'],
  ['r', 'R', 'Radijalna izvedba', 'danas su takve skoro sve gume za auta.'],
  ['pr', '16', 'Promjer felge', 'u inčima. Mora biti isti kao na Vašoj felgi.'],
  ['li', '91', 'Indeks nosivosti', `najviše ${nosivost(91)} kg po gumi.`],
  ['si', 'V', 'Indeks brzine', `najviše ${brzina('V')} km/h.`],
]

function KakoCitati() {
  const [akt, setAkt] = useState('sir')
  const tekst = [['sir', '205'], ['', '/'], ['vis', '55'], ['', ' '], ['r', 'R'], ['pr', '16'], ['', ' '], ['li', '91'], ['si', 'V']]
  return (
    <section className="odjeljak tamna" id="kako-citati">
      <div className="omot citati">
        <div className="citati-guma" aria-hidden="true"><Bok g={PRIMJER} tekst={tekst} aktivno={akt} /></div>
        <div>
          <h2>Kako pročitati oznaku gume</h2>
          <p className="citati-uvod">Dimenzija piše na boku svake gume. Prepišite je sa gume koju sada vozite, ili iz saobraćajne dozvole.</p>
          <ol className="citati-lista">
            {DIJELOVI.map(([kk, z, n, t]) => (
              <li key={kk} className={akt === kk ? 'da' : ''} onMouseEnter={() => setAkt(kk)}>
                <button type="button" onClick={() => setAkt(kk)} onFocus={() => setAkt(kk)} aria-pressed={akt === kk}>
                  <b>{z}</b><span><strong>{n}</strong> {t}</span>
                </button>
              </li>
            ))}
          </ol>
          <Link to="/gume?sir=205&vis=55&pr=16" className="dugme dugme-zuto">Gume 205/55 R16 <Ikona ime="strelica" vel={18} /></Link>
        </div>
      </div>
    </section>
  )
}

function Servis({ k }) {
  const l = k.artikli.filter((a) => a.o === 'servis' && !a.sv).slice(0, 4)
  return (
    <section className="odjeljak">
      <div className="omot">
        <div className="naslov-red">
          <h2>Kočnice i servis</h2>
          <Link to="/servis" className="link-strelica">Svih {k.odjel.servis.broj} artikala <Ikona ime="strelica" vel={18} /></Link>
        </div>
        <Mreza lista={l} />
      </div>
    </section>
  )
}

export default function Pocetna() {
  const k = useKatalog()
  useEffect(() => { document.title = 'Auto Bečarević · Gume, felge i akumulatori · Gračanica' }, [])
  if (!k) return <div className="ucitava" aria-busy="true" />
  return (
    <>
      <Junak k={k} />
      <Brojke k={k} />
      <Sezone k={k} />
      <Dimenzije k={k} />
      <Premium k={k} />
      <Felge k={k} />
      <KakoCitati />
      <Akumulatori k={k} />
      <Servis k={k} />
    </>
  )
}
