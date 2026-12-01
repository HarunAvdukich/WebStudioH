const form = document.querySelector('#upit-forma');
const date = document.querySelector('#datum');
const time = document.querySelector('#vrijeme');
const guests = document.querySelector('#gosti');
const now = new Date();
const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);

date.min = localDate.toISOString().slice(0, 10);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const [year, month, day] = date.value.split('-');
  const message = `Pozdrav! Imate li slobodan stol za ${guests.value} osoba, ${day}.${month}.${year}. u ${time.value}? Hvala!`;
  const url = new URL('https://wa.me/38763360360');
  url.searchParams.set('text', message);
  window.open(url, '_blank', 'noopener,noreferrer');
});
