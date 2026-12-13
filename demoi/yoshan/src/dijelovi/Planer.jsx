import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { slika, km, artikala } from '../podaci.js'
import { useKorpa } from '../korpa.jsx'
import { Plus, Minus, Ponovi, Kamera, Strelica } from '../ikone.jsx'

const OBJEKTI = [['Stan', 2], ['Kuća', 4], ['Lokal', 4], ['Firma ili skladište', 8]]
const SISTEMI = [['zicni', 'Žične kamere i snimač', 'Snima na disk u kući, bez mjesečnih troškova'], ['wifi', 'Wi-Fi kamere', 'Bez kablova i snimača, gledate na telefonu']]
const MJESTA = [['oba', 'Unutra i vani'], ['vani', 'Samo vani'], ['unutra', 'Samo unutra']]

function izaberi(k, sistem, mjesto, n, pomak) {
  const imaTag = (a, t) => a.tg?.includes(t)
  let kam = k.artikli.filter((a) => a.vr === 'kamere' && a.img)
  kam = sistem === 'wifi' ? kam.filter((a) => imaTag(a, 'wifi')) : kam.filter((a) => !imaTag(a, 'wifi') && !imaTag(a, '4g'))
  if (mjesto === 'vani') kam = kam.filter((a) => imaTag(a, 'vani') || (!imaTag(a, 'unutra') && sistem === 'zicni'))
  if (mjesto === 'unutra') kam = kam.filter((a) => imaTag(a, 'unutra') || (!imaTag(a, 'vani') && sistem === 'zicni'))
  if (sistem === 'zicni' && kam.some((a) => a.br === 'Hikvision')) kam = kam.filter((a) => a.br === 'Hikvision')
  // Najviše traženi kompromis: oko 4 MP; sa cijenom i slikom prvo
  const blizu = (a) => Math.abs((a.mp || 4) - 4)
  kam.sort((a, b) => (!!b.c - !!a.c) || blizu(a) - blizu(b))
  const kamera = kam.length ? kam[pomak % kam.length] : null
  let snimac = null, disk = null
  if (sistem === 'zicni') {
    const s = k.artikli.filter((a) => a.vr === 'snimaci' && a.img && !a.tg?.includes('wifi'))
    const dovoljno = s.filter((a) => a.ch && a.ch >= n).sort((a, b) => a.ch - b.ch)
    const najmanji = dovoljno[0]?.ch
    const kandidati = dovoljno.filter((a) => a.ch === najmanji)
    snimac = kandidati.length ? kandidati[pomak % kandidati.length] : s[0] || null
    disk = k.artikli.find((a) => a.vr === 'hdd' && a.img) || null
  }
  return { kamera, snimac, disk, ima: kam.length }
}

