// Probno zakazivanje u četiri koraka. Termin ostaje u pregledniku i vidi se
// u kartonu i u pogledu ambulante.
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AMBULANTA, RAZLOZI, RADNO, DANI_KRATKO, MJESECI, dodajDane, iso, izIso, sat, datumLijepo, DANI, PRIMJERI_TERMINA } from '../podaci.js'
import { Ikona } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'

const KORACI = ['Ljubimac', 'Razlog', 'Termin', 'Vaši podaci']

function termini(datum, upisani, sada = new Date()) {
  const d = izIso(datum)
  const r = RADNO[d.getDay()]
  if (!r) return []
  const lista = []
  const zauzeti = new Set(PRIMJERI_TERMINA.map((t) => t.min))
  for (const t of upisani) {
    if (t.datum === datum) zauzeti.add(t.min)
  }
  const danas = iso(sada)
  if (datum < danas) return []
  const jeDanas = danas === datum
  const minSada = sada.getHours() * 60 + sada.getMinutes() + 30
  for (let m = r[0]; m + 20 <= r[1]; m += 20) {
    if (m >= 12 * 60 && m < 12 * 60 + 40) continue // pauza
    lista.push({ min: m, slobodno: !zauzeti.has(m) && !(jeDanas && m < minSada) })
  }
  return lista
}

