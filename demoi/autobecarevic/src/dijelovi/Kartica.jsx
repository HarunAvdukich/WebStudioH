import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { slika, km, SEZONE, useKatalog } from '../podaci.js'

export function Sezona({ s, malo = false }) {
  const z = SEZONE[s]
  return <span className={'sezona ' + z.boja + (malo ? ' malo' : '')}><Ikona ime={z.boja === 'zima' ? 'snijeg' : z.boja === 'ljeto' ? 'sunce' : 'cijela'} vel={malo ? 13 : 15} />{z.n}</span>
}

// Gume se kupuju u kompletu, pa jedan klik stavlja 4 komada (ili koliko ih ima).
export const komplet = (a) => (a.g ? Math.min(4, a.q || 4) : 1)

export default function Kartica({ a }) {
  const k = useKatalog()
  const { dodaj } = useKorpa()
  const kol = komplet(a)
  const malo = a.g && a.q != null && a.q > 0 && a.q < 4
  return (
    <article className={'kartica' + (a.g ? ' k-guma' : a.f ? ' k-felga' : a.a ? ' k-aku' : '')}>
      <Link to={'/artikal/' + a.s} className="kartica-slika" tabIndex={-1} aria-hidden="true">
        <img src={slika(a.img)} alt="" loading="lazy" decoding="async" />
        {a.g && <Sezona s={a.g.sez} malo />}
        {a.u ? <span className="oznaka">Polovno</span> : null}
      </Link>
      <div className="kartica-tijelo">
        {a.g ? (
          <>
            <p className="k-dim"><span>{a.g.sir}/{a.g.vis}</span> R{a.g.pr}{a.g.c ? 'C' : ''}{a.g.li && <small>{a.g.li}{a.g.si}</small>}</p>
            <h3><Link to={'/artikal/' + a.s}><b>{a.g.br}</b> {a.g.mod}</Link></h3>
          </>
        ) : a.f ? (
          <>
            <p className="k-dim"><span>{a.f.inc}"</span> {a.f.ras}{a.f.et != null && <small>ET{a.f.et}</small>}</p>
            <h3><Link to={'/artikal/' + a.s}>{a.f.za || 'Alu felge'}</Link></h3>
          </>
        ) : a.a ? (
          <>
            <p className="k-dim"><span>{a.a.ah}</span> Ah{a.a.tip !== 'Standard' && <small>{a.a.tip}</small>}</p>
            <h3><Link to={'/artikal/' + a.s}><b>{a.a.br}</b> {a.n.replace(a.a.br, '').trim()}</Link></h3>
          </>
        ) : (
          <h3 className="k-servis"><Link to={'/artikal/' + a.s}>{a.n}</Link></h3>
        )}
        <div className="kartica-dno">
          <div className="k-cijena">
            <b>{km(a.c)}</b>
            <small>{a.g ? 'po komadu' : a.f ? 'komplet' : ''}{malo ? (a.g ? ' · ' : '') + `još ${a.q} kom` : ''}</small>
          </div>
          <button type="button" className="u-korpu" onClick={() => dodaj(a, kol)} aria-label={`Dodaj u korpu: ${a.n} ${a.d}${kol > 1 ? `, ${kol} komada` : ''}`}>
            <Ikona ime="korpa" vel={18} /><span>{kol > 1 ? `${kol} kom` : 'U korpu'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export function Mreza({ lista }) {
  return <div className="mreza">{lista.map((a) => <Kartica key={a.id} a={a} />)}</div>
}
