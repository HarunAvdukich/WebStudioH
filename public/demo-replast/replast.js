(() => {
  'use strict'
  const find = selector => document.querySelector(selector)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const whatsapp = 'https://wa.me/38763444344?text='
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')

  const menu = find('#menu')
  const nav = find('#nav')
  function toggleMenu(open) {
    nav.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Zatvorite meni' : 'Otvorite meni')
  }
  menu.addEventListener('click', e => {
    toggleMenu(!nav.classList.contains('open'))
    if (e.detail === 0 && nav.classList.contains('open')) nav.querySelector('a').focus()
  })
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && nav.classList.contains('open')) toggleMenu(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false)
      menu.focus()
    }
  })
  document.querySelector('header').addEventListener('focusout', e => {
    if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) toggleMenu(false)
  })
  matchMedia('(max-width:980px)').addEventListener('change', () => toggleMenu(false))

  const form = find('#options')
  const fields = form.elements
  const frame = find('#frame')
  const preview = find('.draft')
  const photos = all('.scene img')
  const swatches = all('.swatches button')
  const colors = {bijela:'Bijela',antracit:'Antracit',hrast:'Zlatni hrast'}
  let currentColor = 'bijela'

  function loadPhoto(photo) {
    if (!photo.src) photo.src = photo.dataset.src
  }
  function paint(color) {
    if (color === currentColor) return
    currentColor = color
    find('#selected-color').textContent = colors[color]
    swatches.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.swatch === color)))
    const photo = photos.find(img => img.dataset.color === color)
    loadPhoto(photo)
    const display = () => {
      if (currentColor !== color) return
      photos.forEach(img => {
        img.classList.toggle('previous', img.classList.contains('active') && img !== photo)
        img.classList.toggle('active', img === photo)
        img.setAttribute('aria-hidden', String(img !== photo))
        img.alt = img === photo
          ? 'Ilustracija PVC prozora u boji ' + colors[color].toLowerCase() + ' s pogledom na Stari most u Mostaru'
          : ''
      })
    }
    if (photo.complete) display()
    else photo.addEventListener('load', display, { once:true })
  }
  swatches.forEach(button => {
    const color = button.dataset.swatch
    const preload = () => loadPhoto(photos.find(img => img.dataset.color === color))
    button.addEventListener('pointerenter', preload)
    button.addEventListener('focus', preload)
    button.addEventListener('click', () => {
      fields.finish.value = color
      update()
    })
  })

  function sizeDrawing() {
    if (!fields.width.validity.valid || !fields.height.validity.valid) return
    const w = fields.width.valueAsNumber
    const h = fields.height.valueAsNumber
    const ratio = Math.max(.32, Math.min(3.3, w/h))
    const width = Math.min(preview.clientWidth, preview.clientHeight * ratio)
    frame.style.width = width + 'px'
    frame.style.height = width / ratio + 'px'
    find('.measure.width').textContent = w + ' cm'
    find('.measure.height').textContent = h + ' cm'
  }
  function summary() {
    const glass = fields.glass.selectedOptions[0].textContent
    const glazing = fields.glass.value === 'help' ? 'molim preporuku za staklo' : glass[0].toLowerCase() + glass.slice(1)
    return fields.type.value + ' PVC prozor, ' + fields.width.valueAsNumber + ' × ' + fields.height.valueAsNumber + ' cm, ' +
      'boja profila ' + colors[fields.finish.value].toLowerCase() + ', ' + glazing +
      (fields.blind.checked ? ', s roletnom' : ', bez roletne')
  }
  function update() {
    const finish = fields.finish.value
    paint(finish)
    frame.dataset.finish = finish
    frame.dataset.glass = fields.glass.value
    frame.classList.toggle('single', fields.type.value === 'Jednokrilni')
    frame.classList.toggle('with-blind', fields.blind.checked)
    preview.setAttribute('aria-label', form.querySelector(':invalid') ? 'Unesite ispravne mjere za prikaz prozora' : summary())
    sizeDrawing()
  }
  new ResizeObserver(sizeDrawing).observe(preview)
  form.addEventListener('input', update)
  form.addEventListener('reset', () => requestAnimationFrame(update))
  update()

  const request = find('#request')
  const message = find('#message')
  const refreshLinks = () => {
    const content = encodeURIComponent(message.value.trim())
    find('#whatsapp').href = whatsapp + content
    find('#mail').href = 'mailto:replast.pvc.mo@gmail.com?subject=Upit%20za%20PVC%20prozor&body=' + content
  }
  form.addEventListener('submit', e => {
    e.preventDefault()
    message.value = 'Poštovani, molim Vas za okvirnu ponudu.\n\n' + summary() + '.\n\nHvala!'
    refreshLinks()
    request.showModal()
  })
  message.addEventListener('input', refreshLinks)
  find('.close-edit').addEventListener('click', () => request.close())

  const products = [
    ['Dvokrilni prozor s bijelim profilom', 'Birate broj krila, boju profila i staklo. Za početak su dovoljne približne mjere otvora. Ako niste sigurni koje staklo odabrati, zatražite našu preporuku.'],
    ['Antracit ulazna vrata s uskim staklom', 'Izrađujemo PVC ulazna vrata u različitim bojama i uzorcima. Pošaljite nam širinu i visinu otvora te fotografiju ulaza kako bismo dogovorili smjer otvaranja i ostakljenje.'],
    ['Djelimično spuštena vanjska roletna', 'Roletne Vam omogućavaju da prilagodite količinu svjetla i zasjenite prostoriju. Za izbor izvedbe pošaljite dimenzije prozora i fotografiju prostora iznad njega.'],
    ['Plise komarnik na vratima terase', 'Za prozore i balkonska vrata biramo komarnik prema načinu otvaranja. Plise mreža sklapa se u stranu i ostavlja slobodan prolaz kad je ne koristite.'],
    ['Bijela prozorska klupica', 'U ponudi su PVC i aluminijske klupice. Navedite dužinu, dubinu i želite li klupicu s unutrašnje ili vanjske strane prozora.'],
    ['Antracit rolo garažna vrata', 'Rolo garažna vrata izrađujemo prema mjerama otvora. Uz daljinsko upravljanje imaju i mogućnost ručnog otvaranja ako nestane struje.']
  ]
  const product = find('#product')
  const photo = find('.product-photo')
  const action = find('#product-action')
  const buttons = all('.products button')
  let index = 0
  function showProduct(item) {
    index = (item + products.length) % products.length
    const name = buttons[index].textContent.trim()
    find('#product-name').textContent = name
    find('#description').textContent = products[index][1]
    find('.pager span').textContent = (index+1) + ' / ' + products.length
    photo.style.setProperty('--x', ['.3%', '50%', '99.7%'][index % 3])
    photo.style.setProperty('--y', index < 3 ? '.4%' : '99.6%')
    photo.setAttribute('aria-label','Ilustracija proizvoda. ' + products[index][0])
    action.querySelector('span').textContent = index === 0 ? 'Složite svoj prozor' : 'Pitajte na WhatsAppu'
    if (index === 0) {
      action.href = '#konfigurator'
      action.removeAttribute('target')
    } else {
      const topic = ['','PVC vrata','roletne','komarnike','prozorske klupice','rolo garažna vrata'][index]
      action.href = whatsapp + encodeURIComponent('Poštovani, zanima me Vaša ponuda za ' + topic + '. Koje mjere su Vam potrebne?')
      action.target = '_blank'
      action.rel = 'noopener noreferrer'
    }
    if (!product.open) product.showModal()
    else if (!reduced.matches) photo.animate([{opacity:.45},{opacity:1}],{duration:320})
  }
  buttons.forEach(b => b.addEventListener('click', () => showProduct(Number(b.dataset.item))))
  const [before, after] = all('.pager button')
  before.addEventListener('click', () => showProduct(index-1))
  after.addEventListener('click', () => showProduct(index+1))
  product.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showProduct(index+1)
    if (e.key === 'ArrowLeft') showProduct(index-1)
  })
  action.addEventListener('click', () => {
    if (index === 0) product.close()
  })
  all('dialog').forEach(modal => {
    modal.querySelector('.close').addEventListener('click', () => modal.close())
    modal.addEventListener('click', e => {
      if (e.target !== modal) return
      const rect = modal.getBoundingClientRect()
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) modal.close()
    })
  })
})()
