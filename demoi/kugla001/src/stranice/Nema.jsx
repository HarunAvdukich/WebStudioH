import { Veza } from '../dijelovi.jsx'
export default function Nema({ artikal }) {
  return <section className="nema"><div className="pala" aria-hidden="true">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ '--n': i, '--x': ((i * 37) % 100) + '%', '--r': ((i * 71) % 90) - 45 + 'deg', '--v': 18 + ((i * 13) % 34) + 'px' }} />)}</div><h1>{artikal ? 'Taj artikal više nije na kugli.' : 'Ovo ogledalce je ispalo.'}</h1><p>{artikal ? 'Možda je prodat ili je link star.' : 'Stranica ne postoji ili je premještena.'}</p><div className="red"><Veza className="dug" to="/">Nazad na kuglu</Veza><Veza className="dug okv" to="/prodavnica">Prodavnica</Veza></div></section>
}
