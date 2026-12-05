import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Nema from './Nema.jsx'
import { Mrvice } from './Katalog.jsx'
import { Mreza } from '../dijelovi/Kartica.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, slika, km, POL, TABELA, brojeviZa } from '../podaci.js'

function Galerija({ a }) {
  const [i, setI] = useState(0)
  useEffect(() => setI(0), [a.id])
  const n = a.sl.length
  return (
    <div className="galerija">
      <div className="gal-glavna">
        <img src={slika(a.sl[i])} alt={`${a.n} ${a.cw}, slika ${i + 1} od ${n}`} key={i} />
        {n > 1 && (
          <>
            <button className="gal-str l" onClick={() => setI((i - 1 + n) % n)} aria-label="Prethodna slika"><Ikona ime="lijevo" /></button>
            <button className="gal-str d" onClick={() => setI((i + 1) % n)} aria-label="Sledeća slika"><Ikona ime="desno" /></button>
            <span className="gal-br">{i + 1} / {n}</span>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="gal-palac">
          {a.sl.map((s, j) => (
            <button key={j} aria-pressed={i === j} onClick={() => setI(j)} aria-label={`Slika ${j + 1}`}><img src={slika(s, 'sm')} alt="" loading="lazy" /></button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const { dodaj } = useKorpa()
  const [vel, setVel] = useState('')
  const [greska, setGreska] = useState(false)
  const a = k?.poSlugu.get(slug)
  useEffect(() => { setVel(''); setGreska(false) }, [slug])
  useEffect(() => { if (a) document.title = `${a.n} ${a.cw} · M&A Fashion` }, [a])
  const druge = useMemo(() => (a ? k.artikli.filter((x) => x.l === a.l && x.p === a.p && x.id !== a.id).slice(0, 8) : []), [a, k])

  if (!k) return <div className="ucitava omot" aria-busy="true" />
  if (!a) return <Nema />
  const L = k.linija[a.l]
  const tabela = a.l === 'ugg' ? TABELA.ugg : TABELA[a.p]

  function uKorpu() {
    if (!vel) { setGreska(true); document.getElementById('brojevi')?.focus(); return }
    dodaj(a, vel)
  }

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[[POL[a.p] + ' patike', '/' + a.p], [L?.n || a.n, '/model/' + a.l], [a.cw]]} />
      <div className="artikal">
        <Galerija a={a} />
        <div className="art-info">
          <p className="nad">{a.b} · {a.v === 'cizme' ? 'Ženske čizme' : POL[a.p] + ' patike'}</p>
          <h1>{a.n.replace(a.b, '').trim()}<em>{a.cw}</em></h1>
          <p className="art-cena">{km(a.c)}</p>
          <p className="art-nov"><Ikona ime="kvacica" vel={17} />Novo, original, u kutiji sa tagom i računom</p>

          <fieldset className="velicine" aria-describedby={greska ? 'vel-g' : undefined}>
            <legend>Izaberite broj <small>EU</small></legend>
            <div className="vel-mreza" id="brojevi" tabIndex={-1}>
              {brojeviZa(a).map((b) => (
                <label key={b} className="vel">
                  <input type="radio" name="broj" value={b} checked={vel === b} onChange={() => { setVel(b); setGreska(false) }} />
                  <span>{b}</span>
                </label>
              ))}
            </div>
            {greska && <p className="greska" id="vel-g" role="alert">Izaberite broj pre dodavanja u korpu.</p>}
            <details className="tabela-br">
              <summary><Ikona ime="lenjir" vel={17} />Tabela brojeva</summary>
              <table>
                <thead><tr><th scope="col">EU</th><th scope="col">US</th><th scope="col">Stopalo (cm)</th></tr></thead>
                <tbody>{tabela.map((r) => <tr key={r[0]} className={vel === r[0] ? 'da' : ''}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
              </table>
              <p className="sitno">Izmerite stopalo od pete do najdužeg prsta. Između dva broja uzmite veći.</p>
            </details>
          </fieldset>

          <button type="button" className="dugme veliko puno" onClick={uKorpu}>
            <Ikona ime="torba" vel={20} />{vel ? `Dodaj u korpu, broj ${vel}` : 'Dodaj u korpu'}
          </button>
          <p className="sitno art-napomena">Broj potvrđujemo porukom pre slanja.</p>

          <ul className="art-cinjenice">
            <li><Ikona ime="sat" vel={19} /><span><b>Naručeno do 13 h, šaljemo isti dan</b>Kurirom na celu BiH, stiže za 24 do 48 sati.</span></li>
            <li><Ikona ime="oko" vel={19} /><span><b>Paket otvarate pre plaćanja</b>Plaćate pouzećem, kad vidite par.</span></li>
            <li><Ikona ime="kamera" vel={19} /><span><b>Slike su naše, slikane uživo</b>Ovo je par koji dobijate.</span></li>
          </ul>
        </div>
      </div>

      {druge.length > 0 && (
        <section className="odjeljak" aria-labelledby="dr-n">
          <div className="odj-glava"><h2 id="dr-n">Druge boje: {L?.n}</h2></div>
          <Mreza lista={druge} pol={false} />
        </section>
      )}
    </div>
  )
}
