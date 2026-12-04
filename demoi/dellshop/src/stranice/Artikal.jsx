import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica from '../dijelovi/Kartica.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { useKatalog, useOpis, slika, km, naziv, boje } from '../podaci.js'
import { Mrvice } from './Kategorija.jsx'
import Nema from './Nema.jsx'

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const a = k?.poSlugu.get(slug)
  const o = useOpis(a)
  const { dodaj } = useKorpa()
  const nav = useNavigate()
  const [sl, setSl] = useState(0)
  const [kol, setKol] = useState(1)
  const [sveOpis, setSveOpis] = useState(false)

  useEffect(() => { setSl(0); setKol(1); setSveOpis(false) }, [slug])
  useEffect(() => { if (a) document.title = `${a.n} · ${km(a.c)} · DELLSHOP` }, [a])

  const slicni = useMemo(() => {
    if (!k || !a) return []
    const vid = new Set([a.v || a.id])
    return k.artikli.filter((x) => x.k === a.k && x.id !== a.id)
      .sort((x, y) => Math.abs(x.c - a.c) - Math.abs(y.c - a.c))
      .filter((x) => { const kl = x.v || x.id; if (vid.has(kl)) return false; vid.add(kl); return true })
      .slice(0, 4)
  }, [k, a])

  if (!k) return <div className="omot stranica"><div className="artikal-ucitava" aria-busy="true" /></div>
  if (!a) return <Nema />

  const g = k.grupa[a.g]
  const sve = o?.sl?.length ? o.sl : [a.img]
  const v = boje(k, a)
  const opis = o?.o || ''
  const dugo = opis.length > 520

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[[g?.n, '/kategorija/' + a.g], [k.imePod[a.k], `/kategorija/${a.g}?pod=${a.k}`], [naziv(a)]]} />
      <div className="artikal">
        <div className="galerija">
          <div className="galerija-glavna">
            <img src={slika(sve[sl] || a.img)} alt={a.n} key={sve[sl]} />
            {a.u && <span className="oznaka polovan">Polovan</span>}
          </div>
          {sve.length > 1 && (
            <div className="galerija-male" role="group" aria-label="Slike artikla">
              {sve.map((s, i) => (
                <button key={s} className={i === sl ? 'akt' : ''} onClick={() => setSl(i)} aria-label={`Slika ${i + 1}`} aria-pressed={i === sl}>
                  <img src={slika(s)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="artikal-info">
          <span className="marka">{a.tb || a.b}</span>
          <h1>{a.n}</h1>
          {a.p && <p className="artikal-spec">{a.p}</p>}
          <div className="artikal-cijena">
            <b>{km(a.c)}</b>
            <span className="na-stanju"><i /> {a.q > 0 && a.q <= 5 ? `Na stanju: još ${a.q} kom` : 'Na stanju'}</span>
          </div>

          {v && (
            <div className="artikal-boje">
              <p>Boja: <b>{a.boja}</b></p>
              <div className="boje velike" role="group" aria-label="Izaberite boju">
                {v.map((x) => (
                  <button key={x.id} type="button" className={'boja' + (x.id === a.id ? ' izabrana' : '')} style={{ '--b': x.hex }}
                    aria-label={x.boja} aria-pressed={x.id === a.id} onClick={() => nav('/artikal/' + x.s, { replace: true })} />
                ))}
              </div>
            </div>
          )}

          <div className="artikal-kupi">
            <Kolicina kol={kol} onKol={(n) => setKol(Math.max(1, Math.min(n, a.q || 20)))} ime={a.n} />
            <button className="dugme dugme-lime" onClick={() => dodaj(a, kol)}><Ikona ime="korpa" vel={19} /> Dodaj u korpu</button>
            <button className="dugme" onClick={() => { dodaj(a, kol); nav('/korpa') }}>Kupi odmah</button>
          </div>

          <ul className="artikal-uslovi">
            <li><Ikona ime="kamion" vel={20} /><span><b>Dostava BH Poštom</b> na cijelu BiH</span></li>
            <li><Ikona ime="novac" vel={20} /><span><b>Plaćanje pouzećem</b> ili uplatom na račun</span></li>
            <li><Ikona ime="poruka" vel={20} /><span><b>Imate pitanje?</b> Odgovaramo za oko 2 sata</span></li>
            <li><Ikona ime="stit" vel={20} /><span><b>{a.u ? 'Pregledan u radnji' : 'Novo, u originalnom pakovanju'}</b>{a.u ? ', slikan prije prodaje' : ''}</span></li>
          </ul>
        </div>
      </div>

      {(o?.sp?.length > 0 || opis) && (
        <div className="artikal-detalji">
          {o?.sp?.length > 0 && (
            <section aria-labelledby="spec-n">
              <h2 id="spec-n">Specifikacije</h2>
              <table className="spec-tabela"><tbody>
                {o.sp.map(([n, v], i) => <tr key={i}><th scope="row">{n}</th><td>{v}</td></tr>)}
              </tbody></table>
            </section>
          )}
          {opis && (
            <section aria-labelledby="opis-n">
              <h2 id="opis-n">Opis</h2>
              <div className={'opis' + (dugo && !sveOpis ? ' skraceno' : '')}>
                {opis.split('\n').map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {dugo && <button className="link-dugme" onClick={() => setSveOpis((s) => !s)}>{sveOpis ? 'Prikaži manje' : 'Prikaži cijeli opis'} <Ikona ime="dolje" vel={16} /></button>}
            </section>
          )}
        </div>
      )}

      {slicni.length > 0 && (
        <section className="slicni" aria-labelledby="sl-n">
          <div className="odjeljak-glava red">
            <h2 id="sl-n">Slično u odjelu {k.imePod[a.k]}</h2>
            <Link to={`/kategorija/${a.g}?pod=${a.k}`} className="link-strelica">Svi artikli <Ikona ime="strelica" vel={16} /></Link>
          </div>
          <div className="mreza-artikala">{slicni.map((x) => <Kartica key={x.id} a={x} />)}</div>
        </section>
      )}
    </div>
  )
}
