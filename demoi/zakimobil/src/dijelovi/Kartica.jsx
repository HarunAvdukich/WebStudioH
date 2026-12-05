import { Link } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import { useKorpa } from '../korpa.jsx'
import { useVozilo } from '../vozilo.jsx'
import { slika, cijena, useKatalog, vozilaKratko, odgovara, imeVozila } from '../podaci.js'

export function Odgovara({ a, malo = false }) {
  const k = useKatalog()
  const { voz } = useVozilo()
  const o = odgovara(a, voz)
  if (!o || o === 'ne') return null
  const t = o === 'sva' ? 'Za sva vozila' : o === 'marka' ? `Za ${k?.marka[voz.m]?.n}, provjerite model` : `Odgovara za ${imeVozila(k, voz)}`
  return <span className={'odgovara ' + o + (malo ? ' malo' : '')}><Ikona ime={o === 'marka' ? 'upitnik' : 'kvacica'} vel={malo ? 14 : 16} />{t}</span>
}

export default function Kartica({ a }) {
  const k = useKatalog()
  const { dodaj } = useKorpa()
  const { otvoriUpit, voz: mojeVozilo } = useVozilo()
  const voz = k ? vozilaKratko(k, a, 2, mojeVozilo) : ''
  return (
    <article className="kartica">
      <Link to={'/artikal/' + a.s} className="kartica-slika" aria-label={a.n} tabIndex={-1}>
        <img src={slika(a.img)} alt={a.n} loading="lazy" decoding="async" />
        {a.u ? <span className="oznaka">Polovno</span> : null}
      </Link>
      <div className="kartica-tijelo">
        <div className="kartica-vrh">
          <span className="vrsta">{k?.imePod[a.k]}</span>
          {a.b && <span className="proizvodjac">{a.b}</span>}
        </div>
        <h3><Link to={'/artikal/' + a.s}>{a.n}</Link></h3>
        {voz && <p className="kartica-vozila">{voz}</p>}
        {a.br && <p className="kat-broj"><span>Br.</span> {a.br}</p>}
        <Odgovara a={a} malo />
        <div className="kartica-dno">
          <b className={'cijena' + (a.up ? ' upit' : '')}>{cijena(a)}</b>
          {a.up ? (
            <button type="button" className="u-korpu obrub" onClick={() => otvoriUpit({ dio: a.n, a })} aria-label={`Pošalji upit: ${a.n}`}>
              <Ikona ime="poruka" vel={18} /><span>Upit</span>
            </button>
          ) : (
            <button type="button" className="u-korpu" onClick={() => dodaj(a)} aria-label={`Dodaj u korpu: ${a.n}`}>
              <Ikona ime="korpa" vel={18} /><span>U korpu</span>
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export function KarticaPrazna() {
  return <div className="kartica prazna" aria-hidden="true"><div className="kartica-slika" /><div className="kartica-tijelo"><i /><i /><i /></div></div>
}
