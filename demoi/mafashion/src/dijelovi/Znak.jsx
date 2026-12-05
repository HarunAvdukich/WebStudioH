// Znak M&A Fashion, složen u tekstu po njihovom logotipu (serifni monogram i FASHION u razmaku).
export default function Znak({ mali = false }) {
  return (
    <span className={'znak' + (mali ? ' mali' : '')} aria-label="M&A Fashion">
      <span className="znak-ma" aria-hidden="true">M<i>&amp;</i>A</span>
      <span className="znak-f" aria-hidden="true">Fashion</span>
    </span>
  )
}
