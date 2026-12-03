const fotografije = [
  { slika: 'golf.webp', opis: 'Za volanom Golfa', alt: 'Žuti Golf sa oznakom autoškole i kandidatom pored otvorenih vrata' },
  { slika: 'motocikl.webp', opis: 'Obuka na dva točka', alt: 'Motocikl za obuku i žuti automobil škole na poligonu' },
  { slika: 'kamioni.webp', opis: 'Obuka na teretnim vozilima', alt: 'Dva teretna vozila i polaznik na školskom poligonu' },
  { slika: 'vozila.webp', opis: 'Vozila na poligonu', alt: 'Dva Golfa i motocikl Auto škole Golf na poligonu' }
];

const slika = document.querySelector('#naslovna-foto');
const brojac = document.querySelector('#brojac');
const opis = document.querySelector('#opis-fotografije');
let pozicija = 0;

function promijeniFotografiju(pomak) {
  pozicija = (pozicija + pomak + fotografije.length) % fotografije.length;
  const foto = fotografije[pozicija];
  if (pozicija === 0) {
    slika.srcset = '/skica-autoskola-golf/golf-mali.webp 700w, /skica-autoskola-golf/golf.webp 1200w';
  } else {
    slika.removeAttribute('srcset');
  }
  slika.src = '/skica-autoskola-golf/' + foto.slika;
  slika.alt = foto.alt;
  brojac.textContent = String(pozicija + 1).padStart(2, '0') + ' / 04';
  opis.textContent = foto.opis;
}

document.querySelector('.photo-buttons').hidden = false;
document.querySelector('#prethodna').addEventListener('click', () => promijeniFotografiju(-1));
document.querySelector('#sljedeca').addEventListener('click', () => promijeniFotografiju(1));

const kategorija = document.querySelector('#kategorija');
const grad = document.querySelector('#grad');
const poruka = document.querySelector('#poruka');
const whatsapp = document.querySelector('#whatsapp');

function pripremiUpit() {
  const mjesto = grad.value === 'Kalesija' ? 'Kalesiji' : 'Tuzli';
  const tekst = `Dobar dan! Zanima me obuka za ${kategorija.value} kategoriju u ${mjesto}. Koliko košta obuka, šta je uključeno u cijenu i kada mogu početi?`;
  poruka.textContent = tekst;
  whatsapp.href = 'https://wa.me/38761141180?text=' + encodeURIComponent(tekst);
}

kategorija.addEventListener('change', pripremiUpit);
grad.addEventListener('change', pripremiUpit);
window.addEventListener('pageshow', pripremiUpit);
document.querySelectorAll('[data-izbor]').forEach(link => {
  link.addEventListener('click', () => {
    kategorija.value = link.dataset.izbor;
    pripremiUpit();
  });
});
pripremiUpit();
