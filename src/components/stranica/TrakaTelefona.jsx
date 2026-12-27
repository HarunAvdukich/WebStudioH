import './traka-telefona.css'

// Red telefona sa naslovom i rečenicom ispod svakog: put kupca (PutKupca.jsx) i probni sistemi na
// Radovima. Na telefonu se lista prstom. `link` je dugme ispod kartice, a `redni` ispisuje korake 1, 2, 3.
export default function TrakaTelefona({ lista, opis, redni = false }) {
  const Lista = redni ? 'ol' : 'ul'
  return (
    <div className="tt" role="region" aria-label={opis} tabIndex={0}>
      <Lista>
        {lista.map((k, i) => (
          <li key={k.slika}>
            <img src={k.slika} width="480" height="960" alt={k.alt} loading="lazy" decoding="async" />
            <h3>{redni && <span aria-hidden="true">{i + 1}</span>}{k.naslov}</h3>
            <p>{k.tekst}</p>
            {k.link && <a href={k.link.put} target="_blank" rel="noopener" data-bez-zavjese>{k.link.ime}</a>}
          </li>
        ))}
      </Lista>
    </div>
  )
}
