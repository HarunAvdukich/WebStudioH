/* Royal apartmani, skica sajta (Hunar). Bez biblioteka. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BROJ = '38765456456';
  var IMG = './demo-royal-apartmani/';

  var lang = 'bs';
  try { if (localStorage.getItem('royal-jezik') === 'en') lang = 'en'; } catch (e) {}

  var T = {
    bs: {
      mj: ['januar','februar','mart','april','maj','juni','juli','august','septembar','oktobar','novembar','decembar'],
      mjk: ['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'],
      dani: ['Po','Ut','Sr','Če','Pe','Su','Ne'],
      izaberi: 'Izaberite dan dolaska.',
      odlazak: function (d) { return 'Dolazak ' + d + '. Izaberite dan odlaska.'; },
      raspon: function (a, b, n) { return 'Od ' + a + ' do ' + b + ': ' + n + (n === 1 ? ' noć' : (n < 5 ? ' noći' : ' noći')); },
      cijena: 'Cijena po noći',
      kopirano: 'Poruka je kopirana. Zalijepite je u Viber.',
      treba: 'Prvo izaberite dane na kalendaru.',
      poruka: function (soba, a, b, n, g, ime) {
        return 'Pozdrav' + (ime ? ', ja sam ' + ime : '') + '. Zanima me apartman "' + soba + '" od ' + a + ' do ' + b + ' (' + n + (n === 1 ? ' noć' : ' noći') + '), ' + g + (g === 1 ? ' gost' : ' gosta') + '. Možete li mi javiti cijenu i potvrditi slobodne dane? Hvala.';
      },
      br: function (i, n) { return i + ' od ' + n; },
      pr: 'Prethodni mjesec', sl: 'Sljedeći mjesec',
      sobe: {
        tirkiz: { ime: 'Tirkiz', opis: 'Mirne tirkizne boje uz svijetle zidove i drvo. Bračni krevet ili dva odvojena, a kutna sofa za čitanje ili doručak.', cap: 'Tirkiz: bračni krevet i kutna sofa', alt: 'Soba sa tirkiznim krevetom i kutnom sofom',
          spec: [['Ležajevi', 'Bračni krevet ili dva odvojena, uz sofu'], ['Kupatilo', 'Tuš kabina, fen'], ['Površina', '[M²]'], ['Gostiju', '[BROJ]']] },
        bordo: { ime: 'Bordo', opis: 'Duboka bordo boja i topli tonovi. Soba sa visokim stropom i potkrovljem, a kupatilo u crvenim pločicama.', cap: 'Bordo: tamnocrveni krevet, topla svjetla', alt: 'Soba sa bordo krevetom',
          spec: [['Ležajevi', 'Bračni krevet, ili jednokrevetni'], ['Kupatilo', 'Crvene pločice, tuš kabina, fen'], ['Površina', '[M²]'], ['Gostiju', '[BROJ]']] },
        taupe: { ime: 'Taupe', opis: 'Smirena smeđesiva paleta za one koji vole neutralno. Prostran boravak sa sofom i ormarom, sa dosta svjetla.', cap: 'Taupe: smeđesiva soba sa sofom', alt: 'Soba u taupe tonovima',
          spec: [['Ležajevi', 'Bračni krevet, sofa u boravku'], ['Kupatilo', 'Tuš kabina, fen'], ['Površina', '[M²]'], ['Gostiju', '[BROJ]']] },
        grafit: { ime: 'Grafit', opis: 'Tamni, ozbiljniji ton: grafit uz bijelu posteljinu i drvo. Dobra za poslovni boravak i duži ostanak.', cap: 'Grafit: tamna soba, bijela posteljina', alt: 'Soba u grafit tonovima',
          spec: [['Ležajevi', 'Bračni krevet'], ['Kupatilo', 'Crne pločice, tuš kabina, fen'], ['Površina', '[M²]'], ['Gostiju', '[BROJ]']] }
      },
      krugovi: 'Udaljenost od apartmana: restoran My Way 400 metara, kafić Argentina 850 metara, centar grada 2,8 kilometara, tvrđava Kastel 3,4 kilometra, aerodrom 20 kilometara.',
      jezikPrijedlog: 'English'
    },
    en: {
      mj: ['January','February','March','April','May','June','July','August','September','October','November','December'],
      mjk: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      dani: ['Mo','Tu','We','Th','Fr','Sa','Su'],
      izaberi: 'Pick your arrival day.',
      odlazak: function (d) { return 'Arriving ' + d + '. Pick your departure day.'; },
      raspon: function (a, b, n) { return a + ' to ' + b + ': ' + n + (n === 1 ? ' night' : ' nights'); },
      cijena: 'Price per night',
      kopirano: 'Message copied. Paste it into Viber.',
      treba: 'Pick your days on the calendar first.',
      poruka: function (soba, a, b, n, g, ime) {
        return 'Hello' + (ime ? ', this is ' + ime : '') + '. I am interested in the "' + soba + '" apartment from ' + a + ' to ' + b + ' (' + n + (n === 1 ? ' night' : ' nights') + '), ' + g + (g === 1 ? ' guest' : ' guests') + '. Could you tell me the price and confirm the dates are free? Thank you.';
      },
      br: function (i, n) { return i + ' of ' + n; },
      pr: 'Previous month', sl: 'Next month',
      sobe: {
        tirkiz: { ime: 'Teal', opis: 'Calm teal against light walls and wood. A double bed or two single beds, and a corner sofa for reading or breakfast.', cap: 'Teal: double bed with a corner sofa', alt: 'Room with a teal bed and a corner sofa',
          spec: [['Beds', 'Double bed or two singles, plus a sofa'], ['Bathroom', 'Shower, hairdryer'], ['Size', '[M²]'], ['Guests', '[NUMBER]']] },
        bordo: { ime: 'Burgundy', opis: 'Deep burgundy and warm tones. A room with a high ceiling and a loft, and a bathroom in red tiles.', cap: 'Burgundy: dark red bed, warm light', alt: 'Room with a burgundy bed',
          spec: [['Beds', 'Double bed, or single beds'], ['Bathroom', 'Red tiles, shower, hairdryer'], ['Size', '[M²]'], ['Guests', '[NUMBER]']] },
        taupe: { ime: 'Taupe', opis: 'A quiet brownish-grey palette for those who prefer neutral. A roomy living area with a sofa and wardrobe, full of light.', cap: 'Taupe: grey-brown room with a sofa', alt: 'Room in taupe tones',
          spec: [['Beds', 'Double bed, sofa in the living area'], ['Bathroom', 'Shower, hairdryer'], ['Size', '[M²]'], ['Guests', '[NUMBER]']] },
        grafit: { ime: 'Graphite', opis: 'A darker, more serious tone: graphite with white linen and wood. Good for business trips and longer stays.', cap: 'Graphite: dark room, white linen', alt: 'Room in graphite tones',
          spec: [['Beds', 'Double bed'], ['Bathroom', 'Black tiles, shower, hairdryer'], ['Size', '[M²]'], ['Guests', '[NUMBER]']] }
      },
      krugovi: 'Distance from the apartments: My Way restaurant 400 metres, Argentina cafe 850 metres, city centre 2.8 kilometres, Kastel fortress 3.4 kilometres, airport 20 kilometres.',
      jezikPrijedlog: 'Bosanski'
    }
  };
  function t() { return T[lang]; }

  /* fotografije po boji sobe */
  var SOBE = {
    tirkiz: { hero: 't-kreveti', slike: [
      ['t-siroko', 'Tirkizna soba, široki kadar'], ['t-ugao', 'Ugao sobe'], ['t-dva-kreveta', 'Dva odvojena kreveta'], ['t-potkrovlje', 'Potkrovlje'], ['t-kreveti', 'Bračni krevet i sofa']] },
    bordo: { hero: 'r-soba', slike: [
      ['r-visoko', 'Bordo soba'], ['r-krevet', 'Bordo krevet'], ['r-kupatilo', 'Kupatilo u crvenim pločicama'], ['r-potkrovlje', 'Potkrovlje'], ['r-jednokrevet', 'Jednokrevetni ležaj']] },
    taupe: { hero: 'm-soba', slike: [
      ['m-visoko', 'Taupe soba'], ['m-detalj', 'Detalj sobe'], ['m-ormar', 'Ormar'], ['m-centar', 'Soba'], ['m-boravak', 'Boravak']] },
    grafit: { hero: 'g-soba', slike: [
      ['g-visoko', 'Grafit soba'], ['g-lavanda', 'Lavanda na krevetu'], ['g-velika', 'Velika soba'], ['g-potkrovlje', 'Potkrovlje'], ['g-stol', 'Sto']] }
  };
  var REDOSLIJED = ['tirkiz', 'bordo', 'taupe', 'grafit'];
  var soba = 'tirkiz';

  /* ---------- zaglavlje ---------- */
  var zag = $('#zag');
  function onScroll() { zag.classList.toggle('skrol', window.scrollY > 8); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- toast ---------- */
  var toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  var toastT;
  function kazi(txt) {
    toast.textContent = txt; toast.classList.add('vidi');
    clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove('vidi'); }, 3600);
  }

  /* ---------- izbor sobe ---------- */
  var scena = $('#scena'), scenaSlika = $('#scena-slika'), scenaOpis = $('#scena-opis');
  var mozaik = $('#mozaik');

  function mozaikGradi() {
    mozaik.textContent = '';
    SOBE[soba].slike.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'foto s' + (i + 1); b.style.setProperty('--i', i);
      b.dataset.slika = p[0]; b.dataset.alt = p[1];
      var im = document.createElement('img');
      im.src = IMG + p[0] + '-s.webp'; im.alt = p[1]; im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im); mozaik.appendChild(b);
    });
  }
  function sobaTekst() {
    var d = t().sobe[soba];
    $('#soba-ime').textContent = d.ime;
    $('#soba-opis').textContent = d.opis;
    var dl = $('#soba-spec'); dl.textContent = '';
    d.spec.forEach(function (r) {
      var w = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd');
      a.textContent = r[0]; b.textContent = r[1]; w.appendChild(a); w.appendChild(b); dl.appendChild(w);
    });
  }
  function heroPostavi(prva) {
    var d = t().sobe[soba], src = IMG + SOBE[soba].hero + '.webp';
    scenaOpis.textContent = d.cap;
    if (prva) { scenaSlika.alt = d.alt; if (scenaSlika.getAttribute('src') !== src) scenaSlika.src = src; return; }
    var nova = new Image();
    nova.className = 'scena-slika'; nova.alt = d.alt; nova.decoding = 'async';
    var stara = scenaSlika;
    nova.onload = function () {
      nova.style.zIndex = 1;
      scena.appendChild(nova);
      if (reduce || !nova.animate) { stara.remove(); }
      else {
        var an = nova.animate([{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' });
        an.onfinish = function () { stara.remove(); nova.style.zIndex = ''; };
      }
      nova.id = 'scena-slika'; stara.removeAttribute('id'); scenaSlika = nova;
    };
    nova.src = src;
  }
  function postavi(nova, opts) {
    opts = opts || {};
    var prva = !!opts.prva;
    if (!SOBE[nova]) return;
    var ista = nova === soba;
    soba = nova;
    html.setAttribute('data-soba', soba);
    $$('.kartica').forEach(function (k) { var on = k.dataset.soba === soba; k.setAttribute('aria-checked', on); k.tabIndex = on ? 0 : -1; });
    $$('.zamjena [role=tab]').forEach(function (k) { k.setAttribute('aria-selected', k.dataset.soba === soba); });
    if (!ista || prva) { sobaTekst(); mozaikGradi(); heroPostavi(prva); kalIscrtaj(); sazetak(); porukaPripremi(); }
  }

  $$('.kartica').forEach(function (k, i, sve) {
    k.addEventListener('click', function () { postavi(k.dataset.soba); });
    k.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return; e.preventDefault();
      var n = sve[(i + d + sve.length) % sve.length]; n.focus(); postavi(n.dataset.soba);
    });
  });
  $$('.zamjena [role=tab]').forEach(function (k) {
    k.addEventListener('click', function () { postavi(k.dataset.soba); });
  });

  /* ---------- kalendar (probni prikaz) ---------- */
  var danas = new Date(); danas.setHours(0, 0, 0, 0);
  var pocetak = new Date(danas.getFullYear(), danas.getMonth(), 1);
  var MAX_MJ = 8;           // koliko mjeseci unaprijed
  var prikaz = 0;           // pomak mjeseci
  var dolazak = null, odlazak = null;
  var zauzeto = {};         // soba -> { 'GGGG-MM-DD': true }

  function kljuc(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function rnd(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function zauzetoZa(s) {
    if (zauzeto[s]) return zauzeto[s];
    var r = rnd(REDOSLIJED.indexOf(s) * 7919 + 12345), m = {}, d = new Date(pocetak), kraj = new Date(pocetak.getFullYear(), pocetak.getMonth() + MAX_MJ + 2, 1);
    d.setDate(d.getDate() + Math.floor(r() * 5));
    while (d < kraj) {
      var duz = 2 + Math.floor(r() * 3);
      for (var i = 0; i < duz; i++) { m[kljuc(d)] = true; d.setDate(d.getDate() + 1); }
      d.setDate(d.getDate() + 3 + Math.floor(r() * 7));
    }
    zauzeto[s] = m; return m;
  }
  function slobodno(d, s) { return d >= danas && !zauzetoZa(s)[kljuc(d)]; }
  function noci(a, b) { return Math.round((b - a) / 864e5); }
  function rasponSlobodan(a, b, s) {
    for (var d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) { if (!slobodno(d, s)) return false; }
    return true;
  }
  function fmt(d) { return lang === 'en' ? t().mjk[d.getMonth()] + ' ' + d.getDate() : d.getDate() + '. ' + t().mjk[d.getMonth()]; }
  function fmtPun(d) { return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear() + '.'; }

  var kalM = $('#kal-mjeseci'), kalN = $('#kal-nazad'), kalP = $('#kal-naprijed');
  function kalIscrtaj() {
    kalM.textContent = '';
    for (var k = 0; k < 2; k++) {
      var prvi = new Date(pocetak.getFullYear(), pocetak.getMonth() + prikaz + k, 1);
      var box = document.createElement('div'); box.className = 'mjesec';
      var h = document.createElement('h3'); h.textContent = t().mj[prvi.getMonth()] + ' ' + prvi.getFullYear(); box.appendChild(h);
      var sed = document.createElement('div'); sed.className = 'sedmica'; sed.setAttribute('aria-hidden', 'true');
      t().dani.forEach(function (n) { var sp = document.createElement('span'); sp.textContent = n; sed.appendChild(sp); });
      box.appendChild(sed);
      var mr = document.createElement('div'); mr.className = 'dani-mreza';
      var pomak = (prvi.getDay() + 6) % 7;
      for (var e = 0; e < pomak; e++) { var pr = document.createElement('span'); pr.className = 'dan prazno'; mr.appendChild(pr); }
      var broj = new Date(prvi.getFullYear(), prvi.getMonth() + 1, 0).getDate();
      for (var n = 1; n <= broj; n++) {
        var dt = new Date(prvi.getFullYear(), prvi.getMonth(), n);
        var b = document.createElement('button'); b.type = 'button'; b.className = 'dan tab'; b.textContent = n;
        b.dataset.d = kljuc(dt);
        var slob = slobodno(dt, soba);
        b.disabled = !slob;
        b.setAttribute('aria-label', dt.getDate() + '. ' + t().mj[dt.getMonth()] + ' ' + dt.getFullYear() + (slob ? '' : (lang === 'en' ? ', unavailable' : ', zauzeto')));
        if (+dt === +danas) b.classList.add('danas');
        if (dolazak && +dt === +dolazak) b.classList.add('izbor', 'pocetak');
        if (odlazak && +dt === +odlazak) b.classList.add('izbor', 'kraj');
        if (dolazak && odlazak && dt > dolazak && dt < odlazak) b.classList.add('raspon');
        if (dolazak && odlazak && +dt === +dolazak) b.classList.add('raspon', 'pocetak');
        if (dolazak && odlazak && +dt === +odlazak) b.classList.add('raspon', 'kraj');
        mr.appendChild(b);
      }
      box.appendChild(mr); kalM.appendChild(box);
    }
    kalN.disabled = prikaz <= 0; kalP.disabled = prikaz >= MAX_MJ - 2;
    kalN.setAttribute('aria-label', t().pr); kalP.setAttribute('aria-label', t().sl);
  }
  kalM.addEventListener('click', function (e) {
    var b = e.target.closest('.dan'); if (!b || b.disabled || !b.dataset.d) return;
    var p = b.dataset.d.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (!dolazak || (dolazak && odlazak) || d <= dolazak) { dolazak = d; odlazak = null; }
    else if (!rasponSlobodan(dolazak, d, soba)) { dolazak = d; odlazak = null; }
    else { odlazak = d; }
    kalIscrtaj(); sazetak(); porukaPripremi();
  });
  kalN.addEventListener('click', function () { if (prikaz > 0) { prikaz--; kalIscrtaj(); } });
  kalP.addEventListener('click', function () { if (prikaz < MAX_MJ - 2) { prikaz++; kalIscrtaj(); } });

  /* ---------- upit ---------- */
  var gosti = 2, GOSTI_MAX = 6;
  var sazetakEl = $('#upit-sazetak'), gostiEl = $('#gosti'), imeEl = $('#ime');
  var vib = $('#posalji-viber'), wa = $('#posalji-wa');
  function sazetak() {
    var tx;
    if (!dolazak) tx = t().izaberi;
    else if (!odlazak) tx = t().odlazak(fmt(dolazak));
    else tx = t().raspon(fmt(dolazak), fmt(odlazak), noci(dolazak, odlazak));
    sazetakEl.textContent = tx;
    $('#upit-cijena').firstChild.textContent = t().cijena;
  }
  function poruka() {
    if (!dolazak || !odlazak) return '';
    return t().poruka(t().sobe[soba].ime, fmtPun(dolazak), fmtPun(odlazak), noci(dolazak, odlazak), gosti, imeEl.value.trim());
  }
  function porukaPripremi() {
    var ok = !!(dolazak && odlazak);
    vib.setAttribute('aria-disabled', ok ? 'false' : 'true'); wa.setAttribute('aria-disabled', ok ? 'false' : 'true');
    wa.href = 'https://wa.me/' + BROJ + (ok ? '?text=' + encodeURIComponent(poruka()) : '');
  }
  function treba(e) {
    e.preventDefault(); kazi(t().treba);
    sazetakEl.classList.remove('tresi'); void sazetakEl.offsetWidth; sazetakEl.classList.add('tresi');
  }
  wa.addEventListener('click', function (e) { if (wa.getAttribute('aria-disabled') === 'true') return treba(e); porukaPripremi(); });
  vib.addEventListener('click', function (e) {
    if (vib.getAttribute('aria-disabled') === 'true') return treba(e);
    var m = poruka();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(function () { kazi(t().kopirano); }, function () { kazi(m); });
    else kazi(m);
  });
  $('#gosti-manje').addEventListener('click', function () { gosti = Math.max(1, gosti - 1); gostiEl.textContent = gosti; porukaPripremi(); });
  $('#gosti-vise').addEventListener('click', function () { gosti = Math.min(GOSTI_MAX, gosti + 1); gostiEl.textContent = gosti; porukaPripremi(); });
  imeEl.addEventListener('input', porukaPripremi);
  $('#upit').addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---------- hodnik fotografija ---------- */
  var hod = $('#hodnik');
  function hodPomak(d) { hod.scrollBy({ left: d * Math.max(300, hod.clientWidth * 0.7), behavior: reduce ? 'auto' : 'smooth' }); }
  $('#hod-nazad').addEventListener('click', function () { hodPomak(-1); });
  $('#hod-naprijed').addEventListener('click', function () { hodPomak(1); });
  hod.addEventListener('keydown', function (e) {
    if (e.target !== hod) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); hodPomak(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); hodPomak(-1); }
  });
  var vuce = null, povukao = false;
  hod.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    vuce = { x: e.clientX, l: hod.scrollLeft }; povukao = false;
  });
  addEventListener('pointermove', function (e) {
    if (!vuce) return;
    var dx = e.clientX - vuce.x;
    if (Math.abs(dx) > 5) { povukao = true; hod.classList.add('vuce'); }
    if (povukao) hod.scrollLeft = vuce.l - dx;
  });
  addEventListener('pointerup', function () { if (vuce) { vuce = null; hod.classList.remove('vuce'); setTimeout(function () { povukao = false; }, 0); } });
  hod.addEventListener('click', function (e) { if (povukao) { e.stopPropagation(); e.preventDefault(); } }, true);

  /* ---------- lightbox ---------- */
  var lb = $('#lb'), lbSl = $('#lb-slika'), lbBr = $('#lb-br');
  var lbLista = [], lbI = 0, lbOkidac = null;
  function lbPrikazi() {
    var p = lbLista[lbI]; lbSl.src = IMG + p.slika + '.webp'; lbSl.alt = p.alt;
    lbBr.textContent = t().br(lbI + 1, lbLista.length);
    [1, -1].forEach(function (d) { var n = new Image(); n.src = IMG + lbLista[(lbI + d + lbLista.length) % lbLista.length].slika + '.webp'; });
  }
  function lbOtvori(lista, i, okidac) {
    lbLista = lista; lbI = i; lbOkidac = okidac;
    if (!lb.open) lb.showModal();
    lbPrikazi();
  }
  function lbKorak(d) { lbI = (lbI + d + lbLista.length) % lbLista.length; lbPrikazi(); }
  $('#lb-zatvori').addEventListener('click', function () { lb.close(); });
  $('#lb-nazad').addEventListener('click', function () { lbKorak(-1); });
  $('#lb-naprijed').addEventListener('click', function () { lbKorak(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-okvir')) lb.close(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') lbKorak(1);
    if (e.key === 'ArrowLeft') lbKorak(-1);
  });
  lb.addEventListener('close', function () { lbSl.removeAttribute('src'); if (lbOkidac) lbOkidac.focus(); });
  function lbIzGrupe(grupa, dugme) {
    var sve = $$('.foto', grupa);
    var lista = sve.map(function (b) { var im = $('img', b); return { slika: b.dataset.slika, alt: im ? im.alt : (b.dataset.alt || '') }; });
    lbOtvori(lista, sve.indexOf(dugme), dugme);
  }
  hod.addEventListener('click', function (e) { var b = e.target.closest('.foto'); if (b) lbIzGrupe(hod, b); });
  mozaik.addEventListener('click', function (e) { var b = e.target.closest('.foto'); if (b) lbIzGrupe(mozaik, b); });
  scena.addEventListener('click', function () {
    lbOtvori([{ slika: SOBE[soba].hero, alt: t().sobe[soba].alt }], 0, null);
  });
  scena.style.cursor = 'zoom-in';

  /* ---------- jezik ---------- */
  function jezikPrimijeni() {
    html.lang = lang === 'en' ? 'en' : 'bs';
    $$('[data-en]').forEach(function (el) {
      if (el.dataset.bs === undefined) el.dataset.bs = el.textContent;
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.bs;
    });
    $$('[data-en-aria]').forEach(function (el) {
      if (el.dataset.bsAria === undefined) el.dataset.bsAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.enAria : el.dataset.bsAria);
    });
    $$('[data-en-ph]').forEach(function (el) {
      if (el.dataset.bsPh === undefined) el.dataset.bsPh = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', lang === 'en' ? el.dataset.enPh : el.dataset.bsPh);
    });
    $$('[data-en-alt]').forEach(function (el) {
      if (el.dataset.bsAlt === undefined) el.dataset.bsAlt = el.getAttribute('alt') || '';
      el.setAttribute('alt', lang === 'en' ? el.dataset.enAlt : el.dataset.bsAlt);
    });
    var jb = $('#jezik'); jb.textContent = lang === 'en' ? 'BS' : 'EN';
    jb.setAttribute('aria-label', lang === 'en' ? 'Bosanski' : 'English'); jb.lang = lang === 'en' ? 'bs' : 'en';
    $('#krugovi-naslov').textContent = t().krugovi;
    document.title = lang === 'en' ? 'Royal apartmani | Stay in Banja Luka, book direct' : 'Royal apartmani | Smještaj u Banjaluci, rezervacija direktno';
    sobaTekst(); heroPostavi(true); kalIscrtaj(); sazetak(); porukaPripremi();
  }
  $('#jezik').addEventListener('click', function () {
    lang = lang === 'en' ? 'bs' : 'en';
    try { localStorage.setItem('royal-jezik', lang); } catch (e) {}
    jezikPrimijeni();
  });

  /* ---------- ulazni pokreti ispod prvog ekrana ---------- */
  function pokreti() {
    if (!html.classList.contains('pokret') || !('IntersectionObserver' in window)) return;
    var cilj = $$('.sobe-tekst, .dani-uvod, .dani-ploca, .kuca-glava, .lok-tekst, .krugovi, .ut-citati blockquote, .praktno h2, .pr-lista, .kon-tekst');
    var io = new IntersectionObserver(function (zapisi) {
      zapisi.forEach(function (z) { if (z.isIntersecting) { z.target.classList.add('vidljivo'); io.unobserve(z.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    cilj.forEach(function (el, i) {
      el.classList.add('pk'); el.style.setProperty('--d', String(i % 3));
      io.observe(el);
    });
  }

  /* ---------- start ---------- */
  var startSoba = (location.hash.match(/soba=(tirkiz|bordo|taupe|grafit)/) || [])[1];
  if (startSoba) soba = startSoba;
  postavi(soba, { prva: true });
  if (lang === 'en') jezikPrimijeni();
  pokreti();
})();
