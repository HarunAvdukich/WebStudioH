import Forma from './Forma.jsx'

// Obrazac na Kontaktu (Netlify Forms, ime "kontakt").
export default function Obrazac({ t }) {
  return (
    <Forma
      ime="kontakt"
      dogadjaj="Obrazac"
      t={t}
      polja={[
        { name: 'ime', required: true, autoComplete: 'name' },
        { name: 'firma', autoComplete: 'organization' },
        { name: 'kontakt', required: true, cijelo: true, autoComplete: 'email' },
        { name: 'treba', dodatak: true },
        { name: 'poruka', required: true, cijelo: true, redova: 4, primjer: t.primjer },
      ]}
    >
      <fieldset className="ob__izbor">
        <legend>{t.polja.treba}</legend>
        {t.izbori.map((x, i) => (
          <label key={x}>
            <input type="radio" name="treba" value={x} defaultChecked={i === 0} />
            <span>{x}</span>
          </label>
        ))}
      </fieldset>
    </Forma>
  )
}
