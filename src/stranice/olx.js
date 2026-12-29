// Tekst stranice /olx: web shop koji sam drži OLX oglase ažurnim. Na nju vode poruke firmama
// na OLX-u i WhatsAppu, pa je samo na bosanskom (OLX je bh. tržište). Činjenice su iz studije
// mrt.ba (src/content/radovi/mrt.md) i zapisa snimka (public/olx/mrt-olx.json).

import { olxVeza } from '../dodaci.js'
import { oglasiMrt } from '../brojke.js'

const { o, imenica, aktivni } = oglasiMrt('bs')

export const jezik = 'bs'
export const put = '/olx'

export const seo = {
  naslov: 'Povezivanje web shopa sa OLX-om u BiH · Hunar',
  opis: `Promijenite cijenu u web shopu, a OLX oglas se ispravi sam. Primjer: mrt.ba i ${o.broj} ${imenica} (${o.datum}). Pogledajte snimak.`,
}

export const vrh = {
  nad: 'OLX veza za trgovine',
  naslov: 'Povezivanje web shopa sa OLX-om.',
  uvod: 'Za trgovinu mrt.ba smo napravili web shop koji sam drži njihove OLX oglase ažurnim (OLX.ba je danas PIK.ba, a vezu radimo za oba imena). Na snimku od 40 sekundi cijena se promijeni u shopu, a 14 sekundi kasnije i na oglasu.',
}

export const pitaj = 'Pitajte za svoju trgovinu'

export const snimak = {
  video: '/olx/mrt-olx.mp4',
  slika: { src: '/olx/mrt-olx.webp', width: 720, height: 1280 },
  alt: 'Snimak: oglas za kosilicu na OLX-u pokazuje novu cijenu 14 sekundi poslije promjene na mrt.ba',
  pusti: 'Pusti snimak',
  trajanje: '40 s',
  opis: 'Stvaran snimak sa mrt.ba i OLX-a, 6. 10. 2026. Bez zvuka.',
}

export const koraci = {
  nad: 'Kako radi',
  naslov: 'Trgovina vodi, OLX prati.',
  lista: [
    {
      naslov: 'Sve je u Vašem web shopu',
      opis: 'Artikle, cijene, zalihu i opise vodite na jednom mjestu. Shop je izvor istine, a OLX ga prati.',
    },
    {
      naslov: 'Pravila po kategorijama',
      opis: 'Za svaku kategoriju shopa jednom odredimo OLX kategoriju i atribute. Svaki sljedeći artikal te kategorije ih dobije sam.',
    },
    {
      naslov: 'OLX se mijenja sam',
      opis: 'Promijenite cijenu, zalihu ili opis u shopu i promjena ode na oglas. Sve radi na serveru: ne treba upaljen računar ni klik na OLX-u.',
    },
  ],
}

export const dobijate = {
  nad: 'Šta dobijate',
  naslov: 'Kraj prepisivanja oglas po oglas.',
  stavke: [
    'Novi artikal iz shopa sam ode na OLX, sa kategorijom i atributima.',
    'Promjena cijene, zalihe ili opisa ode i na oglas.',
    'Provjera svakih 15 minuta uhvati izmjene koje bi inače promakle.',
    'Artikal kojem nedostaje obavezan podatak čeka, umjesto da ode na OLX napamet.',
    'Kad objavite puno artikala odjednom, objava sama nastavi sljedeći dan, jer OLX prima najviše 350 novih oglasa dnevno.',
  ],
  brojke: [
    { do: o.vrijednost, opis: `${aktivni[0].toUpperCase()}${aktivni.slice(1)} Motorremonta na OLX-u. Gotovo cijeli katalog je povezan i drži se ažurnim iz web shopa.`, datum: `provjereno ${o.datum}` },
    { do: 14, poslije: ' s', opis: 'Od klika na Ažuriraj do nove cijene na OLX-u.', datum: 'izmjereno 6. 10. 2026.' },
  ],
  brojkeNad: 'Na mrt.ba',
}

// Igra je ista kao na Uslugama; napomena ispod nje nosi broj oglasa sa ove stranice.
export const igraNapomena = `Ilustracija. Ovako se jedna izmjena iz kataloga mrt.ba prenese na oglas (${o.broj} ${aktivni}, ${o.datum}).`

export const pitanja = {
  nad: 'Česta pitanja',
  naslov: 'Prije nego što pišete.',
  lista: [
    {
      p: 'Moram li imati web shop?',
      o: 'Da, jer OLX prati Vašu trgovinu. Ako je još nemate, napravimo je zajedno sa OLX vezom.',
    },
    {
      p: 'Već imam web shop. Može li se veza dodati?',
      o: 'Često može. Pošaljite nam link, pa Vam za dan ili dva kažemo šta se može dodati, a kada je brže i jeftinije napraviti nov shop.',
    },
    {
      p: 'Kako artikli uđu u shop?',
      o: 'Ako ih imate u tabeli ili programu, uvezemo ih odatle, pa ne kucate sve ispočetka.',
    },
    {
      p: 'Šta ako artikal nema sve što OLX traži?',
      o: 'Čeka. Oglas ne šaljemo napamet: kad dopunite podatak u shopu, oglas ode sam.',
    },
    {
      p: 'Koliko košta?',
      o: `Ako shop već imate, vezu dodajemo ${olxVeza.bs}. To plaćate jednom, bez mjesečne pretplate. Ako shop tek pravimo, veza ulazi u paket Web shop Plus, od 1.799 KM (cijene od 29. 12. 2026). Tačan iznos zavisi od broja artikala i kategorija, a ponudu pošaljemo u roku od 24 sata. PDV se ne dodaje.`,
    },
  ],
}

export const vise = {
  nad: 'Detaljnije',
  linkovi: [
    { tekst: 'Kako smo radili mrt.ba', put: '/radovi/mrt' },
    { tekst: 'Vodič: kako povezati web shop sa OLX-om', put: '/savjeti/povezivanje-web-shopa-sa-olx-om' },
  ],
}

export const poziv = {
  nad: 'Vaša trgovina',
  naslov: 'Recite nam koliko artikala imate.',
  opis: 'Pogledamo Vaš OLX profil i kažemo šta bi veza uradila kod Vas. Odgovaramo lično.',
  dugme: 'Pišite nam na WhatsApp',
  ili: 'ili nazovite',
  poruka: 'Zdravo! Imam trgovinu na OLX-u i zanima me web shop koji sam ažurira oglase (hunar.ba/olx).',
}
