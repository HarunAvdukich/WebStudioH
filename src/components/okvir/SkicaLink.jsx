import { Link } from 'react-router-dom'
import { useOkvir } from '../../lib/useOkvir.js'

// "Besplatna skica Vaše stranice". Na engleskom nema stranice /skica, pa vodi na WhatsApp.
export default function SkicaLink(props) {
  const { skica } = useOkvir().okvir
  return skica.van
    ? <a href={skica.link} target="_blank" rel="noopener" {...props}>{skica.tekst}</a>
    : <Link to={skica.link} {...props}>{skica.tekst}</Link>
}
