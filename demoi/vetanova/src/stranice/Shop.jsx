// Pet shop u ambulanti: rezervacija ide na WhatsApp, preuzima se u ambulanti.
import { useState } from 'react'
import { AMBULANTA, ARTIKLI, SHOP_GRUPE, slika } from '../podaci.js'
import { Ikona } from '../ikone.jsx'
import { useStanje } from '../stanje.jsx'

function Artikal({ a }) {
  const { uKorpu, korpa } = useStanje()
  const [pak, setPak] = useState(a.pakovanja[0])
  const kolicina = korpa[`${a.id}|${pak}`] || 0
  return (
    <article className="artikal">
      <div className="artikal__vreca" style={{ '--b': a.boja }} aria-hidden="true">
        <span className="artikal__brend">{a.brend}</span>
        <span className="artikal__naziv-vreca">{a.naziv}</span>
      </div>
      <div className="artikal__tijelo">
        <p className="artikal__brend-mali">{a.brend}</p>
        <h3>{a.naziv}</h3>
        <p className="artikal__opis">{a.opis}</p>
        <div className="pakovanja" role="radiogroup" aria-label={`Pakovanje: ${a.naziv}`}>
          {a.pakovanja.map((p) => (
            <button key={p} type="button" role="radio" aria-checked={pak === p} className={pak === p ? 'da' : ''} onClick={() => setPak(p)}>{p}</button>
          ))}
        </div>
        <div className="artikal__dno">
          <span className="cijena">Cijena u ambulanti</span>
          {kolicina ? (
            <div className="kolicina">
              <button type="button" aria-label="Manje" onClick={() => uKorpu(a.id, pak, -1)}><Ikona ime="minus" velicina={16} /></button>
              <span aria-live="polite">{kolicina}</span>
              <button type="button" aria-label="Više" onClick={() => uKorpu(a.id, pak, 1)}><Ikona ime="plus" velicina={16} /></button>
            </div>
          ) : (
            <button type="button" className="dugme dugme--malo dugme--glavno" onClick={() => uKorpu(a.id, pak, 1)}>Rezerviši</button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Shop() {
  const { korpa, isprazniKorpu } = useStanje()
  const [grupa, setGrupa] = useState('sve')
  const [poslano, setPoslano] = useState(false)
  const stavke = Object.entries(korpa).map(([k, n]) => {
    const [id, pak] = k.split('|')
    return { a: ARTIKLI.find((x) => x.id === id), pak, n }
  }).filter((s) => s.a)
  const lista = grupa === 'sve' ? ARTIKLI : ARTIKLI.filter((a) => a.grupa === grupa)
  const poruka = `Dobar dan, rezervisao/la bih u ambulanti:\n${stavke.map((s) => `• ${s.a.brend} ${s.a.naziv}, ${s.pak} × ${s.n}`).join('\n')}\nPreuzeću lično. Hvala!`

  return (
    <section className="stranica">
      <div className="omot">
        <div className="shop-glava">
          <div className="stranica__glava">
            <p className="nadnaslov">Pet shop u ambulanti</p>
            <h1>Rezervišite hranu, preuzmite uz pregled</h1>
            <p>Hrana koju preporučujemo pacijentima, poslastice i oprema. Ne znate šta da uzmete? Pitajte nas na pregledu.</p>
          </div>
          <img className="shop-glava__slika" src={slika('shop-zid')} alt="Hrana za ljubimce na polici u ambulanti Vetanova" width="640" height="480" />
        </div>

        <div className="filteri" role="tablist" aria-label="Grupe artikala">
          <button role="tab" aria-selected={grupa === 'sve'} className={grupa === 'sve' ? 'da' : ''} onClick={() => setGrupa('sve')}>Sve</button>
          {SHOP_GRUPE.map((g) => (
            <button key={g.id} role="tab" aria-selected={grupa === g.id} className={grupa === g.id ? 'da' : ''} onClick={() => setGrupa(g.id)}>{g.naziv}</button>
          ))}
        </div>

        <div className="shop">
          <div className="artikli">{lista.map((a) => <Artikal key={a.id} a={a} />)}</div>
          <aside className="rezervacija" aria-label="Rezervacija">
            <h2><Ikona ime="torba" />Rezervacija</h2>
            {poslano ? (
              <div className="rezervacija__poslano">
                <p><b>Poruka je spremna u WhatsAppu.</b> Kad je pošaljete, spremimo artikle i javimo kad možete preuzeti.</p>
                <button className="link-dugme" onClick={() => { setPoslano(false); isprazniKorpu() }}>Nova rezervacija</button>
              </div>
            ) : stavke.length ? (
              <>
                <ul className="rezervacija__lista">
                  {stavke.map((s) => <li key={`${s.a.id}${s.pak}`}><span>{s.a.brend} {s.a.naziv}<small>{s.pak}</small></span><b>× {s.n}</b></li>)}
                </ul>
                <a className="dugme dugme--glavno dugme--puno" href={`https://wa.me/${AMBULANTA.whatsapp}?text=${encodeURIComponent(poruka)}`} target="_blank" rel="noreferrer" onClick={() => setPoslano(true)}>
                  <Ikona ime="poruka" velicina={18} />Pošalji na WhatsApp
                </a>
                <p className="tiho">Plaćate pri preuzimanju u ambulanti, {AMBULANTA.adresa}.</p>
              </>
            ) : (
              <p className="tiho">Izaberite pakovanje i kliknite „Rezerviši“. Listu pošaljete jednom porukom.</p>
            )}
          </aside>
        </div>
        <p className="napomena-skica">Skica: brendovi su sa polica u ambulanti, a tačan spisak i cijene unosi ambulanta.</p>
      </div>
    </section>
  )
}
