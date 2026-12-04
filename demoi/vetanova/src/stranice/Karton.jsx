// Karton ljubimca: vakcine, sljedeći rok i podsjetnik. Sve ostaje u pregledniku.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { VAKCINE, iso, izIso, datumLijepo, danaDo, uDanima, sljedecaVakcina, slika, sat, DANI } from '../podaci.js'
import { Ikona } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'
import PorukaPodsjetnik from '../dijelovi/PorukaPodsjetnik.jsx'

function godine(rodjen) {
  if (!rodjen) return ''
  const m = Math.floor((Date.now() - izIso(rodjen)) / (30.44 * 86400000))
  if (m < 12) return `${m} mj.`
  const g = Math.floor(m / 12)
  return `${g} ${g % 10 >= 2 && g % 10 <= 4 && (g < 12 || g > 14) ? 'godine' : 'godina'}`
}

function NoviLjubimac({ onGotovo }) {
  const { dodajLjubimca } = useStanje()
  const [f, setF] = useState({ ime: '', vrsta: 'pas', rasa: '', rodjen: '', vakcina: '', datum: '' })
  const ok = f.ime.trim().length > 1
  function sacuvaj(e) {
    e.preventDefault()
    if (!ok) return
    const vakcine = f.datum ? [{ naziv: f.vakcina || VAKCINE[f.vrsta][0], datum: f.datum }] : []
    dodajLjubimca({ ime: f.ime.trim(), vrsta: f.vrsta, rasa: f.rasa.trim(), rodjen: f.rodjen, vlasnik: 'Ana', vakcine })
    onGotovo()
  }
  return (
    <form className="kartica kartica--obrazac" onSubmit={sacuvaj}>
      <h3>Novi ljubimac</h3>
      <div className="polja">
        <label className="polje"><span>Ime</span><input autoFocus value={f.ime} onChange={(e) => setF({ ...f, ime: e.target.value })} /></label>
        <div className="polje"><span>Vrsta</span>
          <div className="segment">
            {[['pas', 'Pas'], ['macka', 'Mačka'], ['drugo', 'Drugo']].map(([v, t]) => (
              <button type="button" key={v} className={f.vrsta === v ? 'da' : ''} aria-pressed={f.vrsta === v} onClick={() => setF({ ...f, vrsta: v, vakcina: '' })}>{t}</button>
            ))}
          </div>
        </div>
        <label className="polje"><span>Rasa <small>(nije obavezno)</small></span><input value={f.rasa} onChange={(e) => setF({ ...f, rasa: e.target.value })} /></label>
        <label className="polje"><span>Datum rođenja <small>(otprilike)</small></span><input type="date" max={iso(new Date())} value={f.rodjen} onChange={(e) => setF({ ...f, rodjen: e.target.value })} /></label>
        <label className="polje"><span>Zadnja vakcina</span>
          <select value={f.vakcina} onChange={(e) => setF({ ...f, vakcina: e.target.value })}>
            {VAKCINE[f.vrsta].map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="polje"><span>Kada je primio/la</span><input type="date" max={iso(new Date())} value={f.datum} onChange={(e) => setF({ ...f, datum: e.target.value })} /></label>
      </div>
      <div className="obrazac__dno">
        <button type="button" className="dugme dugme--tiho" onClick={onGotovo}>Odustani</button>
        <button className="dugme dugme--glavno" disabled={!ok}>Sačuvaj ljubimca</button>
      </div>
    </form>
  )
}

function KarticaLjubimca({ l }) {
  const { izmijeniLjubimca, obrisiLjubimca, termini, otkaziTermin } = useStanje()
  const [upis, setUpis] = useState(false)
  const [nova, setNova] = useState({ naziv: VAKCINE[l.vrsta]?.[0] || VAKCINE.drugo[0], datum: iso(new Date()) })
  const sljedeca = sljedecaVakcina(l)
  const dana = sljedeca ? danaDo(sljedeca.datum) : null
  const stanje = dana === null ? 'nema' : dana < 0 ? 'kasni' : dana <= 14 ? 'uskoro' : 'ok'
  const moji = termini.filter((t) => t.ljubimacId === l.id && t.datum >= iso(new Date())).sort((a, b) => a.datum.localeCompare(b.datum) || a.min - b.min)
  const ukljucen = l.podsjetnik !== false

  return (
    <article className="kartica ljubimac">
      <div className="ljubimac__glava">
        {l.slika ? <img src={slika(l.slika)} alt="" className="ljubimac__slika" /> : <span className="ljubimac__slika ljubimac__slika--ikona"><Ikona ime={l.vrsta === 'macka' ? 'macka' : 'pas'} velicina={34} /></span>}
        <div>
          <h3>{l.ime}</h3>
          <p className="tiho">{[l.rasa || (l.vrsta === 'macka' ? 'Mačka' : l.vrsta === 'pas' ? 'Pas' : 'Ljubimac'), godine(l.rodjen)].filter(Boolean).join(' · ')}</p>
        </div>
        <button className="ikona-dugme" aria-label={`Ukloni ${l.ime}`} onClick={() => { if (confirm(`Ukloniti ${l.ime} iz kartona?`)) obrisiLjubimca(l.id) }}><Ikona ime="x" velicina={18} /></button>
      </div>

      <div className={`rok rok--${stanje}`}>
        <Ikona ime="spric" />
        {sljedeca ? (
          <div><small>Sljedeća: {sljedeca.naziv}</small><b>{datumLijepo(sljedeca.datum)} · {uDanima(dana)}</b></div>
        ) : (
          <div><small>Nema upisane vakcine</small><b>Upišite zadnju vakcinu da pratimo rok</b></div>
        )}
        {sljedeca && stanje !== 'ok' && <Link className="dugme dugme--malo dugme--glavno" to={`/zakazivanje?razlog=vakcinacija&ljubimac=${encodeURIComponent(l.id)}`}>Zakaži</Link>}
      </div>

      <label className="prekidac">
        <input type="checkbox" checked={ukljucen} onChange={(e) => izmijeniLjubimca(l.id, { podsjetnik: e.target.checked })} />
        <span className="prekidac__klizac" aria-hidden="true" />
        <span><b>Podsjetnik na WhatsApp</b><small>{ukljucen ? (sljedeca ? `Stiže ${datumLijepo(iso(new Date(izIso(sljedeca.datum).getTime() - 7 * 86400000)))}, sedam dana prije` : 'Uključen') : 'Isključen'}</small></span>
      </label>

      {moji.length > 0 && (
        <div className="moji-termini">
          <h4>Zakazano</h4>
          {moji.map((t) => (
            <div key={t.id} className="moj-termin">
              <Ikona ime="kalendar" velicina={18} />
              <span><b>{DANI[izIso(t.datum).getDay()]}, {datumLijepo(t.datum)} u {sat(t.min)}</b><small>{t.razlog}</small></span>
              <button className="link-dugme" onClick={() => otkaziTermin(t.id)}>Otkaži</button>
            </div>
          ))}
        </div>
      )}

      <details className="historija">
        <summary>Historija vakcina ({l.vakcine.length})</summary>
        <ul>
          {[...l.vakcine].sort((a, b) => b.datum.localeCompare(a.datum)).map((v, i) => (
            <li key={i}><span>{v.naziv}</span><span>{datumLijepo(v.datum)} {izIso(v.datum).getFullYear()}.</span></li>
          ))}
        </ul>
        {upis ? (
          <div className="upis-vakcine">
            <select value={nova.naziv} onChange={(e) => setNova({ ...nova, naziv: e.target.value })}>
              {(VAKCINE[l.vrsta] || VAKCINE.drugo).map((v) => <option key={v}>{v}</option>)}
            </select>
            <input type="date" max={iso(new Date())} value={nova.datum} onChange={(e) => setNova({ ...nova, datum: e.target.value })} />
            <button className="dugme dugme--malo dugme--glavno" onClick={() => { izmijeniLjubimca(l.id, { vakcine: [...l.vakcine, nova] }); setUpis(false) }}>Upiši</button>
          </div>
        ) : <button className="link-dugme" onClick={() => setUpis(true)}>+ Upiši vakcinu</button>}
      </details>
    </article>
  )
}

export default function Karton() {
  const { ljubimci } = useStanje()
  const [novi, setNovi] = useState(false)
  const prvi = ljubimci.find((l) => sljedecaVakcina(l)) || ljubimci[0]
  const sljedeca = prvi && sljedecaVakcina(prvi)

  return (
    <section className="stranica">
      <div className="omot">
        <div className="stranica__glava stranica__glava--red">
          <div>
            <p className="nadnaslov">Karton ljubimca</p>
            <h1>Vaši ljubimci i njihove vakcine</h1>
            <p>Pratimo rokove umjesto Vas. Sedam dana prije stiže poruka sa slobodnim terminom.</p>
          </div>
          {!novi && <button className="dugme dugme--glavno" onClick={() => setNovi(true)}><Ikona ime="plus" velicina={18} />Dodaj ljubimca</button>}
        </div>
        <div className="karton">
          <div className="karton__lista">
            {novi && <NoviLjubimac onGotovo={() => setNovi(false)} />}
            {ljubimci.map((l) => <KarticaLjubimca key={l.id} l={l} />)}
            {!ljubimci.length && !novi && <p className="prazno">Još nema ljubimaca. <button className="link-dugme" onClick={() => setNovi(true)}>Dodajte prvog</button></p>}
          </div>
          <aside className="karton__poruka">
            <p className="nadnaslov">Ovako izgleda podsjetnik</p>
            <PorukaPodsjetnik ljubimac={prvi?.ime || 'Bobi'} datum={sljedeca?.datum} vakcina={sljedeca?.naziv || 'godišnja vakcina'} />
            <p className="tiho">U pravoj verziji ambulanta upiše vakcinu na pregledu, a poruke idu same preko WhatsApp Business ili SMS-a.</p>
          </aside>
        </div>
        <p className="napomena-skica">Skica: karton je primjer i čuva se samo u ovom pregledniku.</p>
      </div>
    </section>
  )
}
