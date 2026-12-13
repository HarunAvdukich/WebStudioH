// Znak: riječ YOSHAN uskim slovima i narandžasta tačka.
export default function Logo({ velik }) {
  return <span className={velik ? 'logo-znak velik' : 'logo-znak'} aria-label="YOSHAN">YOSHAN</span>
}