export default function Planer({ k }) {
  const { dodajVise } = useKorpa()
  const [objekat, setObjekat] = useState(1)
  const [n, setN] = useState(4)
  const [sistem, setSistem] = useState('zicni')
  const [mjesto, setMjesto] = useState('oba')
  const [pomak, setPomak] = useState(0)
  const p = useMemo(() => izaberi(k, sistem, mjesto, n, pomak), [k, sistem, mjesto, n, pomak])
  const stavke = [p.kamera && [p.kamera, n], p.snimac && [p.snimac, 1], p.disk && [p.disk, 1]].filter(Boolean)
  const ukupnoSve = stavke.every(([a]) => a.c)
  const ukupno = stavke.reduce((z, [a, kol]) => z + a.c * kol, 0)
  const izmijeni = (f) => (...r) => { f(...r); setPomak(0) }
  const odaberiObjekat = izmijeni((i) => { setObjekat(i); setN(OBJEKTI[i][1]) })
  const kanalaTekst = p.snimac?.ch ? `${p.snimac.ch}-kanalni snimač` : 'snimač'

  return (
    <section className="planer" id="planer" aria-labelledby="h-planer">
      <div className="sirina planer-u">
        <div className="planer-uvod">
          <h2 id="h-planer">Složite sistem nadzora za pet minuta</h2>
          <p>Izaberite objekat i koliko kamera Vam treba. Dobijate prijedlog iz naše ponude, a upit nam šaljete jednim dodirom.</p>
        </div>
        <div className="planer-kontrole">
          <fieldset>
            <legend>Šta štitite</legend>
            <div className="seg">{OBJEKTI.map(([t], i) => <button key={t} type="button" aria-pressed={objekat === i} onClick={() => odaberiObjekat(i)}>{t}</button>)}</div>
          </fieldset>
          <fieldset>
            <legend>Broj kamera</legend>
            <div className="stepper">
              <button type="button" onClick={izmijeni(() => setN((x) => Math.max(1, x - 1)))} aria-label="Manje kamera"><Minus /></button>
              <output aria-live="polite"><span key={n}>{n}</span></output>
              <button type="button" onClick={izmijeni(() => setN((x) => Math.min(32, x + 1)))} aria-label="Više kamera"><Plus /></button>
            </div>
          </fieldset>
          <fieldset className="siroko">
            <legend>Kako snimate</legend>
            <div className="seg veliki">{SISTEMI.map(([v, t, o]) => <button key={v} type="button" aria-pressed={sistem === v} onClick={izmijeni(() => setSistem(v))}><b>{t}</b><small>{o}</small></button>)}</div>
          </fieldset>
          <fieldset className="siroko">
            <legend>Gdje stoje kamere</legend>
            <div className="seg">{MJESTA.map(([v, t]) => <button key={v} type="button" aria-pressed={mjesto === v} onClick={izmijeni(() => setMjesto(v))}>{t}</button>)}</div>
          </fieldset>
        </div>

        <div className="planer-rezultat" aria-live="polite">
          <h3><Kamera /> Vaš sistem</h3>
          {!stavke.length ? <p className="prazno">Za ovu kombinaciju nemamo kamera na stanju u skici. Pogledajte sve kamere ili nam pišite.</p> : (
            <ul key={`${sistem}-${mjesto}-${n}-${pomak}`}>
              {stavke.map(([a, kol], i) => (
                <li key={a.id} style={{ '--i': i }}>
                  <Link to={`/artikal/${a.s}`} className="mini"><img src={slika(a.img, true)} alt="" width="84" height="84" loading="lazy" /></Link>
                  <div>
                    <b className="kol">{kol} ×</b>
                    <Link to={`/artikal/${a.s}`}>{a.n}</Link>
                    <small>{a === p.snimac ? (p.snimac.ch ? `Snimač za do ${p.snimac.ch} kamera` : 'Snimač') : a === p.disk ? 'Disk za snimanje' : [a.mp && `${a.mp} MP`, a.tg?.includes('vani') ? 'vanjska' : a.tg?.includes('unutra') ? 'unutrašnja' : ''].filter(Boolean).join(' · ') || 'Kamera'}</small>
                  </div>
                  <strong>{a.c ? km(a.c * kol) : 'Na upit'}</strong>
                </li>
              ))}
            </ul>
          )}
          {sistem === 'zicni' && stavke.length > 0 && <p className="bilj">Nosače, kablove i napajanje biramo uz Vas, prema objektu. Pogledajte <Link to="/katalog?vrsta=mreza">kablove i mrežu</Link>.</p>}
          {sistem === 'zicni' && p.snimac && p.snimac.ch && n > p.snimac.ch && <p className="bilj upoz">Za {n} kamera nemamo snimač u skici. Najveći je {p.snimac.ch}-kanalni, pišite nam za veći sistem.</p>}
          <div className="planer-dno">
            <p className="zbir"><span>{ukupnoSve && stavke.length ? 'Okvirno' : 'Cijena sistema'}</span><strong>{ukupnoSve && stavke.length ? km(ukupno) : 'Na upit'}</strong></p>
            <div className="planer-dugmad">
              <button type="button" className="dugme sekund" onClick={() => setPomak((x) => x + 1)} disabled={!stavke.length}><Ponovi /> Drugi prijedlog</button>
              <button type="button" className="dugme akc" onClick={() => dodajVise(stavke)} disabled={!stavke.length}>Dodaj sistem u korpu <Strelica /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
