/* Apartments Ajla, skica sajta (Hunar). Bez biblioteka: luk, kalendar, galerija, jezik. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const pokret = root.classList.contains('pokret');
  const BROJ = '38766292357';
  let jezik = 'bs';
  try { jezik = localStorage.getItem('ajla-jezik') || 'bs'; } catch (e) {}

  /* ---------- zaglavlje, traka ---------- */
  const zag = $('#zaglavlje'), traka = $('#traka-mob');
  let zadnji = 0, cekaZag = false;
  function zaglavlje() {
    cekaZag = false;
    const y = scrollY;
    zag.classList.toggle('puno', y > 24);
    zag.classList.toggle('sakriveno', y > 520 && y > zadnji + 6 && !zag.contains(document.activeElement));
    if (y < zadnji - 6 || y < 520) zag.classList.remove('sakriveno');
    zadnji = y;
    traka.classList.toggle('vidljiva', y > innerHeight * 0.9);
  }
  addEventListener('scroll', () => { if (!cekaZag) { cekaZag = true; requestAnimationFrame(zaglavlje); } }, { passive: true });
  zaglavlje();

  const rez = $('#rezervacija');
  if (rez && 'IntersectionObserver' in window) new IntersectionObserver((es) => { traka.classList.toggle('skrivena', es[0].isIntersecting && es[0].intersectionRatio > .25); }, { threshold: [0, .25, .5] }).observe(rez);

  /* ---------- ulazak kroz luk ---------- */
  const ulaz = $('.ulaz'), tok = $('#ulazTok'), luk = $('#luk'), tekst = $('#ulazTekst'), natpis = $('#ulazNatpis');
  const mjesto = $('.luk-mjesto');
  let geo = null, cekaLuk = false;
  const ez = (t) => 1 - Math.pow(1 - t, 3);
  const k = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  function izmjeri() {
    if (!pokret) return;
    const ir = tok.getBoundingClientRect(), r = mjesto.getBoundingClientRect();
    const W = tok.clientWidth, H = tok.clientHeight;
    geo = { t: r.top - ir.top, l: r.left - ir.left, r: W - (r.right - ir.left), b: H - (r.bottom - ir.top), rad: r.width / 2 };
  }
  function luka() {
    cekaLuk = false;
    if (!pokret || !geo) return;
    const dist = ulaz.offsetHeight - innerHeight;
    const p = k(-ulaz.getBoundingClientRect().top, 0, dist);
    const e = ez(k(p, 0, .72));
    const n = 1 - e;
    luk.style.setProperty('--klip',
      `inset(${(geo.t * n).toFixed(1)}px ${(geo.r * n).toFixed(1)}px ${(geo.b * n).toFixed(1)}px ${(geo.l * n).toFixed(1)}px round ${(geo.rad * n).toFixed(1)}px ${(geo.rad * n).toFixed(1)}px ${(14 * n).toFixed(1)}px ${(14 * n).toFixed(1)}px)`);
    luk.style.setProperty('--zum', (1 + .16 * n).toFixed(3));
    luk.style.setProperty('--sjena', k(p, .55, .9).toFixed(3));
    const t = k(p, 0, .34);
    tekst.style.opacity = (1 - t).toFixed(3);
    tekst.style.transform = `translate3d(0,${(-t * 48).toFixed(1)}px,0)`;
    tekst.style.pointerEvents = t > .6 ? 'none' : '';
    natpis.style.setProperty('--natpis', k(p, .62, .92).toFixed(3));
  }
  if (pokret && ulaz) {
    izmjeri(); luka();
    addEventListener('scroll', () => { if (!cekaLuk) { cekaLuk = true; requestAnimationFrame(luka); } }, { passive: true });
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { izmjeri(); luka(); }, 120); });
    addEventListener('load', () => { izmjeri(); luka(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { izmjeri(); luka(); });
  }

  /* ---------- otkrivanje ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vidi'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 }) : null;
  $$('[data-o]').forEach((el) => io ? io.observe(el) : el.classList.add('vidi'));
  const trake = $('#trake'), broj = $('#brojOcjena');
  if (trake) {
    const o2 = io && new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        trake.classList.add('vidi'); o2.disconnect();
        if (pokret) {
          const t0 = performance.now(), cilj = 9.7;
          (function korak(t) {
            const p = Math.min(1, (t - t0) / 1400), v = cilj * ez(p);
            broj.textContent = v.toFixed(1).replace('.', ',');
            if (p < 1) requestAnimationFrame(korak);
          })(t0);
        }
      });
    }, { threshold: .4 });
    o2 ? o2.observe(trake) : trake.classList.add('vidi');
  }

  /* ---------- apartmani: pregled prostorija ---------- */
  const D = './demo-apartments-ajla/';
  const grupe = {
    soba: [
      ['soba-siva', 'Soba sa bračnim krevetom i krevetom na sprat', 'Bedroom with a double bed and a bunk bed', 1024, 461],
      ['soba-drvo', 'Krevet na sprat uz bračni krevet', 'Bunk bed next to the double bed', 1024, 683],
      ['soba-zlatna', 'Soba sa zlatnim zidnim ukrasom', 'Bedroom with a golden wall decoration', 996, 747],
      ['soba-plava', 'Soba sa plavom posteljinom', 'Bedroom with blue bedding', 1024, 768],
      ['krevet-siva', 'Bračni krevet sa sivom posteljinom', 'Double bed with grey bedding', 1024, 683]
    ],
    kuhinja: [
      ['kuhinja-kamen', 'Trpezarija uz kameni zid i TV', 'Dining corner by the stone wall with a TV', 1024, 768],
      ['kuhinja-kutak', 'Kuhinjski kutak sa pločama', 'Kitchenette with hobs', 576, 768]
    ],
    terasa: [
      ['terasa-cvijece', 'Terasa sa cvijećem', 'Terrace with flowers', 1024, 683],
      ['terasa-sto', 'Sto i stolice na terasi', 'Table and chairs on the terrace', 1024, 683],
      ['balkon', 'Balkon sa saksijama', 'Balcony with flower pots', 1024, 683]
    ]
  };
  const pr = $('#pregledSlika'), prN = $('#pregledNatpis'), sl = $('#slicice');
  let grupa = 'soba', idx = 0;
  function prikaz(nova) {
    if (nova) { grupa = nova; idx = 0; }
    const g = grupe[grupa], f = g[idx];
    const stara = $('img', pr);
    const n = new Image();
    n.src = D + f[0] + '.webp'; n.width = f[3]; n.height = f[4];
    n.alt = jezik === 'en' ? f[2] : f[1];
    n.dataset.bs = f[1]; n.dataset.enAlt = f[2];
    n.decoding = 'async';
    if (stara && pokret) { stara.classList.add('stari'); setTimeout(() => stara.remove(), 520); pr.append(n); n.style.opacity = 0; requestAnimationFrame(() => requestAnimationFrame(() => n.style.opacity = 1)); }
    else { pr.replaceChildren(n); }
    prN.textContent = `${idx + 1} / ${g.length}`;
    sl.replaceChildren(...g.map((x, i) => {
      const b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', jezik === 'en' ? x[2] : x[1]);
      if (i === idx) b.setAttribute('aria-current', 'true');
      const im = new Image(); im.src = D + x[0] + '-s.webp'; im.alt = ''; im.loading = 'lazy'; im.width = 76; im.height = 76;
      b.append(im); b.addEventListener('click', () => { idx = i; prikaz(); });
      return b;
    }));
    $$('.grupe button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.grupa === grupa)));
  }
  $$('.grupe button').forEach((b) => b.addEventListener('click', () => prikaz(b.dataset.grupa)));
  pr.addEventListener('click', () => { const g = grupe[grupa]; idx = (idx + 1) % g.length; prikaz(); });
  pr.style.cursor = 'pointer';
  prikaz();

  /* ---------- kalendar ---------- */
  const danas = new Date(); danas.setHours(0, 0, 0, 0);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dodaj = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 100; };
  const zauzet = (d, apt) => {
    if (d < danas) return false;
    const blok = Math.floor((d - new Date(2026, 0, 1)) / 864e5 / 4);
    return hash(`${apt}:${blok}`) < 34;
  };
  let mj = new Date(danas.getFullYear(), danas.getMonth(), 1), apt = '1', od = null, do_ = null, gosti = 2;
  const mjesec = $('#kalMjesec'), mreza = $('#kalMreza'), dani = $('#kalDani'), nazad = $('#kalNazad'), naprijed = $('#kalNaprijed');
  const IMENA = {
    bs: { mj: ['januar','februar','mart','april','maj','juni','juli','august','septembar','oktobar','novembar','decembar'],
          gen: ['januara','februara','marta','aprila','maja','juna','jula','augusta','septembra','oktobra','novembra','decembra'],
          kr: ['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'],
          dan: ['nedjelja','ponedjeljak','utorak','srijeda','četvrtak','petak','subota'], dk: ['Ned','Pon','Uto','Sri','Čet','Pet','Sub'] },
    en: { mj: ['January','February','March','April','May','June','July','August','September','October','November','December'],
          gen: ['January','February','March','April','May','June','July','August','September','October','November','December'],
          kr: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
          dan: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], dk: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] }
  };
  const L = () => IMENA[jezik === 'en' ? 'en' : 'bs'];
  // o: { w: dan u sedmici, m: 'long'|'short', y: godina }
  const fmt = (d, o) => {
    const l = L(), en = jezik === 'en';
    if (o.mm) return `${l.mj[d.getMonth()]} ${d.getFullYear()}`;
    const mn = o.m === 'short' ? l.kr[d.getMonth()] : l.gen[d.getMonth()];
    let t = en ? `${d.getDate()} ${mn}` : `${d.getDate()}. ${mn}`;
    if (o.y) t += ` ${d.getFullYear()}`;
    if (o.w) t = `${l.dan[d.getDay()]}, ${t}`;
    return t;
  };

  function nacrtaj() {
    mjesec.textContent = fmt(mj, { mm: 1 });
    dani.replaceChildren(...[1, 2, 3, 4, 5, 6, 0].map((i) => { const s = document.createElement('span'); s.textContent = L().dk[i]; return s; }));
    const prvi = new Date(mj), pad = (prvi.getDay() + 6) % 7, n = new Date(mj.getFullYear(), mj.getMonth() + 1, 0).getDate();
    const els = [];
    for (let i = 0; i < pad; i++) els.push(document.createElement('span'));
    for (let i = 1; i <= n; i++) {
      const d = new Date(mj.getFullYear(), mj.getMonth(), i);
      const b = document.createElement('button'); b.type = 'button'; b.textContent = i;
      const prosl = d < danas, zau = !prosl && zauzet(d, apt);
      b.className = 'dan ' + (prosl ? 'proslo' : zau ? 'zauzet' : 'slobodan');
      if (+d === +danas) b.classList.add('danas');
      b.disabled = prosl || zau;
      b.setAttribute('aria-label', fmt(d, { w: 1 }) + (zau ? (jezik === 'en' ? ', taken' : ', zauzeto') : ''));
      if (od && +d === +od) { b.classList.add('pocetak'); if (do_) b.classList.add('ima-kraj'); else b.classList.add('sam'); }
      if (od && do_ && d > od && d < do_) b.classList.add('u-rasponu');
      if (do_ && +d === +do_) b.classList.add('kraj-l');
      b.addEventListener('click', () => izaberi(d));
      els.push(b);
    }
    mreza.replaceChildren(...els);
    const pocetni = new Date(danas.getFullYear(), danas.getMonth(), 1);
    nazad.disabled = +mj <= +pocetni;
    naprijed.disabled = +mj >= +new Date(danas.getFullYear(), danas.getMonth() + 11, 1);
    sazetak();
  }
  function slobodno(a, b) { for (let d = new Date(a); d < b; d = dodaj(d, 1)) if (zauzet(d, apt)) return false; return true; }
  function izaberi(d) {
    if (!od || do_ || d <= od) { od = d; do_ = null; }
    else if (slobodno(od, d)) { do_ = d; }
    else { od = d; do_ = null; }
    nacrtaj();
  }
  function sazetak() {
    const el = $('#sazetak'), en = jezik === 'en';
    const aptN = (en ? 'Apartment ' : 'Apartman ') + apt;
    let t;
    if (od && do_) {
      const noci = Math.round((do_ - od) / 864e5);
      t = en ? `<b>${aptN}</b>, ${fmt(od, { m: 'short' })} to ${fmt(do_, { m: 'short', y: 1 })}: <b>${noci} ${noci === 1 ? 'night' : 'nights'}</b>`
             : `<b>${aptN}</b>, ${fmt(od, { m: 'short' })} do ${fmt(do_, { m: 'short', y: 1 })}: <b>${noci} ${noci === 1 ? 'noć' : noci < 5 ? 'noći' : 'noći'}</b>`;
    } else if (od) {
      t = en ? `<b>${aptN}</b>, arrival ${fmt(od, { })}. Now pick the departure day.` : `<b>${aptN}</b>, dolazak ${fmt(od, { })}. Sada izaberite dan odlaska.`;
    } else {
      t = en ? `<b>${aptN}</b>. Choose your arrival day in the calendar.` : `<b>${aptN}</b>. Izaberite dan dolaska u kalendaru.`;
    }
    el.innerHTML = t;
    poruka();
  }
  function poruka() {
    const en = jezik === 'en', ime = ($('#ime').value || '').trim();
    const aptN = (en ? 'Apartment ' : 'Apartman ') + apt;
    const g = en ? `${gosti} ${gosti === 1 ? 'guest' : 'guests'}` : `${gosti} ${gosti === 1 ? 'gost' : gosti < 5 ? 'gosta' : 'gostiju'}`;
    let m = en ? 'Hello, I would like to ask about ' : 'Dobar dan, zanima me ';
    m += aptN;
    if (od && do_) m += en ? ` from ${fmt(od, { y: 1 })} to ${fmt(do_, { y: 1 })}` : ` od ${fmt(od, { y: 1 })} do ${fmt(do_, { y: 1 })}`;
    m += `, ${g}.`;
    m += en ? ' Is it free and what is the price per night?' : ' Da li je slobodno i kolika je cijena po noći?';
    if (ime) m += ` ${ime}`;
    $('#posalji').href = `https://wa.me/${BROJ}?text=${encodeURIComponent(m)}`;
  }
  nazad.addEventListener('click', () => { mj = new Date(mj.getFullYear(), mj.getMonth() - 1, 1); nacrtaj(); });
  naprijed.addEventListener('click', () => { mj = new Date(mj.getFullYear(), mj.getMonth() + 1, 1); nacrtaj(); });
  $$('input[name=apt]').forEach((r) => r.addEventListener('change', () => {
    apt = r.value;
    if (od && do_ && !slobodno(od, do_)) { od = do_ = null; }
    else if (od && zauzet(od, apt)) { od = do_ = null; }
    nacrtaj();
  }));
  $('#gostiManje').addEventListener('click', () => { gosti = Math.max(1, gosti - 1); $('#gostiBroj').textContent = gosti; poruka(); });
  $('#gostiVise').addEventListener('click', () => { gosti = Math.min(4, gosti + 1); $('#gostiBroj').textContent = gosti; poruka(); });
  $('#ime').addEventListener('input', poruka);
  $('#upit').addEventListener('submit', (e) => e.preventDefault());
  nacrtaj();

  /* ---------- lightbox ---------- */
  const lb = $('#lb'), lbS = $('#lbSlika'), lbB = $('#lbBr');
  let lista = [], li = 0;
  const slikeSvih = () => $$('img[data-lb]');
  function lbPrikazi(i) {
    li = (i + lista.length) % lista.length;
    const im = lista[li];
    lbS.src = im.currentSrc || im.src; lbS.alt = im.alt;
    lbB.textContent = `${li + 1} / ${lista.length}`;
  }
  document.addEventListener('click', (e) => {
    const im = e.target.closest('img[data-lb]');
    if (!im || !lb.showModal) return;
    lista = slikeSvih(); lbPrikazi(lista.indexOf(im)); lb.showModal();
  });
  $('#lbZatvori').addEventListener('click', () => lb.close());
  $('#lbNazad').addEventListener('click', () => lbPrikazi(li - 1));
  $('#lbNaprijed').addEventListener('click', () => lbPrikazi(li + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-okvir')) lb.close(); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') lbPrikazi(li - 1); if (e.key === 'ArrowRight') lbPrikazi(li + 1); });
  let tx = null;
  lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) lbPrikazi(li + (dx < 0 ? 1 : -1)); tx = null; });

  /* ---------- jezik ---------- */
  function primijeni() {
    const en = jezik === 'en';
    root.lang = en ? 'en' : 'bs';
    $('#jezik').textContent = en ? 'BS' : 'EN';
    $$('[data-en]').forEach((el) => {
      if (el.dataset.bs === undefined) el.dataset.bs = el.textContent;
      el.textContent = en ? el.dataset.en : el.dataset.bs;
    });
    $$('[data-en-aria]').forEach((el) => {
      if (el.dataset.bsAria === undefined) el.dataset.bsAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', en ? el.dataset.enAria : el.dataset.bsAria);
    });
    $$('[data-en-alt]').forEach((el) => {
      if (el.dataset.bsAlt === undefined) el.dataset.bsAlt = el.getAttribute('alt') || '';
      el.setAttribute('alt', en ? el.dataset.enAlt : el.dataset.bsAlt);
    });
    $$('[data-en-ph]').forEach((el) => { if (el.dataset.bsPh === undefined) el.dataset.bsPh = el.getAttribute('placeholder') || 'Ime i prezime'; el.setAttribute('placeholder', en ? el.dataset.enPh : el.dataset.bsPh); });
    $('#brojOcjena').textContent = '9,7';
    prikaz(); nacrtaj();
  }
  $('#jezik').addEventListener('click', () => {
    jezik = jezik === 'en' ? 'bs' : 'en';
    try { localStorage.setItem('ajla-jezik', jezik); } catch (e) {}
    primijeni();
  });
  if (jezik === 'en') primijeni(); else $$('[data-en-ph]').forEach((el) => el.setAttribute('placeholder', 'Ime i prezime'));
})();
