// Pogled ambulante: termini za danas i sutra i podsjetnici koji idu ove sedmice.
// Primjeri pacijenata su izmišljeni; termini iz zakazivanja se dodaju.
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { DANI, iso, izIso, dodajDane, datumLijepo, sat, danaDo, uDanima, sljedecaVakcina, dativ, RADNO, PRIMJERI_TERMINA } from '../podaci.js'
import { Ikona } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'

const PODSJETNICI_PRIMJER = [
  { ljubimac: 'Rex', vlasnik: 'Marko T.', vakcina: 'Bjesnoća', dana: 2 },
  { ljubimac: 'Maza', vlasnik: 'Dijana L.', vakcina: 'Godišnja vakcina (RCP)', dana: 5 },
  { ljubimac: 'Šarko', vlasnik: 'Goran V.', vakcina: 'Godišnja vakcina (DHPPi+L)', dana: 6 },
]

function radniDan(od) {
  for (let i = 0; i < 7; i++) { const d = dodajDane(od, i); if (RADNO[d.getDay()]) return d }
  return od
}

export default function ZaAmbulantu() {
  const { termini, ljubimci } = useStanje()
  const prviDan = iso(radniDan(new Date()))
  const sljedeciDan = iso(radniDan(dodajDane(izIso(prviDan), 1)))
  const [parametri, postaviParametre] = useSearchParams()
  const datumi = [...new Set([prviDan, sljedeciDan, ...termini.map((t) => t.datum)])].sort()
  const trazeniDan = parametri.get('datum')
  const dan = datumi.includes(trazeniDan) ? trazeniDan : prviDan
  const [poslani, setPoslani] = useState({})

  const lista = useMemo(() => {
    const moji = termini.filter((t) => t.datum === dan).map((t) => ({ ...t, moj: true, vlasnik: t.vlasnik }))
    const primjer = PRIMJERI_TERMINA.filter((p) => !moji.some((m) => m.min === p.min) && p.min < RADNO[izIso(dan).getDay()][1])
    return [...primjer, ...moji].sort((a, b) => a.min - b.min)
  }, [termini, dan])

  const podsjetnici = useMemo(() => {
    const iz = ljubimci.map((l) => ({ l, s: sljedecaVakcina(l) })).filter((x) => x.s && x.l.podsjetnik !== false)
      .map((x) => ({ ljubimac: x.l.ime, vlasnik: x.l.vlasnik || 'Vlasnik', vakcina: x.s.naziv, dana: danaDo(x.s.datum), moj: true }))
      .filter((p) => p.dana <= 14)
    return [...iz, ...PODSJETNICI_PRIMJER].sort((a, b) => a.dana - b.dana)
  }, [ljubimci])

  const d = izIso(dan)
  return (
    <section className="stranica stranica--ambulanta">
      <div className="omot">
        <div className="stranica__glava stranica__glava--red">
          <div>
            <p className="nadnaslov">Za ambulantu · ovo vidi samo osoblje</p>
            <h1>{DANI[d.getDay()]}, {datumLijepo(d)}</h1>
            <p>{lista.length} termina · {podsjetnici.length} podsjetnika za vakcine u narednih 14 dana</p>
          </div>
          <label className="polje">
            <span>Dan rasporeda</span>
            <select value={dan} onChange={(e) => postaviParametre({ datum: e.target.value })}>
              {datumi.map((x) => (
                <option key={x} value={x}>{DANI[izIso(x).getDay()]}, {datumLijepo(x)}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="ambulanta">
          <div className="kartica">
            <h2 className="kartica__naslov"><Ikona ime="kalendar" />Raspored</h2>
            <ol className="raspored">
              {lista.map((t, i) => (
                <li key={`${t.min}-${i}`} className={t.moj ? 'raspored__moj' : ''}>
                  <time>{sat(t.min)}</time>
                  <span className="raspored__ikona"><Ikona ime={t.vrsta === 'macka' ? 'macka' : 'pas'} velicina={20} /></span>
                  <span className="raspored__opis">
                    <b>{t.ljubimac} <small>· {t.razlog}</small></b>
                    <small>{t.vlasnik}{t.telefon ? ` · ${t.telefon}` : ''}{t.napomena ? ` · „${t.napomena}“` : ''}</small>
                  </span>
                  {t.moj && <span className="oznaka">online</span>}
                </li>
              ))}
            </ol>
            <p className="tiho">Termini sa oznakom „online“ su zakazani preko sajta. Ostalo je primjer.</p>
          </div>

          <div className="kartica">
            <h2 className="kartica__naslov"><Ikona ime="zvono" />Podsjetnici za vakcine</h2>
            <ul className="podsjetnici">
              {podsjetnici.map((p, i) => {
                const k = `${p.ljubimac}-${i}`
                const poslano = poslani[k] || p.dana <= 7
                return (
                  <li key={k}>
                    <span><b>{p.ljubimac} <small>· {p.vlasnik}</small></b><small>{p.vakcina} · {uDanima(p.dana)}</small></span>
                    {poslano
                      ? <span className="oznaka oznaka--ok"><Ikona ime="kvacica" velicina={14} />poslano</span>
                      : <button className="dugme dugme--malo dugme--obrub" onClick={() => setPoslani({ ...poslani, [k]: true })}>Pošalji sada</button>}
                  </li>
                )
              })}
            </ul>
            <p className="tiho">Podsjetnik ide sam sedam dana prije roka. „Pošalji sada“ je za one koji žele ranije. Primjer poruke: „{dativ('Rex')} ističe bjesnoća…“</p>
          </div>
        </div>
        <p className="napomena-skica">Skica: pacijenti u rasporedu su izmišljeni. <Link to="/zakazivanje">Zakažite probni termin</Link> i pojaviće se ovdje.</p>
      </div>
    </section>
  )
}
