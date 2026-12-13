import { useState } from 'react'
import { Link } from 'react-router-dom'
import { slika, km } from '../podaci.js'
import { useKorpa } from '../korpa.jsx'
import { Kolica, Plus, Kvacica } from '../ikone.jsx'
import { useVidljivo } from '../pokret.js'

export default function Kartica({ k, a, prioritet, red = 0 }) {
  const { dodaj } = useKorpa()
  const [ref, v] = useVidljivo()
  const [ok, setOk] = useState(false)
  const klik = () => { dodaj(a); setOk(true); setTimeout(() => setOk(false), 1400) }
  const vrsta = k.vrste[a.vr]
  return (
    <article ref={ref} className={`kartica${v ? ' vidljivo' : ''}`} style={{ '--r': red % 6 }}>
      <Link to={`/artikal/${a.s}`} className="foto" tabIndex={-1} aria-hidden="true">
        {a.img ? <img src={slika(a.img, true)} alt="" loading={prioritet ? 'eager' : 'lazy'} decoding="async" width="300" height="300" /> : <span className="bez-slike">Slika na upit</span>}
        {a.o > a.c && a.c > 0 && <span className="snizeno">−{Math.round((1 - a.c / a.o) * 100)}%</span>}
      </Link>
      <div className="tekst-k">
        <p className="vrsta">{a.br ? `${a.br} · ` : ''}{vrsta.j}</p>
        <h3><Link to={`/artikal/${a.s}`}>{a.n}</Link></h3>
        {(a.ch || a.mp) && <p className="info">{[a.ch && `${a.ch} kanala`, a.mp && `${a.mp} MP`].filter(Boolean).join(' · ')}</p>}
      </div>
      <div className="dno-k">
        <strong className={a.c ? 'cijena' : 'cijena upit'}>{a.o > a.c && a.c > 0 && <s>{km(a.o)}</s>}{km(a.c)}</strong>
        <button className={ok ? 'mali ok' : 'mali'} onClick={klik} aria-label={`${a.c ? 'Dodaj u korpu' : 'Dodaj u upit'}: ${a.n}`}>
          {ok ? <Kvacica strokeWidth="3" /> : a.c ? <Kolica /> : <Plus />}<span>{ok ? 'Dodano' : a.c ? 'U korpu' : 'U upit'}</span>
        </button>
      </div>
    </article>
  )
}
