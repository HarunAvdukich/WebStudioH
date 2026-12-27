import { useRef, useState } from 'react'
import { poc, OSNOVA, broj, cijena, km, kratko, kupatila, poKvadratu, sobe, fotoEks } from './podaci'
import { AGENTICE, TEL, wa } from '../../emporium/src/firma'
import { linkNekretnine } from './put'
import { Str } from './Brojke'

// Ekskluzivne: nekretnine za koje agencija ima ugovor o ekskluzivnom zastupanju. Koje su to, bira agencija u WordPressu
// oznakom "Ekskluzivno" na oglasu. Radi za jednu do osam, a kad nije označena nijedna, ni sekcije ni stavke u meniju nema.
const E = poc.ekskluzivno
const uk = (x) => [x.m && `${broj(x.m)}\u00a0m²`, x.s && sobe(x.s), x.k && kupatila(x.k), x.sp && `${x.sp}. sprat`, x.par && `parcela ${x.par}`].filter(Boolean).join(', ')
const obilazak = (x) => { const a = AGENTICE.find((q) => q.k === x.g); return wa(`Dobar dan${a ? ` ${a.k}` : ''}, želim pogledati: ${kratko(x)} (ID ${x.e || x.id}).`, a?.tel || TEL) }

// Računar: spisak sa svim cijenama lijevo, fotografija do ivice ekrana desno. Klik na red promijeni fotografiju.
// Telefon: iste nekretnine kao traka koja se prevlači; dugme je uvijek na dnu kartice, pa su sva u istom redu.
export function Ekskluzivno() {
  const [a, setA] = useState(0)
  const [f, setF] = useState(0)
  const bila = useRef(null)   // prethodna fotografija stoji ispod nove dok se nova ne pojavi
  if (!E.length) return null
  const x = E[a], sad = x.f4[f] || x.f4[0]
  const pokazi = (i, j) => { bila.current = sad; setA(i); setF(j) }
  return (
    <section className="eks" id="ekskluzivno" aria-labelledby="eks-n">
      <div className="eks-t">
        <h2 id="eks-n">Ekskluzivne nekretnine</h2>
        <p>Ove nekretnine imate samo kod nas: vlasnici su nam povjerili ekskluzivno zastupanje.</p>
        <ul className="eks-l">{E.map((e, i) => (
          <li key={e.id}><button type="button" aria-pressed={i === a} onClick={() => i !== a && pokazi(i, 0)}><span>{kratko(e)}</span><b>{e.c ? km(e.c) : 'Na upit'}</b></button></li>
        ))}</ul>
        <p className="eks-o" aria-live="polite">{uk(x)}{poKvadratu(x) && <span>{poKvadratu(x)}</span>}</p>
        <div className="eks-d"><a className="dugme bijelo" href={linkNekretnine(x)}>Pogledajte nekretninu</a><a className="dugme obris" href={obilazak(x)} target="_blank" rel="noopener">Zakažite obilazak</a></div>
      </div>
      <div className="eks-f">
        <a className="eks-s" href={linkNekretnine(x)} tabIndex={-1} aria-hidden="true">
          {bila.current && bila.current !== sad && <img src={fotoEks(bila.current)} alt="" />}
          <img key={sad} className={bila.current ? 'nova' : undefined} src={fotoEks(sad)} alt="" loading="lazy" />
        </a>
        {x.f4.length > 1 && <div className="eks-m" role="group" aria-label={`Fotografije: ${kratko(x)}`}>{x.f4.map((q, j) => <button key={q} type="button" aria-label={`Fotografija ${j + 1}`} aria-pressed={j === f} onClick={() => j !== f && pokazi(a, j)}><img src={fotoEks(q)} alt="" loading="lazy" /></button>)}</div>}
      </div>
      <div className="eks-tel">
        {E.map((e) => (
          <article key={e.id}>
            <a className="eks-k" href={linkNekretnine(e)}><img src={fotoEks(e.f4[0])} alt="" loading="lazy" /><b>{cijena(e)}</b><span>{kratko(e)}</span><small>{uk(e)}</small></a>
            <a className="dugme obris" href={obilazak(e)} target="_blank" rel="noopener">Zakažite obilazak</a>
          </article>
        ))}
      </div>
      <a className="eks-sve" href={`${OSNOVA}/nekretnine?ek=1`}>Sve u ponudi<Str d="s" /></a>
    </section>
  )
}
