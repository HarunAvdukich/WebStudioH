import TrakaTelefona from './TrakaTelefona.jsx'
import { putKupca } from '../../stranice/putKupca.js'
import { skicaVrsta } from '../../skicaVrste.js'
import { prati } from '../../lib/statistika.js'
import './put-kupca.css'

// Tri telefona: put kupca kroz skicu jedne djelatnosti, pa dugme na istu skicu da ga prođete sami.
export default function PutKupca({ d, naslov, uvod, grad }) {
  const t = putKupca(d, skicaVrsta(d.vrsta).akcija)
  const skica = `/demoskica.html?${new URLSearchParams({ ime: d.primjer, vrsta: d.vrsta, sablon: '1', ...(grad ? { grad } : {}) })}`
  return (
    <section className="st-dio pk-put" aria-labelledby="put-kupca">
      <div className="st-sirina">
        <h2 className="st-h2" id="put-kupca">{naslov || t.naslov}</h2>
        <p className="st-uvod">{uvod || 'Prođite stranicu kao Vaš kupac. Ovo su snimci sa telefona.'}</p>
      </div>
      <TrakaTelefona redni lista={t.koraci} opis={t.naslov} />
      <div className="st-sirina pk-put__dno">
        <a className="ok-dugme" href={skica} target="_blank" rel="noopener" data-bez-zavjese onClick={() => prati('put-kupca', { vrsta: d.vrsta })}>{t.dugme}</a>
        <p>{d.primjer} je izmišljena firma. Na skici se ništa ne šalje, a Vaša bi imala Vaše ime, slike i cijene.</p>
      </div>
    </section>
  )
}