export default function Zakazivanje() {
  const [parametri] = useSearchParams()
  const { ljubimci, dodajTermin, dodajLjubimca, termini: mojiTermini } = useStanje()
  const [korak, setKorak] = useState(0)
  const [izbor, setIzbor] = useState(() => ({
    ljubimacId: ljubimci.find((l) => l.id === parametri.get('ljubimac'))?.id || ljubimci[0]?.id || 'novi',
    novi: { ime: '', vrsta: 'pas' },
    razlog: RAZLOZI.some((r) => r.id === parametri.get('razlog')) ? parametri.get('razlog') : '',
    napomena: '',
    datum: '',
    min: null,
    ime: '', telefon: '',
    podsjetnik: true,
  }))
  const [gotovo, setGotovo] = useState(null)
  const postavi = (izmjena) => setIzbor((x) => ({ ...x, ...izmjena }))

  const dani = useMemo(() => {
    const lista = []
    const danas = new Date()
    for (let i = 0; lista.length < 12 && i < 20; i++) {
      const d = dodajDane(danas, i)
      if (!RADNO[d.getDay()]) continue
      const t = termini(iso(d), mojiTermini)
      lista.push({ datum: iso(d), d, slobodnih: t.filter((x) => x.slobodno).length })
    }
    return lista
  }, [mojiTermini])

  const ljubimac = ljubimci.find((l) => l.id === izbor.ljubimacId)
  const imeLjubimca = ljubimac ? ljubimac.ime : izbor.novi.ime
  const mozeDalje = [
    izbor.ljubimacId !== 'novi' || izbor.novi.ime.trim().length > 1,
    !!izbor.razlog,
    !!izbor.datum && izbor.min !== null,
    izbor.ime.trim().length > 1 && izbor.telefon.replace(/\D/g, '').length >= 8,
  ][korak]

  function potvrdi(e) {
    e.preventDefault()
    if (!mozeDalje) return
    if (!termini(izbor.datum, mojiTermini).some((t) => t.min === izbor.min && t.slobodno)) {
      postavi({ min: null })
      setKorak(2)
      return
    }
    let ljId = izbor.ljubimacId
    if (ljId === 'novi') {
      ljId = dodajLjubimca({ ime: izbor.novi.ime.trim(), vrsta: izbor.novi.vrsta, rasa: '', vlasnik: izbor.ime.trim().split(' ')[0], vakcine: [] })
    }
    const razlog = RAZLOZI.find((r) => r.id === izbor.razlog)
    const t = { ljubimacId: ljId, ljubimac: imeLjubimca, vrsta: ljubimac?.vrsta || izbor.novi.vrsta, razlog: razlog.naziv, napomena: izbor.napomena, datum: izbor.datum, min: izbor.min, vlasnik: izbor.ime.trim(), telefon: izbor.telefon.trim(), podsjetnik: izbor.podsjetnik }
    dodajTermin(t)
    setGotovo(t)
    window.scrollTo(0, 0)
  }

  if (gotovo) {
    const d = izIso(gotovo.datum)
    return (
      <section className="stranica">
        <div className="omot omot--usko">
          <div className="potvrda">
            <span className="potvrda__ikona"><Ikona ime="kvacica" velicina={34} /></span>
            <p className="nadnaslov">Termin je upisan</p>
            <h1>{DANI[d.getDay()]}, {datumLijepo(d)} u {sat(gotovo.min)}</h1>
            <p className="potvrda__opis">{gotovo.razlog} za ljubimca <b>{gotovo.ljubimac}</b>. {gotovo.podsjetnik && 'Uključen je probni podsjetnik dan prije pregleda.'}</p>
            <dl className="potvrda__detalji">
              <div><dt>Gdje</dt><dd>{AMBULANTA.adresa}, Lukavica</dd></div>
              <div><dt>Ponesite</dt><dd>Knjižicu ili pasoš ljubimca{gotovo.vrsta === 'macka' ? ' i transporter' : ' i povodac'}</dd></div>
              <div><dt>Promjena</dt><dd>Pozovite {AMBULANTA.telefon} ili otkažite u kartonu</dd></div>
            </dl>
            <div className="hero__dugmad hero__dugmad--sredina">
              <Link to="/karton" className="dugme dugme--glavno">Otvorite karton ljubimca</Link>
              <Link to="/" className="dugme dugme--obrub">Na početnu</Link>
            </div>
            <p className="napomena-skica">Ovo je skica: termin nije stvarno poslan ambulanti. Vidi se u kartonu i u <Link to={`/za-ambulantu?datum=${gotovo.datum}`}>pogledu ambulante</Link>.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="stranica">
      <div className="omot omot--srednje">
        <div className="stranica__glava">
          <p className="nadnaslov">Online zakazivanje</p>
          <h1>Zakažite pregled</h1>
          <p>Četiri kratka koraka. Za hitan slučaj nemojte čekati termin, pozovite <a href={`tel:${AMBULANTA.telefonTel}`}>{AMBULANTA.telefon}</a>.</p>
        </div>

        <ol className="napredak" aria-label="Koraci">
          {KORACI.map((k, i) => (
            <li key={k} className={i === korak ? 'trenutni' : i < korak ? 'gotov' : ''} aria-current={i === korak ? 'step' : undefined}>
              <button type="button" disabled={i > korak} onClick={() => setKorak(i)}><span>{i < korak ? <Ikona ime="kvacica" velicina={14} /> : i + 1}</span>{k}</button>
            </li>
          ))}
        </ol>

        <form className="obrazac" onSubmit={korak === 3 ? potvrdi : (e) => { e.preventDefault(); if (mozeDalje) setKorak(korak + 1) }}>
          {korak === 0 && (
            <fieldset>
              <legend>Za koga je termin?</legend>
              <div className="izbori izbori--ljubimci">
                {ljubimci.map((l) => (
                  <label key={l.id} className={`izbor ${izbor.ljubimacId === l.id ? 'izbor--da' : ''}`}>
                    <input type="radio" name="lj" checked={izbor.ljubimacId === l.id} onChange={() => postavi({ ljubimacId: l.id })} />
                    <span className="izbor__ikona"><Ikona ime={l.vrsta === 'macka' ? 'macka' : 'pas'} /></span>
                    <span><b>{l.ime}</b><small>{l.rasa || (l.vrsta === 'macka' ? 'Mačka' : 'Pas')}</small></span>
                  </label>
                ))}
                <label className={`izbor ${izbor.ljubimacId === 'novi' ? 'izbor--da' : ''}`}>
                  <input type="radio" name="lj" checked={izbor.ljubimacId === 'novi'} onChange={() => postavi({ ljubimacId: 'novi' })} />
                  <span className="izbor__ikona"><Ikona ime="plus" /></span>
                  <span><b>Drugi ljubimac</b><small>Prvi put kod nas</small></span>
                </label>
              </div>
              {izbor.ljubimacId === 'novi' && (
                <div className="polja">
                  <label className="polje"><span>Ime ljubimca</span>
                    <input autoFocus value={izbor.novi.ime} onChange={(e) => postavi({ novi: { ...izbor.novi, ime: e.target.value } })} placeholder="npr. Rex" />
                  </label>
                  <div className="polje"><span>Vrsta</span>
                    <div className="segment">
                      {[['pas', 'Pas'], ['macka', 'Mačka'], ['drugo', 'Drugo']].map(([v, t]) => (
                        <button type="button" key={v} className={izbor.novi.vrsta === v ? 'da' : ''} aria-pressed={izbor.novi.vrsta === v} onClick={() => postavi({ novi: { ...izbor.novi, vrsta: v } })}>{t}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </fieldset>
          )}

          {korak === 1 && (
            <fieldset>
              <legend>Zašto dolazite? {imeLjubimca && <small className="legend-dodatak">Ljubimac: {imeLjubimca}</small>}</legend>
              <div className="izbori izbori--razlozi">
                {RAZLOZI.map((r) => (
                  <label key={r.id} className={`izbor ${izbor.razlog === r.id ? 'izbor--da' : ''}`}>
                    <input type="radio" name="razlog" checked={izbor.razlog === r.id} onChange={() => postavi({ razlog: r.id })} />
                    <span><b>{r.naziv}</b><small>{r.opis}</small></span>
                  </label>
                ))}
              </div>
              <label className="polje"><span>Napomena za doktora <small>(nije obavezno)</small></span>
                <textarea rows={3} value={izbor.napomena} onChange={(e) => postavi({ napomena: e.target.value })} placeholder="npr. ne jede od jučer, povraća" />
              </label>
            </fieldset>
          )}

          {korak === 2 && (
            <fieldset>
              <legend>Izaberite dan i vrijeme</legend>
              <div className="dani" role="radiogroup" aria-label="Dan">
                {dani.map((d) => (
                  <button type="button" key={d.datum} role="radio" aria-checked={izbor.datum === d.datum} className={`dan ${izbor.datum === d.datum ? 'dan--da' : ''}`} disabled={!d.slobodnih} onClick={() => postavi({ datum: d.datum, min: null })}>
                    <small>{DANI_KRATKO[d.d.getDay()]}</small>
                    <b>{d.d.getDate()}.</b>
                    <small>{MJESECI[d.d.getMonth()].slice(0, 3)}</small>
                    <i>{d.slobodnih ? `${d.slobodnih} slobodno` : 'popunjeno'}</i>
                  </button>
                ))}
              </div>
              {izbor.datum ? (
                <div className="sati-mreza" role="radiogroup" aria-label="Vrijeme">
                  {termini(izbor.datum, mojiTermini).map((t) => (
                    <button type="button" key={t.min} role="radio" aria-checked={izbor.min === t.min} disabled={!t.slobodno} className={`termin ${izbor.min === t.min ? 'termin--da' : ''}`} onClick={() => postavi({ min: t.min })}>
                      {sat(t.min)}
                    </button>
                  ))}
                </div>
              ) : <p className="tiho">Prvo izaberite dan.</p>}
              {izbor.razlog === 'sterilizacija' && <p className="info"><Ikona ime="zvono" velicina={18} />Za sterilizaciju je ovo termin dogovora. Dan prije dobijete upute (bez hrane od večeri prije).</p>}
            </fieldset>
          )}

          {korak === 3 && (
            <fieldset>
              <legend>Kome da pošaljemo potvrdu?</legend>
              <div className="polja">
                <label className="polje"><span>Ime i prezime</span>
                  <input autoComplete="name" value={izbor.ime} onChange={(e) => postavi({ ime: e.target.value })} />
                </label>
                <label className="polje"><span>Telefon (WhatsApp ili SMS)</span>
                  <input type="tel" inputMode="tel" autoComplete="tel" value={izbor.telefon} onChange={(e) => postavi({ telefon: e.target.value })} placeholder="065 123 456" />
                </label>
              </div>
              <label className="kvadrat">
                <input type="checkbox" checked={izbor.podsjetnik} onChange={(e) => postavi({ podsjetnik: e.target.checked })} />
                <span><b>Podsjetite me i na sljedeću vakcinu</b><small>Sedam dana prije, na WhatsApp. Možete isključiti kad god hoćete.</small></span>
              </label>
              <div className="sazetak">
                <div><span>Ljubimac</span><b>{imeLjubimca}</b></div>
                <div><span>Razlog</span><b>{RAZLOZI.find((r) => r.id === izbor.razlog)?.naziv}</b></div>
                <div><span>Termin</span><b>{datumLijepo(izbor.datum)} u {sat(izbor.min)}</b></div>
              </div>
            </fieldset>
          )}

          <div className="obrazac__dno">
            {korak > 0 ? <button type="button" className="dugme dugme--tiho" onClick={() => setKorak(korak - 1)}><Ikona ime="nazad" velicina={18} />Nazad</button> : <span />}
            <button type="submit" className="dugme dugme--glavno dugme--veliko" disabled={!mozeDalje}>
              {korak === 3 ? 'Potvrdite termin' : 'Dalje'}<Ikona ime={korak === 3 ? 'kvacica' : 'strelica'} velicina={18} />
            </button>
          </div>
        </form>
        <p className="napomena-skica">Skica: zakazivanje je probno, ništa se ne šalje ambulanti.</p>
      </div>
    </section>
  )
}
