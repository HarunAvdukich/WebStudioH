import { useEffect, useRef, useState } from 'react'
import { slika, srcset, velika, cijena } from './podaci'

export const Roletna = () => <><i className="rol" aria-hidden="true" /><i className="kutija" aria-hidden="true" /></>

// Prozor sa roletnom. x je oglas; kad je x null roletna je spuštena, a stara slika ostaje iza nje.
export function Prozor({ x, i = 0, cls = '', style, na, velik, lijeno, ulaz }) {
  const [vidi, setVidi] = useState(x)
  const [ima, setIma] = useState(x?.id)
  if (x && x !== vidi) setVidi(x)
  const otv = !!x && ima === x.id
  const p = vidi && { src: velik ? velika(vidi) : slika(vidi), srcSet: velik ? srcset(vidi) : undefined, sizes: velik || undefined }
  return (
    <button type="button" className={`prozor ${cls}${otv ? ' otv' : ''}${ulaz ? ' ulaz' : ''}`} style={{ '--i': i, ...style }}
      onClick={() => x && na?.(x)} tabIndex={x ? undefined : -1} aria-hidden={x ? undefined : true}
      aria-label={x ? `${x.n}, ${cijena(x)}` : undefined}>
      <span className="okvir"><span className="otvor">
        {vidi && <img key={vidi.id} {...p} alt="" width="640" height="427" loading={lijeno ? 'lazy' : 'eager'} decoding="async"
          ref={(e) => { if (e?.complete && e.naturalWidth && ima !== vidi.id) setIma(vidi.id) }}
          onLoad={() => setIma(vidi.id)} onError={() => setIma(vidi.id)} />}
        <Roletna />
      </span></span>
      <span className="klupica" aria-hidden="true" />
      <span className="pod" aria-hidden="true">{x ? cijena(x).replace(' mjesečno', '') : ''}</span>
    </button>
  )
}

// Podigne roletnu kad element uđe u ekran. Prije JavaScripta (i bez njega) roletne su dignute.
export function useVidljiv(udio = 0.35) {
  const ref = useRef(null)
  const [v, setV] = useState(true)
  useEffect(() => {
    const e = ref.current
    if (!e || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (e.getBoundingClientRect().top < innerHeight) return
    setV(false)
    const o = new IntersectionObserver(([z]) => { if (z.isIntersecting) { setV(true); o.disconnect() } }, { threshold: udio })
    o.observe(e)
    return () => o.disconnect()
  }, [udio])
  return [ref, v]
}
