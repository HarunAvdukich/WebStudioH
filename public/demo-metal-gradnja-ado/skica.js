const obrazac = document.querySelector('#upit-obrazac')
const usluga = document.querySelector('#vrsta')
const potvrda = document.querySelector('#upit-potvrda')
const poslati = obrazac.querySelector('button')

document.querySelectorAll('[data-usluga]').forEach((link) => {
  link.addEventListener('click', () => {
    usluga.value = link.dataset.usluga
    potvrda.textContent = ''
  })
})

obrazac.addEventListener('input', () => {
  potvrda.textContent = ''
})

obrazac.addEventListener('submit', (event) => {
  event.preventDefault()
  potvrda.textContent = 'Probni upit je popunjen. Za dogovor nazovite 063 688 908.'
})

poslati.type = 'submit'
poslati.disabled = false
