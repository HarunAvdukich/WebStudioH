/* ARS Group: skica. Prikaz gorenja, kalkulator kvadrature i upit na WhatsApp. */
(function () {
  'use strict';
  var BROJ = '38762749549';
  var smanjeno = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Gorenje ---------- */
  var komora = $('[data-komora]');
  if (komora) {
    var GORIVA = {
      drvo:   { uzorak: 'drvo',   ukupno: 30, jedinica: 'sati', opis: 'Jedno loženje drvetom, bez dokladanja.', kap: 'S20U do 50 kg, S40U do 80 kg' },
      briket: { uzorak: 'briket', ukupno: 48, jedinica: 'sati', opis: 'Briket od piljevine ili treseta gori sporo i ravnomjerno.', kap: 'S20U do 60 kg, S40U do 100 kg' },
      pelet:  { uzorak: 'pelet',  ukupno: 48, jedinica: 'sati', opis: 'Pelet u istom kotlu, uz preklopnik zraka na univerzalnom modelu.', kap: 'S20U do 130 kg, S40U do 220 kg' },
      ugalj:  { uzorak: 'ugalj',  ukupno: 7,  jedinica: 'dana', opis: 'Ugalj drži najduže: cijela sedmica na jedno punjenje.', kap: 'S20U do 130 kg, S40U do 220 kg' }
    };
    var VISINA = 328, TRAJANJE = 4600;
    var gorivo = $('[data-gorivo]', komora), plamen = $('[data-plamen]', komora);
    var vatra = $('[data-vatra]', komora), cijev = $('[data-cijev]', komora), razdj = $('[data-razdjelnik]', komora);
    var kap = $('[data-kapacitet]', komora), broj = $('[data-broj]', komora), jed = $('[data-jedinica]', komora), opis = $('[data-opis]', komora);
    var tekuce = 'drvo', raf = 0;

    function crtaj(p, g) {
      var dy = p * VISINA;
      gorivo.setAttribute('y', 100 + dy);
      gorivo.setAttribute('height', 336 - dy);
      plamen.setAttribute('transform', 'translate(0,' + dy + ')');
      vatra.setAttribute('transform', 'translate(0,' + dy + ')');
      cijev.setAttribute('height', 40 + dy);
      razdj.setAttribute('y', 76 + dy);
      broj.textContent = p >= 1 ? g.ukupno : Math.floor(p * g.ukupno);
    }
    function pokreni(ime) {
      var g = GORIVA[ime]; tekuce = ime;
      gorivo.setAttribute('fill', 'url(#uzorak-' + g.uzorak + ')');
      jed.textContent = g.jedinica; opis.textContent = g.opis; kap.textContent = 'U ložište staje: ' + g.kap + '.';
      cancelAnimationFrame(raf);
      if (smanjeno) { crtaj(0, g); broj.textContent = g.ukupno; return; }
      var t0 = null;
      crtaj(0, g); broj.textContent = '0';
      raf = requestAnimationFrame(function k(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / TRAJANJE);
        crtaj(p, g);
        if (p < 1) raf = requestAnimationFrame(k);
      });
    }
    $$('input[name="gorivo"]').forEach(function (r) {
      r.addEventListener('change', function () { pokreni(r.value); });
    });
    $('[data-ponovi]', komora).addEventListener('click', function () { pokreni(tekuce); });

    // prvo gorenje kad sekcija uđe u vidno polje
    var prikazano = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e, o) {
        if (e[0].isIntersecting && !prikazano) { prikazano = true; pokreni(tekuce); o.disconnect(); }
      }, { threshold: 0.4 }).observe(komora);
      crtaj(0, GORIVA.drvo); broj.textContent = '30';
    } else { pokreni(tekuce); }
  }

  /* ---------- Kalkulator ---------- */
  var skala = $('[data-skala]');
  var m2 = $('#m2');
  var forma = $('[data-forma]');
  var preMod = { naziv: 'Stropuva S20U', model: 'Pomozite mi da izaberem' };
  if (skala && m2) {
    var izlaz = $('#m2-izlaz'), pModel = $('[data-pre-model]'), pTekst = $('[data-pre-tekst]'), pVeza = $('[data-pre-veza]');
    var s20 = $('.skala-s20', skala), s40 = $('.skala-s40', skala);
    var MIN = +m2.min, MAX = +m2.max;

    function izracun(v) {
      if (v < 100) return { naziv: 'Pozovite nas', model: 'Pomozite mi da izaberem', a: 0, b: 0,
        tekst: 'Za površine ispod 100 m² savjetujemo se prije izbora, jer univerzalni modeli S20U i S40U počinju od 100 m².' };
      if (v < 200) return { naziv: 'Stropuva S20U', model: 'S20U', a: 1, b: 0,
        tekst: 'Odgovara za kuće i objekte od 100 do 250 m². Ložište od 230 l, do 50 kg drva po loženju, a pelet i ugalj drže i do nekoliko dana.' };
      if (v <= 250) return { naziv: 'S20U ili S40U', model: 'Pomozite mi da izaberem', a: 1, b: 1,
        tekst: 'Oba modela odgovaraju. S40U ima veće ložište i duže loženje: u kući od 200 m² oko 35 do 40 sati drvetom, naspram 20 do 24 sata u S20U. Izbor zavisi od izolacije kuće i koliko često želite ložiti.' };
      if (v <= 400) return { naziv: 'Stropuva S40U', model: 'S40U', a: 0, b: 1,
        tekst: 'Odgovara za kuće i objekte od 200 do 400 m². Ložište od 320 l i do 80 kg drva po loženju.' };
      return { naziv: 'Pozovite nas', model: 'Pomozite mi da izaberem', a: 0, b: 0,
        tekst: 'Za površine preko 400 m² razgovaramo o većem kotlu ili o dva kotla.' };
    }
    function osvjezi() {
      var v = +m2.value, p = (v - MIN) / (MAX - MIN), r = izracun(v);
      skala.style.setProperty('--p', p.toFixed(4));
      izlaz.textContent = v;
      pModel.textContent = r.naziv; pTekst.textContent = r.tekst;
      s20.classList.toggle('je-aktivan', !!r.a); s40.classList.toggle('je-aktivan', !!r.b);
      pVeza.firstChild.textContent = r.naziv === 'Pozovite nas' ? 'Pošaljite upit ' : 'Pošaljite upit za ' + (r.model === 'Pomozite mi da izaberem' ? 'oba modela ' : r.model + ' ');
      preMod = r;
    }
    m2.addEventListener('input', osvjezi);
    osvjezi();
    pVeza.addEventListener('click', function () {
      if (!forma) return;
      $('#f-m2').value = m2.value;
      $('#f-model').value = preMod.model;
    });
  }

  $$('[data-upit-gorivo]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (forma) $('#f-gorivo').value = a.getAttribute('data-upit-gorivo');
    });
  });

  $$('[data-model]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (forma) $('#f-model').value = a.getAttribute('data-model');
    });
  });

  /* ---------- Upit ---------- */
  if (forma) {
    var tel = $('#f-tel'), greska = document.createElement('p');
    greska.className = 'forma-greska'; greska.setAttribute('role', 'alert'); greska.hidden = true;
    forma.insertBefore(greska, $('.dugme', forma));
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      var cifre = tel.value.replace(/\D/g, '');
      if (cifre.length < 6) {
        tel.setAttribute('aria-invalid', 'true');
        greska.textContent = 'Upišite broj telefona na koji da Vas pozovemo.'; greska.hidden = false;
        tel.focus(); return;
      }
      tel.removeAttribute('aria-invalid'); greska.hidden = true;
      var ime = $('#f-ime').value.trim(), kv = $('#f-m2').value.trim(), g = $('#f-gorivo').value, mod = $('#f-model').value;
      var tekst = 'Poštovanje, zanima me kotao Stropuva' + (mod.indexOf('S') === 0 ? ' ' + mod : '') + '.' +
        (kv ? ' Grijana površina oko ' + kv + ' m².' : '') + ' Gorivo: ' + g.toLowerCase() + '.' +
        (mod.indexOf('S') !== 0 ? ' Pomozite mi da izaberem model.' : '') +
        (ime ? ' Ime: ' + ime + '.' : '') + ' Telefon: ' + tel.value.trim() + '.';
      window.open('https://wa.me/' + BROJ + '?text=' + encodeURIComponent(tekst), '_blank', 'noopener');
    });
    tel.addEventListener('input', function () { tel.removeAttribute('aria-invalid'); greska.hidden = true; });
  }

  /* ---------- Pojavljivanje ---------- */
  if ('IntersectionObserver' in window && !smanjeno) {
    var CILJEVI = ['.gorenje-glava', '.model', '.kalkulator-glava', '.skala', '.razlozi-lijevo h2', '.razlozi-lista li', '.radionica-slika', '.galerija-lista li', '.radionica-tekst', '.koraci-mreza h2', '.koraci-lista li', '.pitanja-mreza h2', '.pitanja-lista', '.upit-tekst', '.forma'];
    var po = new IntersectionObserver(function (zapisi) {
      zapisi.forEach(function (z) { if (z.isIntersecting) { z.target.classList.add('vidljivo'); po.unobserve(z.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    $$(CILJEVI.join(',')).forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // što je na ekranu pri učitavanju, ne animira se
      var u = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--i', Math.min(u, 5));
      el.classList.add('pojavi'); po.observe(el);
    });
  }

  /* ---------- Meni prema sekciji ---------- */
  var veze = $$('.zaglavlje nav a');
  if ('IntersectionObserver' in window && veze.length) {
    var mapa = {}, vidljive = {};
    veze.forEach(function (a) { mapa[a.getAttribute('href').slice(1)] = a; });
    var sp = new IntersectionObserver(function (zapisi) {
      zapisi.forEach(function (z) { vidljive[z.target.id] = z.isIntersecting; });
      var aktivna = null;
      Object.keys(mapa).forEach(function (id) { if (vidljive[id]) aktivna = id; });
      veze.forEach(function (a) { a.classList.toggle('aktivan', a === mapa[aktivna]); });
    }, { rootMargin: '-40% 0px -50% 0px' });
    Object.keys(mapa).forEach(function (id) { var el = document.getElementById(id); if (el) sp.observe(el); });
  }

  /* ---------- Traka za poziv na telefonu ---------- */
  var traka = $('[data-traka]');
  if (traka && 'IntersectionObserver' in window) {
    var iza = false, uUpitu = false;
    var osvjeziTraku = function () { traka.classList.toggle('vidljiva', iza && !uUpitu); };
    new IntersectionObserver(function (z) { iza = !z[0].isIntersecting; osvjeziTraku(); }).observe($('.uvod'));
    new IntersectionObserver(function (z) { uUpitu = z[0].isIntersecting; osvjeziTraku(); }, { threshold: 0.25 }).observe($('#upit'));
  }
})();
