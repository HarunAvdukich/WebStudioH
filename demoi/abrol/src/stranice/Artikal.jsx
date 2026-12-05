import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Ikona from '../ikone.jsx'
import Kartica, { Odgovara } from '../dijelovi/Kartica.jsx'
import { Kolicina } from '../dijelovi/MiniKorpa.jsx'
import { useKorpa } from '../korpa.jsx'
import { useVozilo } from '../vozilo.jsx'
import { useKatalog, useOpis, slika, km, cijena, vozilaPoMarki, odgovara } from '../podaci.js'
import { Mrvice } from './Katalog.jsx'
import Nema from './Nema.jsx'

export default function Artikal() {
  const { slug } = useParams()
  const k = useKatalog()
  const a = k?.poSlugu.get(slug)
  const o = useOpis(a)
  const { dodaj } = useKorpa()
  const { voz, setVoz, otvoriUpit } = useVozilo()
  const nav = useNavigate()
  const [sl, setSl] = useState(0)
  const [kol, setKol] = useState(1)

  useEffect(() => { setSl(0); setKol(1) }, [slug])
  useEffect(() => { if (a) document.title = `${a.n} · ${cijena(a)} · ABROL` }, [a])

  const slicni = useMemo(() => {
    if (!k || !a) return []
    const tez = (x) => (voz && odgovara(x, voz) === 'da' ? 0 : 1)
    return k.artikli.filter((x) => x.k === a.k && x.id !== a.id && !x.up)
      .sort((x, y) => tez(x) - tez(y) || Math.abs(x.c - a.c) - Math.abs(y.c - a.c)).slice(0, 4)
  }, [k, a, voz])

  if (!k) return <div className="omot stranica"><div className="artikal-ucitava" aria-busy="true" /></div>
  if (!a) return <Nema />

  const g = k.grupa[a.g]
  const sve = o?.sl?.length ? o.sl : [a.img]
  const vozila = vozilaPoMarki(k, a)
  const sp = o?.sp || []
  const opis = (o?.o || '').split('\n').filter((p) => p.trim() && !/^Želite provjeriti|^Pošaljite nam sljedeće|^Naš tim će|Pravi dijelovi za vaše vozilo/i.test(p))
  const fit = odgovara(a, voz)

  return (
    <div className="omot stranica">
      <Mrvice dijelovi={[[g?.n, '/kategorija/' + a.g], [k.imePod[a.k], `/kategorija/${a.g}?pod=${a.k}`], [a.n]]} />
      <div className="artikal">
        <div className="galerija">
          <div className="galerija-glavna">
            <img src={slika(sve[sl] || a.img)} alt={a.n} key={sve[sl]} />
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
          <div className="kartica-vrh"><span className="vrsta">{k.imePod[a.k]}</span>{a.b && <span className="proizvodjac">{a.b}</span>}</div>
          <h1>{a.n}</h1>
          {a.br && <p className="kat-broj veliki"><span>Kataloški broj</span> {a.br}</p>}

          <div className="kompatibilnost">
            <h2><Ikona ime="auto" vel={18} /> {a.sv ? 'Odgovara za sva vozila' : vozila.length ? 'Odgovara za' : 'Vozilo'}</h2>
            {a.sv ? (
              <p>Set se slaže prema Vašem motoru. Pošaljite broj šasije i javimo tačnu cijenu.</p>
            ) : vozila.length ? (
              <ul className="kompat-lista">
                {vozila.map(([n, mo, s]) => (
                  <li key={s}><b>{n}</b>{mo.length ? mo.map((x) => (
                    <button key={x} className={'kompat-model' + (voz?.m === s && voz?.mo === x ? ' akt' : '')} onClick={() => setVoz({ m: s, mo: x })} title={`Postavi ${n} ${x} kao moje vozilo`}>{x}</button>
                  )) : <span className="kompat-svi">modeli po broju šasije</span>}</li>
                ))}
              </ul>
            ) : (
              <p>U oglasu nije navedeno vozilo. Pošaljite nam broj šasije pa provjerimo.</p>
            )}
            {a.mo && <p className="kompat-motor">Motor: <b>{a.mo}</b></p>}
            {voz && fit === 'ne' && <p className="ne-odgovara"><Ikona ime="upitnik" vel={16} /> Za Vaše vozilo nije naveden. Pitajte nas, možda imamo drugi dio.</p>}
            <Odgovara a={a} />
          </div>

          <div className="artikal-cijena">
            <b>{cijena(a)}</b>
            {a.up ? <span className="sitno">Cijena zavisi od motora i godišta</span> : <span className="na-stanju"><i /> Na stanju u Mostaru</span>}
          </div>

          {a.up ? (
            <div className="artikal-kupi">
              <button className="dugme dugme-crveno veliko" onClick={() => otvoriUpit({ dio: a.n, a })}><Ikona ime="poruka" vel={19} /> Pošaljite upit za cijenu</button>
            </div>
          ) : (
            <div className="artikal-kupi">
              <Kolicina kol={kol} onKol={(n) => setKol(Math.max(1, Math.min(n, 20)))} ime={a.n} />
              <button className="dugme dugme-crveno" onClick={() => dodaj(a, kol)}><Ikona ime="korpa" vel={19} /> Dodaj u korpu</button>
              <button className="dugme" onClick={() => { dodaj(a, kol); nav('/korpa') }}>Kupi odmah</button>
            </div>
          )}
          {!a.up && <button className="link-dugme" onClick={() => otvoriUpit({ dio: a.n + (a.br ? ` (${a.br})` : ''), a })}>Niste sigurni da odgovara? Provjerimo po broju šasije <Ikona ime="strelica" vel={15} /></button>}

          <ul className="artikal-uslovi">
            <li><Ikona ime="poruka" vel={20} /><span><b>Odgovor za par minuta</b> na upit i provjeru</span></li>
            <li><Ikona ime="novac" vel={20} /><span><b>Pouzeće</b> ili uplata na račun</span></li>
            <li><Ikona ime="lokacija" vel={20} /><span><b>Preuzimanje u Mostaru</b> ili slanje po dogovoru</span></li>
            <li><Ikona ime="stit" vel={20} /><span><b>{a.u ? 'Polovan dio' : 'Nov dio'}</b>{a.b ? `, proizvođač ${a.b}` : ''}</span></li>
          </ul>
        </div>
      </div>

      <div className="artikal-detalji">
        <section aria-labelledby="spec-n">
          <h2 id="spec-n">Podaci o dijelu</h2>
          <table className="spec-tabela"><tbody>
            <tr><th scope="row">Vrsta</th><td>{k.imePod[a.k]}</td></tr>
            {sp.map(([n, v], i) => <tr key={i}><th scope="row">{n}</th><td className={n === 'Kataloški broj' ? 'mono' : ''}>{v}</td></tr>)}
            <tr><th scope="row">Šifra oglasa</th><td className="mono">{a.id}</td></tr>
          </tbody></table>
        </section>
        <section aria-labelledby="opis-n">
          <h2 id="opis-n">Opis</h2>
          <div className="opis">
            {opis.length ? opis.map((p, i) => <p key={i}>{p}</p>) : <p>{a.u ? 'Polovan' : 'Nov'} dio: {a.n.toLowerCase()}{vozila.length ? `, za ${vozila.map(([n, mo]) => n + (mo.length ? ' ' + mo.join(', ') : '')).join('; ')}` : ''}.</p>}
            <p className="opis-napomena">Prije slanja provjerimo da dio odgovara Vašem vozilu. Uz narudžbu možete upisati broj šasije.</p>
          </div>
        </section>
      </div>

      {slicni.length > 0 && (
        <section className="slicni" aria-labelledby="sl-n">
          <div className="odjeljak-glava red">
            <h2 id="sl-n">Još iz odjela {k.imePod[a.k]}</h2>
            <Link to={`/kategorija/${a.g}?pod=${a.k}`} className="link-strelica">Svi <Ikona ime="strelica" vel={16} /></Link>
          </div>
          <div className="mreza-artikala">{slicni.map((x) => <Kartica key={x.id} a={x} />)}</div>
        </section>
      )}
    </div>
  )
}
