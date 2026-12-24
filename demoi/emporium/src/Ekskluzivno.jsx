import { useRef, useState } from 'react'
import { poc, OSNOVA, broj, cijena, km, kratko, kupatila, poKvadratu, sobe, fotoEks } from './podaci'
import { AGENTICE, TEL, wa } from './firma'
import { linkNekretnine } from './put'
import { Str } from './Brojke'

// Ekskluzivne: nekretnine za koje agencija ima ugovor o ekskluzivnom zastupanju. Koje su to, bira agencija u WordPressu
// oznakom "Ekskluzivno" na oglasu; sekcija sama uzme naziv, cijenu, podatke i fotografije iz tog oglasa.
// Radi za jednu do osam nekretnina, a kad nije označena nijedna, ni sekcije ni stavke u meniju nema.
const E = poc.ekskluzivno, N = E.length
const uk = (x) => [x.m && `${broj(x.m)}\u00a0m²`, x.s && sobe(x.s), x.k && kupatila(x.k), x.sp && `${x.sp}. sprat`, x.par && `parcela ${x.par}`].filter(Boolean).join(', ')
const obilazak = (x) => { const a = AGENTICE.find((q) => q.k === x.g); return wa(`Dobar dan${a ? ` ${a.k}` : ''}, želim pogledati: ${kratko(x)} (ID ${x.e || x.id}).`, a?.tel || TEL) }

// Lijevo cijela fotografija i sličice ispod nje, desno spisak: sve cijene se čitaju odjednom, a klik promijeni sliku.
export function Ekskluzivno() {
  const [a, setA] = useState(0)
  const [f, setF] = useState(0)
  const bila = useRef(null)   // prethodna fotografija stoji ispod nove dok se nova ne pojavi
  if (!N) return null
  const x = E[a], sad = x.f4[f] || x.f4[0]
  const pokazi = (i, j) => { bila.current = sad; setA(i); setF(j) }
  return (
    <section className="eks" id="ekskluzivno" aria-labelledby="eks-n">
      <div className="nas"><h2 id="eks-n">Ekskluzivne nekretnine</h2><p>Ove nekretnine imate samo kod nas: vlasnici su nam povjerili ekskluzivno zastupanje.</p></div>
      <div className="eks-u" data-foto="">
        <div className="eks-f">
          <a className="film" href={linkNekretnine(x)} tabIndex={-1} aria-hidden="true">
            {bila.current && bila.current !== sad && <img src={fotoEks(bila.current)} alt="" />}
            <img key={sad} className={bila.current ? 'nova' : undefined} src={fotoEks(sad)} alt="" loading="lazy" />
          </a>
          {x.f4.length > 1 && <div className="sli" role="group" aria-label={`Fotografije: ${kratko(x)}`}>{x.f4.map((q, j) => <button key={q} type="button" aria-label={`Fotografija ${j + 1}`} aria-pressed={j === f} onClick={() => j !== f && pokazi(a, j)}><img src={fotoEks(q)} alt="" loading="lazy" /></button>)}</div>}
        </div>
        <div className="eks-d">
          <ul>{E.map((e, i) => (
            <li key={e.id}><button type="button" aria-pressed={i === a} onClick={() => i !== a && pokazi(i, 0)}><span>{kratko(e)}</span><b>{e.c ? km(e.c) : 'Na upit'}</b></button></li>
          ))}</ul>
          <p>{uk(x)}{poKvadratu(x) && <> <span>{poKvadratu(x)}</span></>}</p>
          <div className="dvd"><a className="dugme lim" href={linkNekretnine(x)}>Pogledajte nekretninu</a><a className="dugme natam" href={obilazak(x)} target="_blank" rel="noopener">Zakažite obilazak</a></div>
        </div>
      </div>
      {/* Telefon: iste nekretnine kao traka koja se prevlači prstom. */}
      <div className="eks-tel">
        {E.map((e) => (
          <article key={e.id} data-foto="">
            <a href={linkNekretnine(e)}><span className="film"><img src={fotoEks(e.f4[0])} alt="" loading="lazy" /></span><b>{cijena(e)}</b><span className="ime">{kratko(e)}</span><small>{uk(e)}</small></a>
            <a className="dugme natam" href={obilazak(e)} target="_blank" rel="noopener">Zakažite obilazak</a>
          </article>
        ))}
      </div>
      <a className="veza" href={`${OSNOVA}/nekretnine?ek=1`}>Sve ekskluzivne u ponudi<Str d="s" /></a>
    </section>
  )
}
