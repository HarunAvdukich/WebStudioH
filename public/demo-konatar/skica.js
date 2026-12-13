/* Dr Konatar: skica. Pojavljivanje, prije/poslije, usluge, zid osmijeha, zakazivanje. */
(function () {
  'use strict';
  var smanjeno = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var WA = 'https://wa.me/message/W2JOBOIBSKPDD1';

  /* ---------- Hero i pojavljivanje ---------- */
  var hero = $('.hero');
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('ucitano'); }); });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (zapisi) {
    zapisi.forEach(function (z) { if (z.isIntersecting) { z.target.classList.add('vidi'); io.unobserve(z.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  $$('[data-r], [data-luk]').forEach(function (el) { if (io) io.observe(el); else el.classList.add('vidi'); });

  /* ---------- Zaglavlje i napredak ---------- */
  var zagl = $('.zaglavlje'), traka = $('.napredak i');
  var sekcije = $$('main section[id]');
  var veze = $$('.zaglavlje nav a');
  function skrol() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    zagl.classList.toggle('skrolano', y > 8);
    traka.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    var tek = '';
    sekcije.forEach(function (s) { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) tek = s.id; });
    veze.forEach(function (a) { a.classList.toggle('aktivno', a.getAttribute('href') === '#' + tek); });
    parallax();
  }

  /* ---------- Zid osmijeha: kolone idu različitom brzinom ---------- */
  var zid = $('#zid'), kolone = $$('.kolona', zid);
  function parallax() {
    if (smanjeno || !zid) return;
    var r = zid.getBoundingClientRect(), vh = window.innerHeight;
    if (r.bottom < -100 || r.top > vh + 100) return;
    var p = (vh - r.top) / (vh + r.height);
    kolone.forEach(function (k) {
      var b = parseFloat(k.getAttribute('data-brzina')) || 0;
      k.style.transform = 'translate3d(0,' + ((p - 0.5) * b * 3).toFixed(1) + 'px,0)';
    });
  }
  var tick = false;
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; skrol(); }); } }, { passive: true });
  window.addEventListener('resize', skrol);
  skrol();

  /* ---------- Brojač ---------- */
  var broj = $('[data-broj]');
  if (broj) {
    var cilj = parseInt(broj.getAttribute('data-broj'), 10);
    var fmt = function (n) { return Math.round(n).toLocaleString('de-DE') + '+'; };
    broj.textContent = smanjeno ? fmt(cilj) : '0';
    if (!smanjeno && 'IntersectionObserver' in window) {
      var ob = new IntersectionObserver(function (z) {
        if (!z[0].isIntersecting) return; ob.disconnect();
        var t0 = performance.now(), D = 2200;
        (function korak(t) {
          var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4);
          broj.textContent = fmt(cilj * e);
          if (p < 1) requestAnimationFrame(korak);
        })(t0);
      }, { threshold: 0.4 });
      ob.observe(broj);
    } else broj.textContent = fmt(cilj);
  }

  /* ---------- Prije i poslije ---------- */
  var cmp = $('#cmp');
  if (cmp) {
    var ruka = $('[role=slider]', cmp), imgP = $('.prije', cmp), imgPo = $('.poslije', cmp);
    var poz = 50, vuce = false, korisnik = false;
    function postavi(p) {
      poz = Math.max(0, Math.min(100, p));
      cmp.style.setProperty('--p', poz + '%');
      ruka.setAttribute('aria-valuenow', Math.round(poz));
    }
    function izTacke(x) { var r = cmp.getBoundingClientRect(); postavi((x - r.left) / r.width * 100); }
    cmp.addEventListener('pointerdown', function (e) { vuce = true; korisnik = true; cmp.setPointerCapture(e.pointerId); izTacke(e.clientX); });
    cmp.addEventListener('pointermove', function (e) { if (vuce) izTacke(e.clientX); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cmp.addEventListener(n, function () { vuce = false; }); });
    ruka.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
      if (d === undefined) return; e.preventDefault(); korisnik = true; postavi(e.key === 'Home' ? 0 : e.key === 'End' ? 100 : poz + d);
    });
    /* Mali nagovještaj: crta se prođe preko slike kad uđe u vidno polje. */
    function pokazi() {
      if (smanjeno || korisnik) return;
      var t0 = performance.now();
      (function k(t) {
        if (korisnik) return;
        var p = Math.min(1, (t - t0) / 2400);
        postavi(50 + Math.sin(p * Math.PI * 2) * 34 * (1 - p * .35));
        if (p < 1) requestAnimationFrame(k); else postavi(50);
      })(t0);
    }
    if ('IntersectionObserver' in window) {
      var o2 = new IntersectionObserver(function (z) { if (z[0].isIntersecting) { o2.disconnect(); setTimeout(pokazi, 500); } }, { threshold: 0.6 });
      o2.observe(cmp);
    }
    $$('.slucaj').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.slucaj').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var id = b.getAttribute('data-id');
        cmp.style.opacity = '.35';
        var a = new Image(), c = new Image(), n = 0;
        var gotovo = function () {
          if (++n < 2) return;
          imgP.src = a.src; imgPo.src = c.src; korisnik = true; postavi(50); cmp.style.opacity = '';
        };
        a.onload = c.onload = gotovo; a.onerror = c.onerror = gotovo;
        a.src = './demo-konatar/pb-' + id + '-prije.webp'; c.src = './demo-konatar/pb-' + id + '-poslije.webp';
      });
    });
    cmp.style.transition = 'opacity .3s';
  }

  /* ---------- Usluge ---------- */
  var USLUGE = [
    { i: 'Bolesti zuba', t: 'Pregled, liječenje karijesa i bolesti zubnog živca, uz dijagnostiku savremenom opremom. Sve počinje razgovorom i jasnim planom.' },
    { i: 'Oralna hirurgija', t: 'Vađenje zuba, uključujući zube mudrosti, i manji hirurški zahvati u usnoj šupljini, uz pažljivu pripremu i kontrolu poslije zahvata.' },
    { i: 'Implantologija', t: 'Ugradnja implantata od planiranja do krunice. Za nedostajuće zube, ali i za stabilne mostove i proteze na implantima.' },
    { i: 'Ortodoncija', t: 'Ispravljanje položaja zuba fiksnim i prozirnim aparatima. Pregled pokaže koja opcija odgovara Vašem slučaju.' },
    { i: 'Stomatološka protetika', t: 'Cirkonske, bezmetalne i metalokeramičke krunice, mostovi i proteze. Radovi koje vidite u galeriji iznad rade se upravo ovdje.' },
    { i: 'Dječija i preventivna stomatologija', t: 'Kontrole i liječenje za najmlađe, sa specijalistom dječije stomatologije. Prevencija počinje u ranom djetinjstvu.' },
    { i: 'Estetska stomatologija', t: 'Izbjeljivanje, bezmetalna keramika i Hollywood osmijeh. Estetski radovi planiraju se tako da izgledaju prirodno.' },
    { i: 'Anti-aging u stomatologiji', t: 'Tretmani za mlađi izgled lica koji se nadovezuju na rad na osmijehu. Detalje dobijate na konsultaciji.' }
  ];
  var tabovi = $$('.usluga'), slike = $$('#panel-slika img'), tekst = $('#panel-tekst'), panel = $('#panel');
  function izaberi(n, fokus) {
    tabovi.forEach(function (t, k) { t.setAttribute('aria-selected', k === n ? 'true' : 'false'); t.tabIndex = k === n ? 0 : -1; });
    slike.forEach(function (s, k) { s.classList.toggle('tece', k === n); });
    var u = USLUGE[n];
    tekst.innerHTML = '<div><h3></h3><p></p><a class="dugme malo" href="#termin">Zakaži: <span></span></a></div>';
    $('h3', tekst).textContent = u.i; $('p', tekst).textContent = u.t; $('a span', tekst).textContent = u.i;
    $('a', tekst).addEventListener('click', function () { izaberiUslugu(u.i); });
    panel.setAttribute('aria-labelledby', 't' + n);
    if (fokus) tabovi[n].focus();
  }
  tabovi.forEach(function (t, k) {
    t.addEventListener('click', function () { izaberi(k); });
    t.addEventListener('mouseenter', function () { if (window.matchMedia('(hover:hover)').matches) izaberi(k); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      if (d) { e.preventDefault(); izaberi((k + d + tabovi.length) % tabovi.length, true); }
    });
  });
  izaberi(0);

  /* ---------- Traka: povuci mišem ---------- */
  var tr = $('#traka');
  if (tr) {
    var dole = false, sx = 0, sl = 0, pomak = 0;
    tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dole = true; sx = e.clientX; sl = tr.scrollLeft; pomak = 0; });
    window.addEventListener('pointermove', function (e) { if (!dole) return; pomak = e.clientX - sx; if (Math.abs(pomak) > 4) tr.classList.add('vuce'); tr.scrollLeft = sl - pomak; });
    window.addEventListener('pointerup', function () { dole = false; tr.classList.remove('vuce'); });
  }

  /* ---------- Recenzije: udvostruči da traka teče bez skoka ---------- */
  var mar = $('#mar');
  if (mar && !smanjeno) {
    $$('.rec', mar).forEach(function (r) { var c = r.cloneNode(true); c.setAttribute('aria-hidden', 'true'); mar.appendChild(c); });
  }

  /* ---------- Zakazivanje ---------- */
  var STANJE = { usluga: '', dan: null, vrijeme: '' };
  var PSIHE = ['Pregled i savjet'].concat(USLUGE.map(function (u) { return u.i; }));
  var cipovi = $('#cipovi-usluga');
  PSIHE.forEach(function (u) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cip'; b.textContent = u; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { postaviUslugu(u); });
    cipovi.appendChild(b);
  });
  function postaviUslugu(u) {
    STANJE.usluga = u;
    $$('.cip', cipovi).forEach(function (c) { c.setAttribute('aria-pressed', c.textContent === u ? 'true' : 'false'); });
    osvjezi();
  }
  window.izaberiUslugu = function (u) { postaviUslugu(u); };
  function izaberiUslugu(u) { postaviUslugu(u); }

  var DANI = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
  var DANI_KR = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub'];
  var MJ = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'augusta', 'septembra', 'oktobra', 'novembra', 'decembra'];
  var dani = $('#dani'), vremena = $('#vremena');
  var lista = [], d = new Date(); d.setHours(0, 0, 0, 0);
  while (lista.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) lista.push(new Date(d)); }
  lista.forEach(function (dt, k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'dan'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<small>' + DANI_KR[dt.getDay()] + '</small><b>' + dt.getDate() + '.</b>';
    b.setAttribute('aria-label', DANI[dt.getDay()] + ', ' + dt.getDate() + '. ' + MJ[dt.getMonth()]);
    b.addEventListener('click', function () {
      STANJE.dan = dt; STANJE.vrijeme = '';
      $$('.dan', dani).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      crtajVremena(); osvjezi();
    });
    dani.appendChild(b);
  });
  /* Zauzetost je primjer: stalna za isti datum i sat, da se ne mijenja pri svakom otvaranju. */
  function zauzeto(dt, h, m) {
    var s = dt.getDate() * 131 + dt.getMonth() * 17 + h * 29 + m * 3 + dt.getDay() * 7;
    return (s * 2654435761 >>> 0) % 100 < 34;
  }
  function crtajVremena() {
    vremena.innerHTML = '';
    var dt = STANJE.dan, sub = dt.getDay() === 6, od = sub ? 9 : 10, doo = sub ? 13 : 18;
    for (var h = od; h < doo; h++) [0, 30].forEach(function (m) {
      var t = (h < 10 ? '0' : '') + h + ':' + (m ? '30' : '00');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'vrijeme'; b.textContent = t; b.setAttribute('aria-pressed', 'false');
      if (zauzeto(dt, h, m)) { b.disabled = true; b.setAttribute('aria-label', t + ', zauzeto'); }
      b.addEventListener('click', function () {
        STANJE.vrijeme = t;
        $$('.vrijeme', vremena).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        osvjezi();
      });
      vremena.appendChild(b);
    });
  }

  var ime = $('#ime'), tel = $('#tel'), saz = $('#sazetak'), pos = $('#posalji'), pot = $('#potvrda');
  function poruka() {
    var dt = STANJE.dan;
    return 'Pozdrav, željela/želio bih zakazati termin u ordinaciji Dr Konatar.\n' +
      'Usluga: ' + STANJE.usluga + '\n' +
      'Termin: ' + DANI[dt.getDay()] + ', ' + dt.getDate() + '. ' + MJ[dt.getMonth()] + ' u ' + STANJE.vrijeme + '\n' +
      'Ime: ' + (ime.value.trim() || '[ime i prezime]') + '\n' +
      'Telefon: ' + (tel.value.trim() || '[telefon]');
  }
  function osvjezi() {
    $('#k1').classList.toggle('gotov', !!STANJE.usluga);
    $('#k2').classList.toggle('gotov', !!STANJE.dan);
    $('#k3').classList.toggle('gotov', !!STANJE.vrijeme);
    $('#k4').classList.toggle('gotov', ime.value.trim().length > 2 && tel.value.replace(/\D/g, '').length >= 6);
    var spremno = STANJE.usluga && STANJE.dan && STANJE.vrijeme && ime.value.trim().length > 2 && tel.value.replace(/\D/g, '').length >= 6;
    if (STANJE.usluga && STANJE.dan && STANJE.vrijeme) saz.textContent = poruka();
    else saz.textContent = 'Izaberite uslugu, dan i vrijeme.';
    pos.setAttribute('aria-disabled', spremno ? 'false' : 'true');
    pot.textContent = '';
  }
  ime.addEventListener('input', osvjezi); tel.addEventListener('input', osvjezi);
  pos.addEventListener('click', function (e) {
    if (pos.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
    var p = poruka();
    if (navigator.clipboard) navigator.clipboard.writeText(p).catch(function () {});
    pot.textContent = 'Poruka je kopirana. U WhatsAppu je zalijepite i pošaljite.';
  });
  $('#forma').addEventListener('submit', function (e) { e.preventDefault(); });
})();
