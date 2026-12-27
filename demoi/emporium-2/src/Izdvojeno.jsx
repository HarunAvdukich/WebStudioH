import { useState } from 'react'
import { poc, OSNOVA, kolicina, uPonudi } from './podaci'
import { Str } from './Brojke'
import { Kartica } from './Kartica'

// Odmah ispod izloga: nekretnine koje je sama agencija označila kao "Top ponuda" i ono što je posljednje stiglo.
// Jezičci su naslov odjeljka. Raspored kao strana kataloga: jedna velika, dvije pored nje i tri ispod.
const JEZICCI = [['izdvojeno', 'Izdvojeno', 'Nekretnine sa oznakom Top ponuda.'], ['najnovije', 'Najnovije', 'Posljednje što je stiglo u ponudu.']]
export function Izdvojeno() {
  const [j, setJ] = useState('izdvojeno')
  return (
    <section className="izdvojeno" id="izdvojeno" aria-labelledby="izdvojeno-n">
      <h2 className="skriven" id="izdvojeno-n">Izdvojena ponuda</h2>
      <div className="glava">
        <div className="jezicci" role="group" aria-label="Izdvojeno ili najnovije">
          {JEZICCI.map(([q, t]) => <button key={q} type="button" aria-pressed={j === q} onClick={() => setJ(q)}>{t}</button>)}
        </div>
        <p>{JEZICCI.find(([q]) => q === j)[2]} Za kupce je naša usluga besplatna.</p>
      </div>
      <div className="strana-k" key={j}>{poc[j].map((x, i) => <Kartica key={x.id} x={x} velika={!i} />)}</div>
      <p className="dalje"><a className="dugme pun u-ponudu" href={`${OSNOVA}/nekretnine`}>Pogledajte cijelu ponudu<Str d="s" /></a><a className="vise-link" href={`${OSNOVA}/nekretnine?a=najam`}>Za najam: {kolicina(uPonudi('najam', 'sve'), 'sve')}</a></p>
    </section>
  )
}
