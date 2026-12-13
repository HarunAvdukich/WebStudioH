// Znak: slovo O je sočivo kamere (prsten i crvena tačka koja snima).
export default function Logo({ velik }) {
  return (
    <span className={velik ? 'logo-znak velik' : 'logo-znak'} aria-label="YOSHAN">
      <span aria-hidden="true">Y</span>
      <i className="soc" aria-hidden="true"><b /></i>
      <span aria-hidden="true">SHAN</span>
    </span>
  )
}
