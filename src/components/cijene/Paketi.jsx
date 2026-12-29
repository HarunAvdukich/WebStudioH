import { useState } from 'react'
import { Link } from 'react-router-dom'
import { waLink, popuni } from '../../lib/whatsapp.js'

// Tri usluge, svaka sa Osnovnim i Plus paketom jedan pored drugog. Na telefonu se paket bira
// prekidačem na kartici (radio i :has u CSS-u, radi i bez JavaScripta), a oba su uvijek u HTML-u.
function Paket({ ime, cijena, bilo, uz, rok, sve, stavke, link, n, usluga, plus = false }) {
  return (
    <div className={`pk__paket${plus ? ' pk__paket--plus' : ' pk__paket--osnovno'}`}>
      <p className="pk__ime">{ime}</p>
      <p className="pk__cijena">
        <strong>{cijena}</strong>
        {bilo && <span><span className="sr-only">{n.bilo} </span><s>{bilo}</s></span>}
      </p>
      {uz && <p className="pk__uz">{uz}</p>}
      {rok && <p className="pk__rok">{rok}</p>}
      {sve && <p className="pk__rok">{sve}</p>}
      <ul className="ci-kv">{stavke.map((s) => <li key={s}>{s}</li>)}</ul>
      <a className={`ok-dugme pk__dugme${plus ? ' pk__dugme--obrub' : ''}`} href={link} target="_blank" rel="noopener">{n.dugme}<span className="sr-only">: {usluga}, {ime}</span></a>
    </div>
  )
}

export default function Paketi({ n, plus }) {
  const [odr, setOdr] = useState(false)
  const poruka = (k, paket, cijena) => waLink(popuni(n.poruka, { usluga: k.uPoruci, paket, cijena, odrzavanje: odr ? n.odrzavanje.uPoruci : '' }))
  return (
    <section className="st-dio ci-narudzba">
      <div className="st-sirina">
        <h2 className="st-h2">{n.naslov}</h2>
        <div className="ci-vrh">
          {n.akcija && <p className="ci-akcija"><b>{n.akcija.oznaka}</b> {n.akcija.tekst}</p>}
          <label className="ci-odr">
            <input type="checkbox" checked={odr} onChange={(e) => setOdr(e.target.checked)} />
            <span>{n.odrzavanje.ime}</span>
          </label>
        </div>
        {n.kartice.map((k, i) => {
          const p = plus.paketi.find((x) => x.ime === `${k.ime} ${plus.oznaka}`)
          return (
            <article key={k.ime} className="pk" id={`paket-${i + 1}`}>
              <div className="pk__usluga">
                <h3>{k.ime}</h3>
                <p>{k.opis}</p>
              </div>
              <div className="pk__izbor" role="radiogroup" aria-label={`${n.izbor}: ${k.ime}`}>
                {[[k.paket, k.cijena.od, 'osnovno'], [plus.oznaka, p.cijena, 'plus']].map(([ime, cijena, id]) => (
                  <label key={id}>
                    <input type="radio" name={`paket-${i}`} value={id} defaultChecked={id === 'osnovno'} />
                    <span><b>{ime}</b> {cijena}</span>
                  </label>
                ))}
              </div>
              <Paket n={n} usluga={k.ime} ime={k.paket} cijena={k.cijena.od} bilo={k.cijena.bilo} uz={odr && n.odrzavanje.uzCijenu} rok={n.rok} stavke={k.stavke} link={poruka(k, k.paket, k.cijena.od)} />
              <Paket n={n} usluga={k.ime} ime={plus.oznaka} cijena={p.cijena} uz={odr && (p.odrPlus ? n.odrzavanje.uzPlus : n.odrzavanje.uzCijenu)} sve={plus.sve} stavke={p.stavke} link={poruka(k, plus.oznaka, p.cijena)} plus />
            </article>
          )
        })}
        <p className="ci-dokaz">{plus.dokaz.tekst} <Link to={plus.dokaz.put}>{plus.dokaz.ime}</Link></p>
        <div className="ci-vece">
          <div>
            <h3>{n.vece.ime}</h3>
            <p>{n.vece.opis}</p>
          </div>
          <a className="ok-dugme pk__dugme pk__dugme--obrub" href={waLink(n.vece.poruka)} target="_blank" rel="noopener">{n.vece.dugme}</a>
        </div>
      </div>
    </section>
  )
}
