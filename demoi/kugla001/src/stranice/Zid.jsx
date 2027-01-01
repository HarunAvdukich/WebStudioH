import Kalkulator from '../Kalkulator.jsx'
import { Kartica, Veza } from '../dijelovi.jsx'
import { useKatalog } from '../podaci.js'
import { useBoja } from '../stanje.jsx'
export default function ZidStranica() {
  useBoja('#7bd65a'); const k = useKatalog(), l = k ? k.artikli.filter((a) => a.g === 'zidovi').slice(0, 10) : []
  return <div className="str" style={{ '--gel': 'var(--zidovi)' }}><Kalkulator h="h1" />
    <section className="jos"><div className="gl"><h2 className="nas">Tapete, folije i lajsne</h2><Veza className="veza" to="/prodavnica?odjel=zidovi">Vidi cijeli odjel</Veza></div><ul className="mreza">{l.map((a, i) => <Kartica key={a.id} a={a} red={i} />)}</ul></section></div>
}
