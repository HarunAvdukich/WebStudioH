import { useState } from 'react'
import Veza from '../dijelovi/Veza.jsx'
import { useKatalog, izvorPodataka, WP, BAZA, artikala } from '../podaci.js'
import { useIzranjanje } from '../pokreti.js'
import { Strelica, Kod, Vanjski, Kvaka } from '../ikone.jsx'

const KOD = `// podaci.js: svaki izvor vraća isti oblik kataloga
const r = await fetch(\`\${WP}/wp-json/wc/store/v1/products?per_page=100&page=\${n}\`)
const stranica = Number(r.headers.get('X-WP-TotalPages'))
// WooCommerce cijenu šalje kao tekst u najmanjoj jedinici: "7100" = 71,00 KM
c: Math.round(p.prices.price / 10 ** p.prices.currency_minor_unit)`

export default function Headless() {
  const k = useKatalog()
  const ref = useIzranjanje([!!k])
  const [adresa, setAdresa] = useState(WP)
  const probaj = (e) => {
    e.preventDefault()
    const u = adresa.trim().replace(/\/$/, '')
    location.href = u ? `${BAZA}headless?wp=${encodeURIComponent(u)}` : `${BAZA}headless`
  }
  return (
    <div ref={ref} className="headless">
      <header className="headless__glava" data-u>
        <h1>Shop je lijep spolja, a artikle i dalje vodite u WordPressu.</h1>
        <p>Ovo je takozvani headless shop: izgled je zasebna, brza aplikacija, a artikli, cijene, zalihe i narudžbe žive u WordPress/WooCommerce panelu koji već poznajete.</p>
      </header>

      <section className="tok" data-u aria-label="Kako teku podaci">
        <div className="tok__cvor"><b>WordPress + WooCommerce</b><small>Tu unosite artikle, cijene i zalihe, i primate narudžbe</small></div>
        <div className="tok__veza" aria-hidden="true"><span>Store API</span><i /></div>
        <div className="tok__cvor tok__cvor--tamni"><b>Ovaj shop</b><small>Brz izgled, pretraga, filteri, korpa</small></div>
        <div className="tok__veza" aria-hidden="true"><span>Kupac</span><i /></div>
        <div className="tok__cvor"><b>Telefon, računar</b><small>Otvara se odmah, bez čekanja</small></div>
      </section>

      <div className="headless__mreza">
        <section className="kutija" data-u>
          <span className="korak">1</span>
          <h2>Preuzimanje artikala</h2>
          <p>Svih {k ? artikala(k.meta.uzorak) : '…'} iz ove skice već su spremni u CSV formatu koji WooCommerce uvozi jednim klikom (Proizvodi, pa Uvoz). Tako artikli sa PIK-a prelaze u Vaš WordPress, sa slikama, cijenama i odjelima.</p>
          <a className="dugme dugme--okvir" href={`${BAZA}podaci/techzone-woocommerce.csv`} download>Preuzmi CSV <Vanjski /></a>
        </section>

        <section className="kutija" data-u>
          <span className="korak">2</span>
          <h2>Povezivanje</h2>
          <p>Shop čita artikle sa WooCommercea preko javnog Store API-ja. Bez te adrese prikazuje ovu probnu bazu. Upišite adresu WordPressa da vidite kako izgleda sa pravim podacima.</p>
          <form className="wp-forma" onSubmit={probaj}>
            <label><span className="vidljivo-citacu">Adresa WordPressa</span><input value={adresa} onChange={(e) => setAdresa(e.target.value)} placeholder="https://vasa-prodavnica.ba" inputMode="url" /></label>
            <button type="submit" className="dugme dugme--tamno">Probaj</button>
          </form>
          <p className="izvor"><i className={izvorPodataka() === 'woocommerce' ? 'je' : ''} /> Izvor podataka sada: <b>{izvorPodataka() === 'woocommerce' ? `WooCommerce (${WP})` : 'probna baza (statični fajl)'}</b></p>
        </section>

        <section className="kutija kutija--sirom" data-u>
          <span className="korak">3</span>
          <h2>Kako je spojeno</h2>
          <pre className="kod" aria-label="Primjer koda"><Kod /><code>{KOD}</code></pre>
          <p className="kutija__sitno">Napomena: povezivanje je napisano prema službenoj dokumentaciji WooCommerce Store API-ja, ali još nije isprobano na živom WordPressu. To je prvi korak kad ovo postane pravi projekat.</p>
        </section>

        <section className="kutija kutija--sirom" data-u>
          <span className="korak">4</span>
          <h2>Šta dobijate</h2>
          <ul className="lista-kvaka">
            <li><Kvaka /> Stranica se otvara trenutno, a filteri i pretraga rade bez ponovnog učitavanja.</li>
            <li><Kvaka /> Artikle, cijene i narudžbe i dalje vodite u WordPressu, ništa novo za učiti.</li>
            <li><Kvaka /> Može se nadograditi: redovan prenos artikala sa PIK-a, plaćanje karticom, obavještenje o narudžbi.</li>
            <li><Kvaka /> Izgled se mijenja nezavisno od WordPressa, pa ga ažuriranja ne mogu pokvariti.</li>
          </ul>
        </section>
      </div>

      <p className="headless__dno"><Veza to="/prodavnica" className="veza-strelica">Nazad na shop <Strelica /></Veza></p>
    </div>
  )
}
