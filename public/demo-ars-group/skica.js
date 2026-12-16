/* ARS Group: skica. Prikaz gorenja, kalkulator kvadrature i upit na WhatsApp. */
(function () {
  'use strict';
  var BROJ = '38762749549';
  var smanjeno = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Na vrh: logo, "Na vrh" i osvježavanje ---------- */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0);
  $$('a[href="#vrh"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: smanjeno ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Gorenje ---------- */
  var komora = $('[data-komora]');
  if (komora) {
    var GORIVA = {
      drvo:   { uzorak: 'drvo',   ukupno: 30, jedinica: 'sati', opis: 'Jedno loženje drvetom, bez dokladanja.', kap: 'S20U do 50 kg, S30U do 65 kg, S40U do 80 kg' },
      briket: { uzorak: 'briket', ukupno: 48, jedinica: 'sati', opis: 'Briket od piljevine ili treseta gori sporo i ravnomjerno.', kap: 'S20U do 60 kg, S30U do 80 kg, S40U do 100 kg' },
      pelet:  { uzorak: 'pelet',  ukupno: 48, jedinica: 'sati', opis: 'Pelet u istom kotlu, uz preklopnik zraka na univerzalnom modelu.', kap: 'S20U do 130 kg, S30U do 180 kg, S40U do 220 kg' },
      ugalj:  { uzorak: 'ugalj',  ukupno: 7,  jedinica: 'dana', opis: 'Ugalj drži najduže: cijela sedmica na jedno punjenje.', kap: 'S20U do 130 kg, S30U do 180 kg, S40U do 220 kg' }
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
  var NEJASNO = 'Pomozite mi da izaberem';
  var preMod = { naziv: 'Stropuva S20U', model: NEJASNO };
  if (skala && m2) {
    var izlaz = $('#m2-izlaz'), pModel = $('[data-pre-model]'), pTekst = $('[data-pre-tekst]'), pVeza = $('[data-pre-veza]');
    var s20 = $('.skala-s20', skala), s30 = $('.skala-s30', skala), s40 = $('.skala-s40', skala);
    var MIN = +m2.min, MAX = +m2.max;

    function izracun(v) {
      if (v < 100) return { naziv: 'Pozovite nas', model: NEJASNO,
        tekst: 'Za površine ispod 100 m² savjetujemo se prije izbora, jer univerzalni modeli S20U, S30U i S40U počinju od 100 m².' };
      if (v < 150) return { naziv: 'Stropuva S20U', model: 'S20U',
        tekst: 'Odgovara za kuće i objekte od 100 do 250 m². Ložište od 230 l, do 50 kg drva po loženju, a pelet i ugalj drže i do nekoliko dana.' };
      if (v <= 200) return { naziv: 'S20U ili S30U', model: NEJASNO,
        tekst: 'Oba modela odgovaraju. S30U ima veće ložište (295 l) i do 65 kg drva po loženju, a S20U je dovoljan za manju ili dobro izolovanu kuću.' };
      if (v <= 250) return { naziv: 'Stropuva S30U', model: 'S30U',
        tekst: 'Odgovara za kuće i objekte od 150 do 300 m². Ložište od 295 l i do 65 kg drva po loženju. S20U je ovdje na gornjoj granici, a S40U daje dodatnu rezervu.' };
      if (v <= 300) return { naziv: 'S30U ili S40U', model: NEJASNO,
        tekst: 'Oba modela odgovaraju. S40U ima veće ložište (320 l) i do 80 kg drva po loženju, pa se rjeđe loži. Izbor zavisi od izolacije kuće.' };
      if (v <= 400) return { naziv: 'Stropuva S40U', model: 'S40U',
        tekst: 'Odgovara za kuće i objekte od 200 do 400 m². Ložište od 320 l i do 80 kg drva po loženju.' };
      return { naziv: 'Pozovite nas', model: NEJASNO,
        tekst: 'Za površine preko 400 m² razgovaramo o većem kotlu ili o dva kotla.' };
    }
    function osvjezi() {
      var v = +m2.value, p = (v - MIN) / (MAX - MIN), r = izracun(v);
      skala.style.setProperty('--p', p.toFixed(4));
      izlaz.textContent = v;
      pModel.textContent = r.naziv; pTekst.textContent = r.tekst;
      s20.classList.toggle('je-aktivan', v >= 100 && v <= 250);
      s30.classList.toggle('je-aktivan', v >= 150 && v <= 300);
      s40.classList.toggle('je-aktivan', v >= 200 && v <= 400);
      pVeza.firstChild.textContent = r.naziv === 'Pozovite nas' ? 'Pošaljite upit ' : 'Pošaljite upit za ' + (r.model === NEJASNO ? 'oba modela ' : r.model + ' ');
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

  /* ---------- Godišnja potreba za gorivom ---------- */
  var ust = $('[data-ustede]');
  if (ust && m2) {
    var GOR = [{ k: 'drvo', h: 4.0 }, { k: 'briket', h: 4.7 }, { k: 'pelet', h: 4.8 }, { k: 'ugalj', h: 5.0 }];
    var izol = $('#u-izol'), um2 = $('#u-m2'), zbir = $('[data-u-zbir]', ust);
    var fmt = function (n, d) { return n.toLocaleString('de-DE', { maximumFractionDigits: d || 0 }); };
    var racun = function () {
      var kv = +um2.value, kwh = kv * +izol.value, najm = Infinity, naj = null;
      GOR.forEach(function (g) {
        var red = $('[data-u-red="' + g.k + '"]', ust), cij = +$('input', red).value || 0;
        var t = kwh / (0.85 * g.h) / 1000, trosak = t * cij;
        red.classList.remove('najpovoljnije');
        if (!(kv > 0)) { $('[data-u-t]', red).textContent = '–'; $('[data-u-km]', red).textContent = '–'; return; }
        $('[data-u-t]', red).textContent = fmt(t, 1) + ' t';
        $('[data-u-km]', red).textContent = cij ? fmt(Math.round(trosak / 10) * 10) + ' KM' : 'upišite cijenu';
        if (cij && trosak < najm) { najm = trosak; naj = red; }
      });
      if (!(kv > 0)) { zbir.textContent = 'Upišite površinu koju grijete.'; return; }
      if (naj) {
        naj.classList.add('najpovoljnije');
        zbir.textContent = 'Za ' + fmt(kv) + ' m² najpovoljnije uz ove cijene: ' + naj.getAttribute('data-naziv') + ', oko ' + fmt(Math.round(najm / 10) * 10) + ' KM za zimu.';
      } else { zbir.textContent = ''; }
    };
    // polje u tabeli i klizač iznad idu zajedno: što se promijeni na jednom, vidi se na drugom
    var usklada = false;
    um2.value = m2.value;
    m2.addEventListener('input', function () { if (!usklada) um2.value = m2.value; racun(); });
    um2.addEventListener('input', function () {
      var v = +um2.value;
      if (v >= +m2.min && v <= +m2.max) {
        usklada = true; m2.value = v; m2.dispatchEvent(new Event('input')); usklada = false;
      }
      racun();
    });
    izol.addEventListener('change', racun);
    $$('.u-cijena', ust).forEach(function (i) { i.addEventListener('input', racun); });
    racun();
  }

  var vid = $('.presjek-video');
  if (vid) {
    if (smanjeno || !('IntersectionObserver' in window)) { vid.controls = true; }
    else {
      new IntersectionObserver(function (zapisi) {
        zapisi.forEach(function (z) {
          if (z.isIntersecting) { var p = vid.play(); if (p && p.catch) p.catch(function () { vid.controls = true; }); }
          else vid.pause();
        });
      }, { threshold: 0.35 }).observe(vid);
    }
  }

  $$('[data-upit-kredit]').forEach(function (a) {
    a.addEventListener('click', function () { var k = $('#f-kredit'); if (k) k.checked = true; });
  });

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
      var poziv = e.submitter && e.submitter.getAttribute('data-nacin') === 'poziv';
      var tekst = (poziv ? 'Poštovanje, molim Vas da me nazovete. Zanima me kotao Stropuva' : 'Poštovanje, zanima me kotao Stropuva') + (mod.indexOf('S') === 0 ? ' ' + mod : '') + '.' +
        (kv ? ' Grijana površina oko ' + kv + ' m².' : '') + ' Gorivo: ' + g.toLowerCase() + '.' +
        (mod.indexOf('S') !== 0 ? ' Pomozite mi da izaberem model.' : '') +
        ($('#f-kredit').checked ? ' Zanima me kupovina na kredit (do 18 mjeseci bez kamate).' : '') +
        (ime ? ' Ime: ' + ime + '.' : '') + ' Telefon: ' + tel.value.trim() + '.';
      window.open('https://wa.me/' + BROJ + '?text=' + encodeURIComponent(tekst), '_blank', 'noopener');
    });
    tel.addEventListener('input', function () { tel.removeAttribute('aria-invalid'); greska.hidden = true; });
  }

  /* ---------- Pojavljivanje ---------- */
  if ('IntersectionObserver' in window && !smanjeno) {
    var CILJEVI = ['.gorenje-glava', '.model', '.kalkulator-glava', '.skala', '.razlozi-lijevo h2', '.razlozi-lista li', '.radionica-slika', '.galerija-lista li', '.kredit-tekst', '.kredit-partner', '.presjek-slika', '.presjek-tekst', '.ustede', '.utisci-lista li', '.radionica-tekst', '.koraci-mreza h2', '.koraci-lista li', '.pitanja-mreza h2', '.pitanja-lista', '.upit-tekst', '.forma'];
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
