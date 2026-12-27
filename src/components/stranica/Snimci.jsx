import './snimci.css'

// Stvarni snimci stranica: jedan sa računara ili dva telefona, sa natpisom šta je na slici.
export default function Snimci({ s }) {
  return (
    <figure className={`snimci snimci--${s.vrsta}`} data-pokret="pojavi">
      <div>
        {s.lista.map((x) => (
          <span key={x.src}><img src={x.src} width={x.w} height={x.h} alt={x.alt} loading="lazy" decoding="async" /></span>
        ))}
      </div>
      <figcaption>{s.opis}</figcaption>
    </figure>
  )
}
