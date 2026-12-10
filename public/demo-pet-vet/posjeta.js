const obrasci = {
  termin: document.querySelector('#formular-termin'),
  pitanje: document.querySelector('#formular-pitanje'),
};
const izbor = document.querySelectorAll('[data-opcija]');
const status = document.querySelector('.status');
const datum = obrasci.termin.elements.datum;
const danas = new Date();
const mjesec = String(danas.getMonth() + 1).padStart(2, '0');
const dan = String(danas.getDate()).padStart(2, '0');
datum.min = [danas.getFullYear(), mjesec, dan].join('-');

for (const kontrola of izbor) {
  kontrola.addEventListener('click', () => {
    const opcija = kontrola.dataset.opcija;
    for (const [vrsta, obrazac] of Object.entries(obrasci)) {
      obrazac.hidden = vrsta !== opcija;
    }
    for (const dugme of document.querySelectorAll('button[data-opcija]')) {
      dugme.setAttribute('aria-pressed', String(dugme.dataset.opcija === opcija));
    }
    status.textContent = '';
  });
}

for (const [vrsta, obrazac] of Object.entries(obrasci)) {
  obrazac.querySelector('fieldset').disabled = false;
  obrazac.addEventListener('submit', (dogadjaj) => {
    dogadjaj.preventDefault();
    obrazac.reset();
    status.textContent = vrsta === 'termin'
      ? 'Probni zahtjev je završen. Za stvarni termin pozovite stanicu.'
      : 'Probni upit je završen. Pitanje možete uputiti stanici telefonom ili e-mailom.';
  });
}
