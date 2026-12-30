import { useKoraci } from './koraci.js'
import './tok.css'

// Jedna narudžba prolazi kroz posao: svaki korak ima svoj ekran. Klik na korak ga otvara.
export default function TokNarudzbe({ t }) {
  const { ref, k, setK, ide } = useKoraci(t.koraci.length, 4200)
  const sad = t.koraci[k]
  return (
    <section className="sek bez-vrha" id="narudzba">
      <div className="okvir" ref={ref}>
        <div className="sek-zag">
          <h2 className="n2">{t.naslov[0]} <span>{t.naslov[1]}</span></h2>
          <p>{t.opis}</p>
        </div>
        <div className="nr" data-naginji="3">
          <ol className="nr-put">
            {t.koraci.map((x, n) => (
              <li key={x.ime} className={n < k ? 'bio' : n === k ? 'sad' : undefined}>
                <button type="button" aria-current={n === k ? 'step' : undefined} onClick={() => setK(n)}>
                  <b>{x.ime}</b>
                  <span>{x.opis}</span>
                  <i aria-hidden="true">{n === k && <i key={k} className={ide ? 'ide' : undefined} style={{ '--od': 0, '--do': 1, '--t': '4200ms' }} />}</i>
                </button>
              </li>
            ))}
          </ol>
          <div className="nr-ekran" key={k}>
            <p className="nr-naslov">{sad.ekran.naslov}</p>
            <dl>
              {sad.ekran.redovi.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
            </dl>
            {sad.ekran.kod && <span className="nr-kod" aria-hidden="true" />}
            <p className="nr-stanje">{sad.ekran.stanje}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
