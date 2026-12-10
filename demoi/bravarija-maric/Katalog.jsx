import React, { useState } from 'react'
import { asset, services } from './radovi'
import { products, references } from './sluzbeni-katalog'

const places = ['BiH', 'Hrvatska', 'Njemačka', 'Crna Gora']
const initialLimit = 6
const normalize = (text) => text.toLocaleLowerCase('bs').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')

export function ReferenceArchive({ onOpen }) {
  const [query, setQuery] = useState('')
  const [place, setPlace] = useState('')
  const [limit, setLimit] = useState(initialLimit)
  const words = normalize(query.trim()).split(/\s+/)
  const matches = references.filter(([name, location, year, type]) => {
    const haystack = normalize([name, location, year, type].join(' '))
    return (!place || location.endsWith(place)) && words.every((word) => haystack.includes(word))
  })
  const visible = matches.slice(0, limit)

  function update(search, country) {
    setQuery(search)
    setPlace(country)
    setLimit(initialLimit)
  }

  return <section className="section reference-archive" id="reference" aria-labelledby="reference-naslov">
    <div className="shell">
      <div className="archive-heading">
        <div><p className="archive-period">Arhivski radovi od 2007. do 2014.</p><h2 id="reference-naslov">Iz arhive radionice.</h2></div>
        <p>Od porodičnih kuća na obali do zimskih vrtova u Ljubuškom i Stuttgartu. Uz svaki projekt su fotografije, lokacija i godina iz službenih referenci.</p>
      </div>
      <div className="archive-controls">
        <label><span>Pretražite projekte</span><input type="search" placeholder="Npr. Makarska" value={query} onChange={(event) => update(event.target.value, place)} /></label>
        <label><span>Država</span><select value={place} onChange={(event) => update(query, event.target.value)}>
          <option value="">Sve države</option>
          {places.map((country) => <option key={country}>{country}</option>)}
        </select></label>
        <span className="archive-count" role="status">{matches.length} od {references.length} projekata</span>
      </div>
      <div className="archive-grid">
        {visible.map(([name, location, year, type, files]) => {
          const photos = files.map((id, i) => ({ id, name, alt: name + ', fotografija ' + (i + 1), note: location + ', ' + year }))
          return <article className="archive-project" key={files[0]}>
            <button className="archive-photos" type="button" aria-label={'Otvori fotografije: ' + name} onClick={() => onOpen(photos, 0)}>
              {photos.map((photo) => <img key={photo.id} src={asset(photo.id)} alt="" loading="lazy" decoding="async" width="276" height="276" />)}
            </button>
            <div className="archive-meta"><span>{location}</span><span>{year}.</span></div>
            <h3>{name}</h3>
            <p>{type}</p>
          </article>
        })}
      </div>
      {visible.length === 0 && <p className="archive-empty">Nema projekata za taj upit. <button type="button" onClick={() => update('', '')}>Poništi pretragu i filter</button></p>}
      <div className="archive-footer">
        {visible.length < matches.length && <button className="button button-light" type="button" onClick={() => setLimit(matches.length)}>Prikažite sve rezultate ({matches.length})</button>}
        <a href="http://www.bravarija.ba/pages/reference/">Izvor: službene reference</a>
      </div>
    </div>
  </section>
}

const groups = [
  ['prozor', 'Prozori i vrata'],
  ['staklo', 'Staklo i stijene'],
  ['ograde', 'Ograde'],
  ['rolete', 'Sjenila i garaže'],
  ['objekti', 'Fasade i ulazi'],
]

export function ProductCatalogue({ onChoose }) {
  const [active, setActive] = useState('prozor')
  const shown = products.filter(([group]) => group === active)
  const service = services.find((item) => item.id === active)

  return <section className="catalogue" id="katalog" aria-labelledby="katalog-naslov">
    <div className="shell">
      <div className="catalogue-heading">
        <h2 id="katalog-naslov">Katalog izvedbi</h2>
        <p>Odaberite konkretan proizvod da ga uključite u upit za ponudu.</p>
      </div>
      <div className="catalogue-tabs filters" role="group" aria-label="Grupe proizvoda">
        {groups.map(([id, name]) => <button key={id} type="button" aria-pressed={id === active} onClick={() => setActive(id)}>{name}</button>)}
      </div>
      <p className="sr-only" role="status">{shown.length} proizvoda u odabranoj grupi</p>
      <ul className="catalogue-list">
        {shown.map(([, name, id]) => <li key={id}>
          <a href="#upit" onClick={() => onChoose(service.title, name)}>
            <img src={asset(id)} alt="" width="58" height="58" loading="lazy" />
            <span>{name}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>
          </a>
        </li>)}
      </ul>
    </div>
  </section>
}