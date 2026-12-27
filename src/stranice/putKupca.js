// "Prođite kao Vaš kupac": tri koraka kroz skicu djelatnosti, od prvog ekrana do potvrde.
// Snimke pravi scripts/snimci-djelatnosti.py iz public/demoskica.html (public/djelatnosti/<slug>-1..3.webp).
// Firme na snimcima su izmišljene i tako piše ispod slika.
import { djelatnosti } from './djelatnosti.js'

const PO_AKCIJI = {
  zakazivanje: {
    naslov: 'Od prvog pogleda do zakazanog termina',
    dugme: 'Zakažite probni termin',
    koraci: [
      ['Vidi slobodan termin', 'Naziv, dugme za termin i današnji slobodni sati stoje na prvom ekranu.'],
      ['Provjeri cijenu', 'Uz svaku uslugu piše cijena ili okvir, pa ne mora zvati da bi pitao.'],
      ['Dobije potvrdu', 'Izabere dan i sat, ostavi ime i broj. Vama stiže poruka, a termin je zauzet.'],
    ],
  },
  rezervacija: {
    naslov: 'Od prvog pogleda do rezervisanog stola',
    dugme: 'Rezervišite probni sto',
    koraci: [
      ['Vidi ima li mjesta', 'Radno vrijeme i slobodni stolovi za danas stoje na prvom ekranu.'],
      ['Pročita meni', 'Jela i cijene su običan tekst, pa se čitaju bez uvećavanja PDF-a.'],
      ['Rezerviše sto', 'Izabere dan, sat i broj osoba. Vama stiže poruka, gostu potvrda.'],
    ],
  },
  narudzba: {
    naslov: 'Od prvog pogleda do poslane narudžbe',
    dugme: 'Pošaljite probnu narudžbu',
    koraci: [
      ['Vidi šta imate', 'Izdvojeni artikli sa cijenom stoje na prvom ekranu, a dodaju se jednim dodirom.'],
      ['Složi narudžbu', 'Izabere količinu i ostavi broj. Ne mora se dopisivati o svakom artiklu.'],
      ['Dobije potvrdu', 'Kupac vidi šta je naručio i kako preuzima, a Vama stiže poruka.'],
    ],
  },
  upit: {
    naslov: 'Od prvog pogleda do poslanog upita',
    dugme: 'Pošaljite probni upit',
    koraci: [
      ['Kaže šta mu treba', 'Vrstu posla izabere jednim dodirom i napiše dvije rečenice.'],
      ['Vidi okvir cijene', 'Uz svaku stavku piše od koliko počinje ili da ide po dogovoru.'],
      ['Pošalje upit', 'Vama stiže poruka sa opisom i brojem, pa odmah znate šta treba.'],
    ],
  },
}

export function putKupca(djelatnost, akcija) {
  const p = PO_AKCIJI[akcija]
  return {
    ...p,
    koraci: p.koraci.map(([naslov, tekst], i) => ({
      naslov, tekst,
      slika: `/djelatnosti/${djelatnost.slug}-${i + 1}.webp`,
      alt: `${djelatnost.primjer}, izmišljen primjer na telefonu: ${naslov.toLowerCase()}`,
    })),
  }
}

export const djelatnostVrste = (vrsta) => djelatnosti.find((d) => d.vrsta === vrsta)
