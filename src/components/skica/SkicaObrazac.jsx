import Forma from '../kontakt/Forma.jsx'

// Forma za skicu po mjeri (Netlify Forms, ime "skica"). Ako je firma već probala osnovnu skicu,
// naziv, grad i djelatnost su upisani (pocetno).
export default function SkicaObrazac({ t, pocetno = {} }) {
  return (
    <Forma
      ime="skica"
      dogadjaj="Skica forma"
      t={t}
      polja={[
        { name: 'firma', required: true, autoComplete: 'organization', defaultValue: pocetno.ime || '' },
        { name: 'djelatnost', required: true, defaultValue: pocetno.djelatnost || '' },
        { name: 'grad', autoComplete: 'address-level2', defaultValue: pocetno.grad || '' },
        { name: 'kontakt', required: true, autoComplete: 'tel' },
        { name: 'link', cijelo: true, inputMode: 'url' },
        { name: 'napomena', cijelo: true, redova: 3, primjer: t.primjer },
      ]}
    />
  )
}
