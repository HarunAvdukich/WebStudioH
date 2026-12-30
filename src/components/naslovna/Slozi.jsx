import { useState } from 'react'
import { formatBroj } from '../../lib/pokreti/racun.js'
import './uzivo.css'

const km = (n) => `${formatBroj(n, 'bs')} KM`

// Posjetilac sam složi šta mu treba, a cijena "od" i poruka za nas se računaju odmah.
export default function Slozi({ t, wa }) {
  const [glavno, setGlavno] = useState(t.glavno[1].id)
  const [ukljuceno, setUkljuceno] = useState({})
  const shop = glavno === 'shop'

  // Stavka sa svojom cijenom za trenutni izbor (asistent uz web shop je drugi paket).
  const cijena = (s) => (shop && s.uzShop ? { ...s, ...s.uzShop } : s)
  const prikljuci = (s) => !s.uz || ukljuceno[s.uz]
  const dodaci = t.dodaci.filter((s) => ukljuceno[s.id] && prikljuci(s)).map(cijena)
  // Kanali zamjenjuju osnovnog asistenta, ne dodaju se na njega.
  const zamijenjeni = dodaci.map((s) => s.umjesto).filter(Boolean)
  const izabrano = [t.glavno.find((g) => g.id === glavno), ...dodaci.filter((s) => !zamijenjeni.includes(s.id))].filter((s) => s.id !== 'bez')
  const jednom = izabrano.reduce((z, s) => z + (s.km || 0), 0)
  const mjesecno = izabrano.reduce((z, s) => z + (s.mj || 0), 0)
  const uPonudi = izabrano.some((s) => !s.km && !s.mj)

  const iznos = jednom ? `${t.od} ${km(jednom)}` : mjesecno ? `${km(mjesecno)} ${t.mjesecno}` : izabrano.length ? t.uPonudi : '0 KM'
  const poruka = `${t.poruka} ${izabrano.map((s) => s.ime).join(', ') || t.nista}.`
    + (jednom ? ` ${t.okvirno} ${t.od} ${km(jednom)}` : '') + (mjesecno ? ` ${t.plus} ${km(mjesecno)} ${t.mjesecno}` : '') + `. ${t.bavim} `

  const cijenaStavke = (s) => (s.km ? `${t.od} ${km(s.km)}` : s.mj ? `${km(s.mj)} ${t.mjesecno}` : s.id === 'bez' ? '' : t.uPonudi)

  return (
    <section className="sek" id="cijene">
      <div className="okvir">
        <div className="sek-zag">
          <h2 className="n2">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
          <p>{t.opis}</p>
        </div>
        <div className="sl-mreza">
          <div>
            <fieldset className="sl-grupa">
              <legend>{t.prvo}</legend>
              {t.glavno.map((s) => (
                <label className="sl-stavka" key={s.id}>
                  <input type="radio" name="glavno" checked={glavno === s.id} onChange={() => setGlavno(s.id)} />
                  <span><b>{s.ime}</b>{s.opis}</span>
                  <em>{cijenaStavke(s)}</em>
                </label>
              ))}
            </fieldset>
            <fieldset className="sl-grupa">
              <legend>{t.drugo}</legend>
              {t.dodaci.filter(prikljuci).map((x) => {
                const s = cijena(x)
                return (
                  <label className={'sl-stavka' + (s.uz ? ' je-pod' : '')} key={s.id}>
                    <input type="checkbox" checked={!!ukljuceno[s.id]} onChange={(e) => setUkljuceno((u) => ({ ...u, [s.id]: e.target.checked }))} />
                    <span><b>{s.ime}</b>{s.opis}</span>
                    <em>{cijenaStavke(s)}{s.km && s.mj ? <small>{t.plus} {km(s.mj)} {t.mjesecno}</small> : null}</em>
                  </label>
                )
              })}
            </fieldset>
          </div>
          <div className="sl-zbir">
            <p className="sl-naslov">{t.vas}</p>
            <p className="sl-iznos" aria-live="polite">{iznos}</p>
            {jednom > 0 && mjesecno > 0 && <p className="sl-mj">{t.plus} {km(mjesecno)} {t.mjesecno}</p>}
            {izabrano.length > 0 ? <ul>{izabrano.map((s) => <li key={s.id}>{s.ime}</li>)}</ul> : <p className="sl-prazno">{t.prazno}</p>}
            {jednom > 0 && uPonudi && <p className="sl-mj">{t.ostalo}</p>}
            {jednom > 0 && <p className="sl-placanje">{t.placanje.replace('{iznos}', km(Math.round(jednom * t.prvaRata / 100)))}</p>}
            <a className="dugme zlatno" href={`${wa}?text=${encodeURIComponent(poruka)}`} target="_blank" rel="noopener">{t.dugme}</a>
            <p className="sl-linkovi">{t.linkovi.map((l) => <a href={l.link} key={l.link}>{l.ime}</a>)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
