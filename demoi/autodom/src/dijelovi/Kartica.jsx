import { Link } from 'react-router-dom'
import { slika, km, odgovara, godiste } from '../podaci.js'
import { useKorpa } from '../korpa.jsx'
import { useVozilo, imeVozila } from '../vozilo.jsx'
import { whatsapp } from '../firma.js'
import { Kolica, WhatsApp, Kvacica, Znak } from '../ikone.jsx'

export const upitZa = (a) => whatsapp(`Poštovani, zanima me: ${a.n} (šifra ${a.id}). Je li dostupno?`)
const STRANA = { L: 'Lijeva strana', D: 'Desna strana' }

export default function Kartica({ k, a, prioritet }) {
  const { dodaj } = useKorpa()
  const { vozilo } = useVozilo()
  const moje = vozilo.marka && odgovara(a, vozilo)
  const info = [a.gu?.dim, a.gu?.sez, a.g && `Godište ${godiste(a.g)}`, STRANA[a.st], a.fe?.ras].filter(Boolean).slice(0, 2)
  return (
    <article className="kartica">
      <Link to={`/artikal/${a.s}`} className="foto" tabIndex={-1} aria-hidden="true">
        {a.img
          ? <img src={slika(a.img)} alt="" loading={prioritet ? 'eager' : 'lazy'} decoding="async" width="300" height="300" />
          : <span className="bez-slike"><Znak /> Slika na upit</span>}
      </Link>
      <div className="tekst-k">
        {moje && <p className="odgovara"><Kvacica width="14" height="14" strokeWidth="3.500" /> Za {imeVozila(k, vozilo)}</p>}
        <h3><Link to={`/artikal/${a.s}`}>{a.n}</Link></h3>
        <p className="info">{info.join(' · ')}</p>
      </div>
      <div className="dno-k">
        <strong className={a.c ? 'cijena' : 'cijena upit'}>{km(a.c)}</strong>
        {a.c
          ? <button className="mali" onClick={() => dodaj(a)} aria-label={`Dodaj u korpu: ${a.n}`}><Kolica /> <span>U korpu</span></button>
          : <a className="mali wa" href={upitZa(a)} target="_blank" rel="noopener" aria-label={`Upit na WhatsApp: ${a.n}`}><WhatsApp /> <span>Upit</span></a>}
      </div>
    </article>
  )
}
