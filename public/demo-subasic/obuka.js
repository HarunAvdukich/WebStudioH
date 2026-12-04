const kategorija = document.querySelector('#kategorija');
const pitanje = document.querySelector('#poruka');
const link = document.querySelector('#upit-link');
const foto = document.querySelector('#obuka-foto');
const opis = document.querySelector('#obuka-opis');

const vozila = {
  automobil: ['auto.webp', 'Sivi Golf s oznakama škole za praktičnu obuku', 'Školsko vozilo za B kategoriju'],
  kamion: ['kamion.webp', 'Teretno vozilo Autoškole Subašić', 'Teretno vozilo iz albuma autoškole'],
  skola: ['ulaz.webp', 'Ulaz u prostorije Autoškole Subašić unutar TC Sjenjak', 'Prijave za obuku u TC Sjenjak']
};

function prikaziIzbor() {
  const izbor = kategorija.value;
  const povratak = izbor === 'Dodatni časovi';
  const tekst = povratak
    ? 'Dobar dan, želim se vratiti za volan nakon pauze. Koliko košta dodatni čas vožnje i kada se možemo dogovoriti?'
    : `Dobar dan, zanima me obuka za ${izbor} kategoriju. Koliko košta i kada mogu početi?`;
  const vozilo = izbor === 'B1' ? vozila.skola : izbor.startsWith('C') ? vozila.kamion : vozila.automobil;
  pitanje.textContent = tekst;
  link.href = 'https://wa.me/38761394062?text=' + encodeURIComponent(tekst);
  foto.src = '/demo-subasic/' + vozilo[0];
  foto.alt = vozilo[1];
  opis.textContent = vozilo[2];
}

kategorija.addEventListener('change', prikaziIzbor);
window.addEventListener('pageshow', prikaziIzbor);
prikaziIzbor();
