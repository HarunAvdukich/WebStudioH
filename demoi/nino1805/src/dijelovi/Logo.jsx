import { BAZA } from '../podaci.js'
import { LOGO, RAVNO } from '../logotipi.js'

export const imaLogo = (s) => !!LOGO[s]
// Brend ima vlastiti logotip (nije samo pridružen drugom brendu, kao Tommy Jeans uz Tommy Hilfiger).
export const svojLogo = (s) => !!LOGO[s] && LOGO[s].replace(/\.\w+$/, '') === s
// Logotipi sa vlastitom pločom (npr. The North Face) ne mogu u jednu boju, pa uvijek idu u izvornim bojama.
export const ravan = (s) => RAVNO.includes(LOGO[s])

// Originalni logotip brenda; kad ga nema, ime brenda ispisano. ton: "tamni" (crn), "bijeli" ili izvorne boje.
export default function Logo({ s, n, ton = 'tamni', alt = true }) {
  const f = LOGO[s]
  if (!f) return <span className={'logo-ime ' + ton}>{n}</span>
  return <img className={'logo ' + (RAVNO.includes(f) ? 'boje' : ton)} src={BAZA + 'logo/' + f} alt={alt ? n : ''} loading="lazy" decoding="async" />
}
