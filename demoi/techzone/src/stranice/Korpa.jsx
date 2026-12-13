import Veza from '../dijelovi/Veza.jsx'
import { useStanje } from '../stanje.jsx'
import { km, slika } from '../podaci.js'
import { useTween } from '../pokreti.js'
import { FIRMA } from '../firma.js'
import { Plus, Minus, Zatvori, Strelica, Korpa as KorpaIkona, Kamion } from '../ikone.jsx'

export default function Korpa() {
  const { stavke, postavi, ukupno, broj } = useStanje()
  const iznos = useTween(ukupno)
  if (!stavke.length) {
    return (
      <div className="prazna-stranica">
        <KorpaIkona className="prazna-stranica__ikona" />
        <h1>Korpa je prazna.</h1>
        <p>Dodajte artikle pa se vratite ovdje.</p>
        <Veza to="/prodavnica" className="dugme dugme--tamno dugme--velika">Pogledajte artikle <Strelica /></Veza>
      </div>
    )
  }
  return (
    <div className="korpa-stranica">
      <h1>Korpa <span>{broj}</span></h1>
      <div className="korpa-stranica__trup">
        <ul className="ladica__lista ladica__lista--siroka">
          {stavke.map((s) => (
            <li key={s.id} className="stavka">
              <Veza to={`/artikal/${s.s}`} className="stavka__slika"><img src={slika(s.img)} alt="" /></Veza>
              <div className="stavka__tekst">
                <p className="stavka__brend">{s.b}</p>
                <Veza to={`/artikal/${s.s}`} className="stavka__naziv">{s.n}</Veza>
                <p className="stavka__jedinicna">{km(s.c)} po komadu</p>
              </div>
              <div className="kolicina" role="group" aria-label="Količina">
                <button type="button" onClick={() => postavi(s.id, s.kol - 1)} aria-label="Smanji količinu"><Minus /></button>
                <output>{s.kol}</output>
                <button type="button" onClick={() => postavi(s.id, s.kol + 1)} aria-label="Povećaj količinu"><Plus /></button>
              </div>
              <b className="stavka__zbir">{km(s.c * s.kol)}</b>
              <button type="button" className="stavka__ukloni" onClick={() => postavi(s.id, 0)} aria-label={`Ukloni ${s.n}`}><Zatvori /></button>
            </li>
          ))}
        </ul>
        <aside className="sazetak">
          <h2 className="mali-naslov">Sažetak</h2>
          <p><span>Artikli ({broj})</span><b>{km(iznos)}</b></p>
          <p><span>Dostava</span><em>potvrđuje se uz narudžbu</em></p>
          <p className="sazetak__ukupno"><span>Ukupno</span><b>{km(iznos)}</b></p>
          <Veza to="/narudzba" className="dugme dugme--velika dugme--puno">Nastavi na narudžbu <Strelica /></Veza>
          <p className="sazetak__sitno"><Kamion /> Dostava poštom, {FIRMA.dostava}.</p>
        </aside>
      </div>
    </div>
  )
}
