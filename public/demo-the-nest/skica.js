import { cjenik, opisi } from './cjenik.js';

const search = document.querySelector('#pretraga');
const clear = document.querySelector('#ocisti');
const items = document.querySelector('#stavke');
const resultStatus = document.querySelector('#rezultati');
const more = document.querySelector('#vise');
const filters = [...document.querySelectorAll('[data-category]')];
const money = new Intl.NumberFormat('hr-BA', { minimumFractionDigits: 2 });
const pageSize = 12;
let category = 'Kava';
let limit = pageSize;

function normalize(value) {
  return value.toLocaleLowerCase('bs').replaceAll('đ', 'dj').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderMenu({ revealMore = false } = {}) {
  const query = normalize(search.value.trim());
  const content = document.createDocumentFragment();
  let total = 0;
  let firstNewRow = null;

  for (const [label, group, entries] of cjenik) {
    if (category !== 'Sve' && group !== category) continue;
    const matching = entries.filter(([name]) => normalize([name, label, opisi[name] || ''].join(' ')).includes(query));
    const visible = matching.slice(0, Math.max(0, limit - total));
    if (visible.length > 0) {
      const list = element('ul', null, 'prices');
      visible.forEach(([name, price], index) => {
        const row = element('li');
        const item = element('span', name);
        if (opisi[name]) item.append(element('small', opisi[name], 'item-description'));
        row.append(item, element('strong', money.format(price) + ' KM'));
        list.append(row);
        if (revealMore && total + index === limit - pageSize) firstNewRow = row;
      });
      content.append(element('h3', label, 'menu-group'), list);
    }
    total += matching.length;
  }

  if (total === 0) {
    content.append(element('p', 'Nema stavki za taj unos. Probajte kraći naziv ili odaberite drugu kategoriju.', 'empty'));
  }
  items.replaceChildren(content);
  resultStatus.textContent = total === 0
    ? 'Nema rezultata.'
    : `Broj pronađenih stavki: ${total}. Prikazano: ${Math.min(total, limit)}.`;
  more.hidden = total <= limit;
  if (firstNewRow) {
    firstNewRow.tabIndex = -1;
    firstNewRow.focus();
  }
  clear.hidden = search.value.length === 0;
}

function chooseCategory(value) {
  category = value;
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === value)));
}

filters.forEach(button => button.addEventListener('click', () => {
  chooseCategory(button.dataset.category);
  limit = pageSize;
  renderMenu();
}));

document.querySelectorAll('[data-menu-jump]').forEach(link => link.addEventListener('click', () => {
  search.value = '';
  chooseCategory(link.dataset.menuJump);
  limit = pageSize;
  renderMenu();
}));

search.addEventListener('input', () => {
  chooseCategory('Sve');
  limit = pageSize;
  renderMenu();
});

clear.addEventListener('click', () => {
  search.value = '';
  limit = pageSize;
  renderMenu();
  search.focus();
});

more.addEventListener('click', () => {
  limit += pageSize;
  renderMenu({ revealMore: true });
});

renderMenu();
document.querySelector('#menu-controls').hidden = false;

const form = document.querySelector('#upit-forma');
const date = document.querySelector('#datum');
const time = document.querySelector('#vrijeme');
const guests = document.querySelector('#gosti');
const note = document.querySelector('#napomena');
const pickedEvent = document.querySelector('#odabrani-dogadjaj');
const preview = document.querySelector('#poruka');
const messageText = document.querySelector('#tekst-poruke');
const whatsApp = document.querySelector('#otvori-whatsapp');
const calendar = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Sarajevo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23'
});

function currentTime() {
  const parts = Object.fromEntries(calendar.formatToParts().map(({type, value}) => [type, value]));
  return { day: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

function displayDate(iso) {
  const [year, month, day] = iso.split('-');
  return `${day}.${month}.${year}.`;
}

date.min = currentTime().day;
const events = [...document.querySelectorAll('[data-datum]')];
const upcoming = events.filter(row => row.dataset.datum >= date.min);
let chosenEvent = null;

for (const row of events) {
  const link = row.querySelector('.event-ask');
  link.hidden = !upcoming.includes(row);
  link.addEventListener('click', () => {
    chosenEvent = row.dataset;
    date.value = chosenEvent.datum;
    pickedEvent.textContent = 'Događaj: ' + chosenEvent.event;
    pickedEvent.hidden = false;
    preview.hidden = true;
    time.setCustomValidity('');
  });
}

if (upcoming.length > 0) {
  upcoming[0].querySelector('.next-label').hidden = false;
} else {
  document.querySelector('#event-month').textContent = 'Decembar 2026. · arhiva';
}

form.addEventListener('input', () => {
  preview.hidden = true;
  time.setCustomValidity('');
  if (date.value !== chosenEvent?.datum) {
    chosenEvent = null;
    pickedEvent.hidden = true;
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const now = currentTime();
  date.min = now.day;
  if (date.value === now.day && time.value < now.time) {
    time.setCustomValidity('Odaberite vrijeme koje još nije prošlo.');
  }
  if (!form.reportValidity()) return;

  const eventLine = chosenEvent ? '\nDogađaj: ' + chosenEvent.event + '.' : '';
  const noteText = note.value.trim();
  const noteLine = noteText ? '\nNapomena: ' + noteText : '';
  const text = `Pozdrav! Imate li slobodan stol za ${displayDate(date.value)} u ${time.value}?\nBroj gostiju: ${guests.value}.${eventLine}${noteLine}\nHvala!`;
  const url = new URL('https://wa.me/38763360360');
  url.searchParams.set('text', text);
  whatsApp.href = url.href;
  preview.hidden = false;
  messageText.textContent = text;
  preview.scrollIntoView({ block: 'center' });
});

form.hidden = false;
document.querySelector('#upit-direktno').hidden = true;

const gallery = document.querySelector('#galerija-prikaz');
const photos = [...document.querySelectorAll('[data-gallery]')];
const photo = document.querySelector('#galerija-slika');
const photoStatus = document.querySelector('#galerija-broj');
let photoIndex = 0;
let galleryTrigger = null;

function showPhoto(index) {
  photoIndex = (photos.length + index) % photos.length;
  const link = photos[photoIndex];
  photo.src = link.href;
  photo.alt = link.querySelector('img').alt;
  photoStatus.textContent = `Fotografija ${photoIndex + 1} od ${photos.length}`;
}

if (typeof gallery.showModal === 'function') {
  photos.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    galleryTrigger = link;
    showPhoto(index);
    gallery.showModal();
  }));
  document.querySelector('#galerija-zatvori').addEventListener('click', () => gallery.close());
  document.querySelector('#galerija-prethodna').addEventListener('click', () => showPhoto(photoIndex - 1));
  document.querySelector('#galerija-sljedeca').addEventListener('click', () => showPhoto(photoIndex + 1));
  gallery.addEventListener('close', () => galleryTrigger?.focus({ preventScroll: true }));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
