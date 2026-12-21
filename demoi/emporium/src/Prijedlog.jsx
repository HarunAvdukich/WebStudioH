// Tri prijedloga prvog ekrana za vlasnika (?prvi=a|b|c). Ista srž kao sadašnji: prava fotografija, cijena koja
// se mijenja na Jeftinije i Skuplje, vrsta i poziv. Razlikuju se izgled i zaglavlje (stil je u prijedlog.css).
// a "Izlog": fotografija preko cijelog ekrana, tekst dolje lijevo (Compass, The Agency).
// b "Prospekt": bijela stranica, naslov lijevo, traka izbora desno, ispod fotografija sa natpisom (Engel & Völkers).
// c "Noć": tamni pojas sa naslovom i jednim tankim poljem izbora, ispod fotografija (Sotheby's).
import './prijedlog.css'
import { km } from './podaci'
import { linkNekretnine, PRIJEDLOG } from './put'
import { Brojke } from './Brojke'
import { usePrvi, Fotke, VRSTE1 } from './Prvi'

const STR = { l: 'M15 5l-7 7 7 7', d: 'M9 5l7 7-7 7', s: 'M4 12h15M13 6l6 6-6 6' }
const Str = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STR[d]} /></svg>
const VEL = { a: '100vw', b: '(min-width:1000px) calc(100vw - 4rem), 100vw', c: '100vw' }

const Vrste = ({ p, t = 1 }) => (
  <div className="pr-vrste" role="group" aria-label="Vrsta nekretnine">
    {VRSTE1.map((q) => <button key={q[0]} type="button" aria-pressed={q[0] === p.v} onClick={() => p.vrsta(q[0])}>{q[t]}</button>)}
  </div>
)
const Cijena = ({ p }) => (
  <p className="pr-cijena"><span className="skriven">{km(p.x.c)}</span><Brojke n={p.x.c} pomak={false} /><span className="km" aria-hidden="true">KM</span></p>
)
// Tanka dugmad: strelica, riječ i iznos sljedećeg koraka. Na kraju niza vode u cijelu ponudu.
const Koraci = ({ p }) => (
  <div className="pr-koraci">
    {[-1, 1].map((q) => {
      const k = p.korak(q)
      return (
        <button key={q} type="button" className={`pr-korak${q > 0 ? ' desno' : ''}${k.kraj ? ' kraj' : ''}`} onClick={k.klik}>
          <Str d={k.kraj ? 's' : q < 0 ? 'l' : 'd'} /><span><b>{k.t}</b><small>{k.m}</small></span>
        </button>
      )
    })}
  </div>
)
const Sta = ({ p }) => <p className="pr-sta" aria-live="polite"><span className="ime">{p.ime}</span>{p.mj && <span className="mj">{p.mj}</span>}</p>
const Ovu = ({ p }) => <a className="pr-ovu" href={linkNekretnine(p.x)}>{p.ovu}<Str d="s" /></a>

function Izlog({ p }) {
  return (
    <section className="pr pr-a" aria-labelledby="prvi-n">
      <Fotke p={p} vel={VEL.a} cls="pr-foto" />
      <div className="pr-tekst">
        <h1 id="prvi-n">Šta tražite u Brčkom?</h1>
        <Vrste p={p} />
        <Cijena p={p} />
        <Sta p={p} />
        <Koraci p={p} />
        <p className="pr-veze"><Ovu p={p} /><a href={p.doTeL}>{p.doTe}</a></p>
      </div>
    </section>
  )
}

function Prospekt({ p }) {
  return (
    <section className="pr pr-b" aria-labelledby="prvi-n">
      <div className="pr-vrh">
        <h1 id="prvi-n">Šta tražite u Brčkom?</h1>
        <div className="pr-traka">
          <Vrste p={p} t={3} />
          <p className="pr-do"><span>do</span> <b>{p.c ? km(p.c) : 'bez granice'}</b></p>
          <a className="pr-pokazi" href={p.doTeL}>Pokaži {p.c ? p.x.u : p.uk}<Str d="s" /></a>
        </div>
      </div>
      <div className="pr-slika">
        <Fotke p={p} vel={VEL.b} cls="pr-foto" />
        <div className="pr-natpis">
          <Sta p={p} />
          <Cijena p={p} />
          <Ovu p={p} />
        </div>
        <Koraci p={p} />
      </div>
    </section>
  )
}

function Noc({ p }) {
  return (
    <section className="pr pr-c" aria-labelledby="prvi-n">
      <div className="pr-pojas">
        <h1 id="prvi-n">Šta tražite u Brčkom?</h1>
        <div className="pr-polje">
          <Vrste p={p} />
          <div className="pr-iznos"><Cijena p={p} /><Koraci p={p} /></div>
          <a className="pr-pokazi" href={p.doTeL}>{p.doTe}<Str d="s" /></a>
        </div>
      </div>
      <div className="pr-slika">
        <Fotke p={p} vel={VEL.c} cls="pr-foto" />
        <div className="pr-natpis"><Sta p={p} /><Ovu p={p} /></div>
      </div>
    </section>
  )
}

const IZGLED = { a: Izlog, b: Prospekt, c: Noc }
export default function Prijedlog({ izabrano }) {
  const p = usePrvi(izabrano, VEL[PRIJEDLOG])
  const I = IZGLED[PRIJEDLOG]
  return <I p={p} />
}
