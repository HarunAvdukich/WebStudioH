import { useState } from 'react'

// Registar radova i skica: tri objavljena rada i skice po djelatnostima. Status je uz svaki red,
// da se objavljeno ne pomiješa sa skicom. Brojke samo one koje stranica studije ima sa datumom.
const RED = [
  { ime: 'mrt.ba', brans: 'Alati i oprema', sta: 'Web shop sa OLX vezom i B2B portalom', status: 'Objavljeno', put: '/radovi/mrt' },
  { ime: 'SmartTime', brans: 'Satovi', sta: 'Web shop i zakazivanje termina', status: 'Objavljeno', put: '/radovi/smarttime' },
  { ime: 'caneras.ba', brans: 'Električna vozila', sta: 'Stranica brenda sa poređenjem modela', status: 'Objavljeno', put: '/radovi/caneras' },
  { ime: 'Frizeri i berbernice', brans: 'Ljepota', sta: 'Stranica sa zakazivanjem termina', status: 'Skica', put: '/web-stranice-za/frizere-i-berbernice' },
  { ime: 'Saloni ljepote', brans: 'Ljepota', sta: 'Cjenovnik, galerija i termini', status: 'Skica', put: '/web-stranice-za/salone-ljepote' },
  { ime: 'Stomatolozi', brans: 'Zdravlje', sta: 'Pregledi, cijene i zakazivanje', status: 'Skica', put: '/web-stranice-za/stomatologe' },
  { ime: 'Restorani i kafići', brans: 'Ugostiteljstvo', sta: 'Meni, rezervacije i lokacija', status: 'Skica', put: '/web-stranice-za/restorane' },
  { ime: 'Trgovine', brans: 'Trgovina', sta: 'Katalog, korpa i veza sa OLX-om', status: 'Skica', put: '/web-stranice-za/trgovine' },
  { ime: 'Majstori i zanatlije', brans: 'Usluge', sta: 'Usluge, referentne slike i upit', status: 'Skica', put: '/web-stranice-za/majstore' },
  { ime: 'Autoservisi i vulkanizeri', brans: 'Auto', sta: 'Usluge, cijene i termini za servis', status: 'Skica', put: '/web-stranice-za/autoservise' },
  { ime: 'Trgovine autodijelovima', brans: 'Auto', sta: 'Pretraga po vozilu i veza sa OLX-om', status: 'Skica', put: '/web-stranice-za/autodijelove' },
  { ime: 'Klima servisi i grijanje', brans: 'Usluge', sta: 'Usluge i upit sa slikom uređaja', status: 'Skica', put: '/web-stranice-za/klima-servise' },
  { ime: 'Trgovine odjećom i obućom', brans: 'Trgovina', sta: 'Katalog sa veličinama i korpa', status: 'Skica', put: '/web-stranice-za/odjecu-i-obucu' },
  { ime: 'Pekare i poslastičarnice', brans: 'Ugostiteljstvo', sta: 'Ponuda i narudžba torti', status: 'Skica', put: '/web-stranice-za/pekare' },
  { ime: 'Prijevoz i selidbe', brans: 'Usluge', sta: 'Upit za procjenu sa slikama', status: 'Skica', put: '/web-stranice-za/prijevoz-i-selidbe' },
  { ime: 'Autoškole', brans: 'Obuka', sta: 'Kategorije, cijene i upis', status: 'Skica', put: '/web-stranice-za/autoskole' },
  { ime: 'Veterinari i pet shopovi', brans: 'Ljubimci', sta: 'Pregledi, hitni broj i katalog', status: 'Skica', put: '/web-stranice-za/veterinare' },
]
const VIDLJIVO = 5 // sklopljeno: tri rada i dvije skice, ostalo se otvara dugmetom
const FILTERI = [['sve', 'Sve'], ['Objavljeno', 'Objavljeno'], ['Skica', 'Skice po djelatnosti']]

export default function Registar() {
  const [f, setF] = useState('sve')
  const [otvoreno, setOtvoreno] = useState(false)
  const lista = RED.filter((r) => f === 'sve' || r.status === f)
  const skriveno = lista.length - VIDLJIVO
  return (
    <section className="reg" aria-labelledby="reg-h">
      <div className="okvir">
        <div className="reg-zag">
          <h2 id="reg-h" className="n2">Radovi i skice <span>na jednom mjestu.</span></h2>
          <div className="reg-filteri" role="group" aria-label="Prikaži">
            {FILTERI.map(([k, t]) => (
              <button type="button" key={k} className={f === k ? 'je-izabran' : ''} aria-pressed={f === k} onClick={() => { setF(k); setOtvoreno(false) }}>{t}</button>
            ))}
          </div>
        </div>
        <ul className="reg-lista">
          {lista.map((r, i) => (
            <li key={r.ime} hidden={!otvoreno && i >= VIDLJIVO}>
              <a href={r.put}>
                <b>{r.ime}</b>
                <span className="reg-b">{r.brans}</span>
                <span className="reg-s">{r.sta}</span>
                <em className={r.status === 'Objavljeno' ? 'je-obj' : ''}>{r.status}</em>
              </a>
            </li>
          ))}
        </ul>
        {skriveno > 0 && (
          <button type="button" className="reg-vise" aria-expanded={otvoreno} onClick={() => setOtvoreno((o) => !o)}>
            {otvoreno ? 'Sklopi popis' : `Prikaži još ${skriveno}`}
          </button>
        )}
        <p className="reg-nap">Objavljeno su stranice koje rade i koje možete otvoriti. Skice su primjeri po djelatnosti, a pravu skicu za Vašu firmu pravimo besplatno.</p>
      </div>
    </section>
  )
}
