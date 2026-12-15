// Znak: žuta pločica "MS" i riječi MOTO SHOP uskim slovima.
export default function Logo({ velik }) {
  return (
    <span className={velik ? 'logo-znak velik' : 'logo-znak'} role="img" aria-label="MOTO SHOP MS">
      <b>MS</b>
      <span><i>MOTO SHOP</i><small>Banja Luka</small></span>
    </span>
  )
}
