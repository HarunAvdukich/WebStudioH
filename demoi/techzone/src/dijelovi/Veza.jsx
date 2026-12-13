import { Link, useNavigate } from 'react-router-dom'
import { prijelaz } from '../pokreti.js'

// Link sa glatkim prelazom; ako u njemu stoji slika artikla, ona "leti" na novu stranicu.
export default function Veza({ to, children, slika, ...r }) {
  const navigate = useNavigate()
  return (
    <Link
      to={to}
      {...r}
      onClick={(e) => {
        r.onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        prijelaz(navigate, to, slika ? e.currentTarget.querySelector(slika) : null)
      }}
    >
      {children}
    </Link>
  )
}
