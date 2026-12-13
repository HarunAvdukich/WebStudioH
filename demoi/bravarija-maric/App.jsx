import React, { useEffect, useRef, useState } from 'react'
import { asset, filters, projects, services } from './radovi'
import { useHeroOpening, usePortfolioMotion } from './pokret'
import { ProductCatalogue, ReferenceArchive } from './Katalog'

const phone = '+38763325980'
const whatsapp = 'https://wa.me/38763325980'
const maps = 'https://www.google.com/maps?cid=17243769593786582684'
const facebook = 'https://www.facebook.com/bravarijamaric'
const nav = [['radovi', 'Radovi'], ['reference', 'Reference'], ['usluge', 'Usluge'], ['o-nama', 'O nama'], ['kontakt', 'Kontakt']]

function Icon({ name = 'arrow' }) {
  const paths = {
    arrow: 'M3 12h17m-6-6 6 6-6 6',
    diagonal: 'M6 18 18 6M8 6h10v10',
    plus: 'M12 5v14M5 12h14',
    close: 'm6 6 12 12M18 6 6 18',
    menu: 'M3 8h18M3 16h18',
    left: 'M21 12H4m6-6-6 6 6 6',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Brand() {
  return <a className="brand" href="#vrh"><span className="brand-emblem"><img src={asset('znak')} alt="" width="31" height="31" /></span><span>Bravarija Marić<small>Ljubuški</small></span></a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menuButton.current.focus()
    }
  }

  return <header className="site-header" onKeyDown={onKeyDown}>
    <div className="shell header-inner">
      <Brand />
      <button ref={menuButton} className="menu-toggle" type="button" aria-controls="glavni-meni" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /> {open ? 'Zatvori' : 'Meni'}</button>
      <nav id="glavni-meni" className="nav" aria-label="Glavna navigacija" data-open={open}>
        {nav.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-inquiry" href="#upit" onClick={() => setOpen(false)}>Zatražite ponudu <Icon name="diagonal" /></a>
      </nav>
    </div>
  </header>
}

const heroScenes = [
  { id: 'terasa', label: 'Ostakljenje', caption: 'Ostakljena terasa uz bazen', alt: 'Staklena stijena uz kamenu terasu i bazen', position: '61% center' },
  { id: 'ulaz-dekor-hrasta', label: 'Ulazna vrata', caption: 'Ulaz u dekoru drveta s bočnim staklom', alt: 'Drveni dekor ulaznih vrata u crnom okviru s bočnim staklom', position: 'center 57%' },
  { id: 'ograda-crna', label: 'Ograde', caption: 'Crna ograda na svijetlom stepeništu', alt: 'Crna metalna ograda uz stepenište u svijetlom enterijeru', position: 'center 47%' },
]

function Hero({ hero }) {
  const [view, setView] = useState({ active: 0, previous: null })
  const [replay, setReplay] = useState(0)
  const [pending, setPending] = useState(null)
  const [sceneError, setSceneError] = useState(false)
  const request = useRef(0)
  const { active, previous } = view
  const scene = heroScenes[active]
  const previousScene = previous === null ? null : heroScenes[previous]
  const next = (active + 1) % heroScenes.length
  const nextScene = heroScenes[next]
  useHeroOpening(hero, replay)

  async function selectScene(index) {
    if (index === active && pending === null) return
    const run = ++request.current
    setPending(index)
    setSceneError(false)
    const image = new Image()
    image.src = asset(heroScenes[index].id)
    try {
      await image.decode()
      if (run === request.current) setView(current => current.active === index ? current : { active: index, previous: current.active })
    } catch {
      if (run === request.current) setSceneError(true)
    } finally {
      if (run === request.current) setPending(null)
    }
  }

  return <section className="hero" ref={hero} aria-labelledby="naslov">
    <div className="hero-media">
      {previousScene && <img className="hero-photo is-previous" src={asset(previousScene.id)} alt="" style={{ objectPosition: previousScene.position }} aria-hidden="true" />}
      <div className="hero-current" key={scene.id} data-slide={previousScene ? (active > previous ? 'forward' : 'back') : undefined}>
        <img className="hero-photo" src={asset(scene.id)} alt={scene.alt} style={{ objectPosition: scene.position }} fetchpriority="high" />
        {previousScene && <span className="slide-seam" aria-hidden="true" />}
      </div>
      <div className="glass" aria-hidden="true">
        <span className="pane pane-left"><span className="pane-light" /></span>
        <span className="pane pane-right"><span className="pane-light" /></span>
      </div>
    </div>
    <button className="hero-side" type="button" aria-label={'Pogledajte sljedeći kadar: ' + nextScene.label} onClick={() => selectScene(next)}>
      <picture>
        <source media="(min-width: 950px)" srcSet={asset(nextScene.id + '-trak')} />
        <img src={asset(nextScene.id + '-mala')} alt="" decoding="async" width="430" height="750" />
      </picture>
      <span>{nextScene.label} <Icon name="diagonal" /></span>
    </button>
    <div className="shell hero-inner">
      <div className="hero-copy">
        <p className="hero-location" data-hero-entry>Ljubuški <span /> Od 1972.</p>
        <h1 id="naslov"><span data-hero-entry>Stolarija koja </span><br /><span data-hero-entry>otvara prostor.</span></h1>
        <p className="hero-intro" data-hero-entry>Prozori, vrata, staklene stijene i ograde po mjeri. Bravarija Marić, Ljubuški.</p>
        <div className="hero-actions" data-hero-entry>
          <a className="button button-light" href="#radovi">Pogledajte radove <Icon name="arrow" /></a>
          <a className="hero-inquiry" href="#upit">Zatražite ponudu <Icon name="diagonal" /></a>
        </div>
      </div>
      <p className="hero-caption" aria-live="polite"><span /> {scene.caption}</p>
    </div>
    <div className="hero-rail" aria-hidden="true" />
    <div className="scene-choices">
      <div className="shell scene-inner">
        <div className="scene-tools"><p>Radovi izbliza</p><button type="button" className="replay-opening" onClick={() => setReplay(count => count + 1)}>Ponovi otvaranje</button></div>
        <div className="scene-controls" role="group" aria-label="Odaberite rad na naslovnoj fotografiji">
          {heroScenes.map((item, index) => <button key={item.id} type="button" aria-pressed={active === index} aria-busy={pending === index} onClick={() => selectScene(index)}>
            <img src={asset(item.id + '-mala')} alt="" width="64" height="44" />
            <span>{item.label}</span>
          </button>)}
        </div>
      </div>
      {sceneError && <p className="shell scene-error" role="status">Fotografija se nije učitala. Pokušajte ponovo.</p>}
    </div>
  </section>
}

function PhotoButton({ project, onOpen, className = '', entrance }) {
  return <button className={'photo-button ' + className} data-photo-entrance={entrance ? '' : undefined} type="button" onClick={onOpen} aria-label={'Otvori fotografiju: ' + project.name}>
    <img src={asset(project.id)} alt={project.alt} loading="lazy" decoding="async" />
    <span className="photo-icon"><Icon name="diagonal" /></span>
  </button>
}

function Portfolio({ featured, onOpen }) {
  const [filter, setFilter] = useState('sve')
  const shown = filter === 'sve' ? projects : projects.filter((project) => project.type === filter)
  const [lead, office, entrance] = projects

  return <section className="section portfolio" id="radovi" aria-labelledby="radovi-naslov">
    <div className="shell">
      <div className="section-heading work-heading">
        <h2 id="radovi-naslov">Izvedeni radovi</h2>
        <p>Široki kadar pokazuje prostor. Detalji otkrivaju kako su izvedeni okvir, rukohvati i spojevi.</p>
      </div>
      <article className="lead-project" ref={featured}>
        <PhotoButton project={lead} className="lead-photo" onOpen={() => onOpen(projects, 0)} />
        <div className="lead-copy">
          <p className="caption-tag">{lead.note}</p>
          <h3>{lead.name}</h3>
          <p>{lead.detail}</p>
          <a className="text-link" href="#staklo">Staklene stijene po mjeri <Icon /></a>
        </div>
      </article>
      <div className="secondary-projects">
        {[office, entrance].map((project, index) => <article key={project.id}>
          <PhotoButton project={project} entrance onOpen={() => onOpen(projects, index + 1)} />
          <div className="project-label"><div><p className="caption-tag">{project.note}</p><h3>{project.name}</h3></div><p>{project.detail}</p></div>
        </article>)}
      </div>
      <div className="gallery-header">
        <h3>Galerija radova</h3>
        <div className="filters" role="group" aria-label="Filtriraj radove">
          {filters.map(([id, name]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{name}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">Broj prikazanih radova: {shown.length}</p>
      <div className="gallery">
        {shown.map((project, index) => <figure key={project.id}>
          <PhotoButton project={project} onOpen={() => onOpen(shown, index)} />
          <figcaption>{project.name}</figcaption>
        </figure>)}
      </div>
    </div>
  </section>
}

function PhotoViewer({ selection, onChange, onClose }) {
  const dialog = useRef(null)
  const opened = Boolean(selection)

  useEffect(() => {
    if (opened) dialog.current.showModal()
    else dialog.current.close()
  }, [opened])

  function move(step) {
    const index = (selection.index + step + selection.list.length) % selection.list.length
    onChange({ ...selection, index })
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  const project = selection?.list[selection.index]
  return <dialog ref={dialog} className={project?.id.startsWith('reference/') ? 'viewer viewer-archive' : 'viewer'} aria-labelledby="foto-naslov" onClose={onClose} onKeyDown={onKeyDown} onClick={(event) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }}>
    {project && <div className="viewer-inner">
      <div className="viewer-top"><div><strong id="foto-naslov" aria-live="polite">{project.name}</strong>{project.note && <p className="viewer-note">{project.note}</p>}</div><button className="icon-button" type="button" aria-label="Zatvori fotografiju" autoFocus onClick={() => dialog.current.close()}><Icon name="close" /></button></div>
      <img src={asset(project.id)} alt={project.alt} />
      <div className="viewer-bottom">
        <button className="icon-button" type="button" aria-label="Prethodna fotografija" onClick={() => move(-1)}><Icon name="left" /></button>
        <span>{selection.index + 1} / {selection.list.length}</span>
        <button className="icon-button" type="button" aria-label="Sljedeća fotografija" onClick={() => move(1)}><Icon /></button>
      </div>
    </div>}
  </dialog>
}

function ServiceList({ onChoose }) {
  const readHash = () => services.find((item) => '#' + item.id === location.hash)?.id
  const [active, setActive] = useState(() => readHash() || 'staklo')
  const service = services.find((item) => item.id === active)

  useEffect(() => {
    function openLinkedService() {
      const id = readHash()
      if (id) setActive(id)
    }
    window.addEventListener('hashchange', openLinkedService)
    return () => window.removeEventListener('hashchange', openLinkedService)
  }, [])

  return <section className="section services" id="usluge" aria-labelledby="usluge-naslov">
    <div className="shell">
      <div className="section-heading"><h2 id="usluge-naslov">Izrada po mjeri</h2><p>Od zamjene jednog prozora do ostakljenja cijele terase.</p></div>
      <div className="service-layout">
        <div className="service-list">
          {services.map((item) => <div className="service-row" key={item.id} id={item.id}>
            <h3><button type="button" aria-controls={'opis-' + item.id} aria-expanded={active === item.id} onClick={() => setActive(item.id)}>
              <span>{item.title}<small>{item.short}</small></span><Icon name={active === item.id ? 'arrow' : 'plus'} />
            </button></h3>
            <div className="service-content" hidden={active !== item.id} id={'opis-' + item.id}>
              <p>{item.copy}</p>
              <p className="service-helper"><strong>Za upit</strong> {item.ask}</p>
              <a className="text-link" href="#upit" onClick={() => onChoose(item.title)}>Upit za ovu uslugu <Icon /></a>
            </div>
          </div>)}
        </div>
        <figure className={'service-picture service-' + service.id}>
          <img key={service.id} className="service-image" src={asset(service.photo)} alt={service.caption} loading="lazy" />
          <figcaption>{service.caption}</figcaption>
        </figure>
      </div>
    </div>
  </section>
}

function Founders() {
  return <div className="founders">
    <h3>Priča jedne porodice</h3>
    <div className="founders-pictures">
      <figure><img src={asset('osnivaci/ljubomaricbig')} alt="Portret Ljube Marića" width="230" height="230" loading="lazy" /><figcaption>Ljubo Marić</figcaption></figure>
      <figure><img src={asset('osnivaci/slavenmaricbig')} alt="Portret Slavena Marića" width="230" height="230" loading="lazy" /><figcaption>Slaven Marić</figcaption></figure>
    </div>
  </div>
}

function History() {
  return <section className="section history" id="o-nama" aria-labelledby="historija-naslov">
    <div className="shell history-layout">
      <div className="history-copy">
        <p className="foundation">1972<span>.</span></p>
        <h2 id="historija-naslov">Od porodičnog obrta u Ljubuškom.</h2>
        <p>Prvi poslovi Bravarije Marić bili su željezna bravarija i krovna limarija. Kako je radionica rasla, u ponudu su ušli aluminij, PVC stolarija i IZO staklo.</p>
      </div>
      <div className="history-evidence"><Founders /><ol className="timeline">
        <li><time dateTime="1972">1972.</time><p>Početak porodične radionice</p></li>
        <li><span>1980-e</span><p>Proizvodnja aluminijske stolarije</p></li>
        <li><span>1990-e</span><p>PVC profili i izrada IZO stakla</p></li>
      </ol></div>
    </div>
  </section>
}

const faqs = [
  ['Mogu li pitati za cijenu bez tačnih mjera?', 'Možete. Pošaljite približnu širinu i visinu otvora. Ako imate fotografiju ili nacrt, dodajte ih u WhatsApp razgovoru.'],
  ['Kako odabrati između ALU i PVC stolarije?', 'Prvo utvrdite dimenzije i način otvaranja. Aluminij je čest izbor za velike stijene i uže okvire, a PVC za prozore i vrata standardnih dimenzija.'],
  ['Gdje je radionica?', <>Na adresi Hrvatskih kraljeva 21 u Ljubuškom. <a href={maps}>Otvorite upute za dolazak.</a></>],
]

function Questions() {
  return <section className="section questions" aria-labelledby="pitanja-naslov">
    <div className="shell questions-layout">
      <h2 id="pitanja-naslov">Prije upita</h2>
      <div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<Icon name="plus" /></summary><p>{a}</p></details>)}</div>
    </div>
  </section>
}

function Inquiry({ service, product, onChoose }) {
  const [error, setError] = useState(false)
  function send(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const description = data.get('opis').trim()
    if (!description) {
      setError(true)
      form.elements.opis.focus()
      return
    }
    const lines = ['Dobar dan! Zanima me ponuda za izradu po mjeri.', '', 'Usluga: ' + service]
    for (const [field, label] of [['mjesto', 'Mjesto ugradnje'], ['mjere', 'Približne mjere']]) {
      const value = data.get(field).trim()
      if (value) lines.push(label + ': ' + value)
    }
    if (product) lines.push('Proizvod: ' + product)
    lines.push('Opis radova: ' + description)
    const destination = new URL(whatsapp)
    destination.searchParams.set('text', lines.join('\n'))
    window.location.assign(destination)
  }

  return <section className="section contact" id="kontakt" aria-labelledby="kontakt-naslov">
    <div className="shell contact-layout">
      <div className="contact-copy">
        <h2 id="kontakt-naslov">Razgovarajmo o <br />Vašem projektu.</h2>
        <p>Pošaljite nam kratak opis radova ili nas nazovite da dogovorimo detalje i mjerenje.</p>
        <address>
          <a className="contact-phone" href={'tel:' + phone}>+387 63 325 980</a>
          <a href="mailto:maric@bravarija.ba">maric@bravarija.ba</a>
          <a href={maps}>Hrvatskih kraljeva 21, 88320 Ljubuški <Icon name="diagonal" /></a>
          <span>Ponedjeljak do petka, 07:00 do 16:00</span>
        </address>
      </div>
      <form className="inquiry" id="upit" onSubmit={send}>
        <h3>Zatražite ponudu</h3>
        <p>Obrazac priprema WhatsApp poruku. Fotografije možete dodati u razgovoru.</p>
        <label htmlFor="usluga">Šta Vam treba?</label>
        <select id="usluga" name="usluga" required value={service} onChange={(event) => onChoose(event.target.value)}>
          <option value="">Odaberite uslugu</option>
          {services.map((item) => <option key={item.id}>{item.title}</option>)}
          <option>Drugi upit</option>
        </select>
        {product && <div className="inquiry-product"><span>{product}</span><button type="button" onClick={() => onChoose(service)} aria-label="Ukloni odabrani proizvod"><Icon name="close" /></button></div>}
        <div className="inquiry-row">
          <div><label htmlFor="mjesto">Mjesto ugradnje <small>(opcionalno)</small></label><input name="mjesto" id="mjesto" placeholder="Npr. Ljubuški" maxLength="100" /></div>
          <div><label htmlFor="mjere">Približne mjere <small>(opcionalno)</small></label><input name="mjere" id="mjere" placeholder="Npr. 120 × 140 cm" maxLength="160" /></div>
        </div>
        <label htmlFor="opis">Opišite radove</label>
        <textarea id="opis" name="opis" placeholder="Npr. zamjena dva prozora u prizemlju" rows="3" maxLength="1200" required aria-invalid={error || undefined} aria-describedby={error ? 'upit-greska' : undefined} onInput={() => setError(false)} />
        {error && <p className="error" id="upit-greska" role="alert">Unesite kratak opis radova.</p>}
        <button className="button button-dark" type="submit">Nastavite u WhatsAppu <Icon name="diagonal" /></button>
      </form>
    </div>
  </section>
}

export default function App() {
  const main = useRef(null)
  const hero = useRef(null)
  const featured = useRef(null)
  const [service, setService] = useState('')
  const [product, setProduct] = useState('')
  function chooseService(title, chosenProduct = '') {
    setService(title)
    setProduct(chosenProduct)
  }
  const [selection, setSelection] = useState(null)
  usePortfolioMotion(main, featured)

  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <>
    <a href="#sadrzaj" className="skip">Preskoči na sadržaj</a>
    <div id="vrh" />
    <Header />
    <div className="reading-progress" aria-hidden="true" />
    <main id="sadrzaj" ref={main}>
      <Hero hero={hero} />
      <Portfolio featured={featured} onOpen={(list, index) => setSelection({ list, index })} />
      <ReferenceArchive onOpen={(list, index) => setSelection({ list, index })} />
      <ServiceList onChoose={chooseService} />
      <ProductCatalogue onChoose={chooseService} />
      <History />
      <Questions />
      <Inquiry service={service} product={product} onChoose={chooseService} />
    </main>
    <footer className="footer"><div className="shell footer-inner"><Brand /><a href={facebook}>Facebook <Icon name="diagonal" /></a><a href={whatsapp}>WhatsApp <Icon name="diagonal" /></a><a href="#vrh">Na vrh stranice</a></div></footer>
    <PhotoViewer selection={selection} onChange={setSelection} onClose={() => setSelection(null)} />
  </>
}
