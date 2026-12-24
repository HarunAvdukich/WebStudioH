import { useEffect, useRef, useState } from 'react'
import { poc, OSNOVA, broj, cijena, km, kratko, kupatila, poKvadratu, sobe, fotoEks } from './podaci'
import { AGENTICE, TEL, wa } from './firma'
import { linkNekretnine } from './put'
import { Str } from './Brojke'
import { izroni, krov, ulaz } from './ulaz'

// Ekskluzivne: nekretnine za koje agencija ima ugovor o ekskluzivnom zastupanju. Koje su to, bira agencija u WordPressu
// oznakom "Ekskluzivno" na oglasu; sekcija sama uzme naziv, cijenu, podatke i fotografije iz tog oglasa.
// Radi za jednu do osam nekretnina, a kad nije označena nijedna, ni sekcije ni stavke u meniju nema.
const E = poc.ekskluzivno, N = E.length
const S = N > 1 ? Math.min(16, 50 / (N - 1)) : 0   // širina jednog stuba, u postocima
const SIR = 100 - (N - 1) * S                      // širina otvorene nekretnine
const VRH = [36, 16, 46, 8, 30, 50, 22, 40]        // visine stubova, kao u znaku agencije
const uk = (x) => [x.m && `${broj(x.m)}\u00a0m²`, x.s && sobe(x.s), x.k && kupatila(x.k), x.sp && `${x.sp}. sprat`, x.par && `parcela ${x.par}`].filter(Boolean).join(', ')
const obilazak = (x) => { const a = AGENTICE.find((q) => q.k === x.g); return wa(`Dobar dan${a ? ` ${a.k}` : ''}, želim pogledati: ${kratko(x)} (ID ${x.e || x.id}).`, a?.tel || TEL) }

export function Ekskluzivno() {
  const [a, setA] = useState(N > 3 ? 3 : 0)
  const [sl, setSl] = useState([0, 0])   // [prikazana, prethodna] fotografija otvorene nekretnine
  const slika = useRef(null), opis = useRef(null), prvi = useRef(true), bila = useRef(a)
  useEffect(() => {
    if (prvi.current) { prvi.current = false; return }
    if (bila.current === a) krov(slika.current, 0, 650); else izroni(opis.current)
    bila.current = a
  }, [a, sl])
  if (!N) return null
  const otvori = (i) => { setA((i + N) % N); setSl([0, 0]) }
  const x = E[a], strip = S ? ((S - 1) / SIR) * 50 : 0
  return (
    <section className="eks" id="ekskluzivno" aria-labelledby="eks-n">
      <div className="eks-g">
        <div><h2 id="eks-n">Ekskluzivne nekretnine</h2><p>Ove nekretnine imate samo kod nas: vlasnici su nam povjerili ekskluzivno zastupanje.</p></div>
        {N > 1 && <div className="str1"><button type="button" aria-label="Prethodna nekretnina" onClick={() => otvori(a - 1)}><Str d="l" /></button><button type="button" aria-label="Sljedeća nekretnina" onClick={() => otvori(a + 1)}><Str d="d" /></button></div>}
      </div>
      <div className="stub">
        {E.map((e, i) => {
          const akt = i === a, l = i <= a ? i * S : a * S + SIR + 1 + (i - a - 1) * S, v = VRH[i % 8]
          return (
            <div key={e.id} className={`pan${akt ? ' akt' : ''}`} ref={ulaz} data-ulaz="stub" data-k={i} style={{ width: `${SIR}%`, transform: `translateX(${((akt ? l : l - SIR / 2 + (S - 1) / 2) / SIR) * 100}%)`, clipPath: akt ? 'polygon(0% 7%,100% 0%,100% 100%,0% 100%)' : `polygon(${50 - strip}% ${v + 5}%,${50 + strip}% ${v}%,${50 + strip}% 100%,${50 - strip}% 100%)` }}>
              {akt && sl[1] !== sl[0] && <img src={fotoEks(e.f4[sl[1]])} alt="" />}
              <img key={akt ? sl[0] : 0} ref={akt ? slika : undefined} src={fotoEks(e.f4[akt ? sl[0] : 0])} alt={akt ? kratko(e) : ''} loading="lazy" />
              <button type="button" aria-label={`${kratko(e)}, ${cijena(e)}`} aria-pressed={akt} onClick={() => otvori(i)} />
              <span className="eti" aria-hidden="true" style={{ left: `${50 - strip}%`, width: `${strip * 2}%` }}>{e.vr}<b>{e.c ? broj(e.c) : 'na upit'}</b></span>
              {akt && e.f4.length > 1 && <div className="sli" role="group" aria-label="Fotografije">{e.f4.map((f, j) => <button key={f} type="button" aria-label={`Fotografija ${j + 1}`} aria-pressed={j === sl[0]} onClick={() => j !== sl[0] && setSl([j, sl[0]])}><img src={fotoEks(f)} alt="" loading="lazy" /></button>)}</div>}
            </div>
          )
        })}
      </div>
      <div className="eks-o" ref={opis}>
        <div><h3>{kratko(x)}</h3><p>{uk(x)}</p></div>
        <p className="cj">{x.c ? km(x.c) : 'Cijena na upit'}{poKvadratu(x) && <small>{poKvadratu(x)}</small>}</p>
        <div className="dvd"><a className="dugme lim" href={linkNekretnine(x)}>Pogledajte nekretninu</a><a className="dugme natam" href={obilazak(x)} target="_blank" rel="noopener">Zakažite obilazak</a></div>
      </div>
      {/* Telefon: iste nekretnine kao traka koja se prevlači prstom. */}
      <div className="eks-tel">
        {E.map((e) => (
          <article key={e.id} className="eks-k">
            <div className="ft"><img src={fotoEks(e.f4[0])} alt="" loading="lazy" /></div>
            <b>{cijena(e)}</b><h3>{kratko(e)}</h3><p>{uk(e)}</p>
            <a className="dugme lim" href={linkNekretnine(e)}>Pogledajte nekretninu</a><a className="dugme natam" href={obilazak(e)} target="_blank" rel="noopener">Zakažite obilazak</a>
          </article>
        ))}
      </div>
      <p className="eks-sve"><a className="veza" href={`${OSNOVA}/nekretnine?ek=1`}>Sve ekskluzivne u ponudi<Str d="s" /></a></p>
    </section>
  )
}
