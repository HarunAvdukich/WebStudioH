import Seo from '../components/Seo.jsx'
import Naslovna from '../components/naslovna/Naslovna.jsx'
import { sajt } from '../components/JsonLd.jsx'
import * as bosanski from '../pocetna.js'
import * as naslovna from '../naslovna.js'

export const VERZIJE_POCETNE = [
  { jezik: 'bs', path: '/' },
  { jezik: 'en', path: '/en' },
]

export default function Home() {
  return (
    <>
      <Seo path="/" punNaslov={bosanski.seo.naslov} description={bosanski.seo.opis} kartica={bosanski.kartica} jezik="bs" verzije={VERZIJE_POCETNE} podaci={[sajt()]} />
      <Naslovna t={naslovna} />
    </>
  )
}
