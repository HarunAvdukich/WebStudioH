// Filter ponude, bez uvoza, da ga provjeri i tests/emporium.test.mjs.
// c = najviša cijena (null znači bez granice), od = najniža. m i md: kvadratura od i do. e: Emporium ID.
export const POCETNI_FILTER = { v: 'sve', a: 'prodaja', c: null, od: 0, m: 0, md: 0, s: 0, q: '', e: '', g: '', r: 'novo' }
const bez = (t) => t.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export function filtriraj(k, f) {
  f = { ...POCETNI_FILTER, ...f }
  // Riječ bez zadnjeg samoglasnika, da "Kolobara" nađe i "u Kolobari".
  const rijeci = bez(f.q).split(/\s+/).filter(Boolean).map((r) => (r.length > 4 ? r.replace(/[aeiou]$/, '') : r)), e = bez(f.e).replace(/\s+/g, '')
  const l = k.filter((x) => x.a === f.a && (f.v === 'sve' || x.v === f.v) && (!f.c || (x.c && x.c <= f.c)) && (!f.od || (x.c && x.c >= f.od)) &&
    (!f.m || x.m >= f.m) && (!f.md || (x.m && x.m <= f.md)) && (!f.s || x.s >= f.s) && (!f.g || x.g === f.g) &&
    (!e || bez(x.e || '').startsWith(e) || String(x.id) === e) &&
    (!rijeci.length || rijeci.every((r) => bez(`${x.n} ${x.e}`).includes(r))))
  const po = { jeftino: (a, b) => (a.c || 1e9) - (b.c || 1e9), skupo: (a, b) => (b.c || 0) - (a.c || 0), veliko: (a, b) => (b.m || 0) - (a.m || 0) }[f.r]
  return po ? l.sort(po) : l
}

// Filter u adresi stranice, da se link može poslati: ?v=stan&do=150000&s=2. Podrazumijevano se ne piše.
const URL_IME = { v: 'v', a: 'a', c: 'do', od: 'od', m: 'm', md: 'mdo', s: 's', q: 'q', e: 'id', g: 'g', r: 'r' }
const BROJ = new Set(['c', 'od', 'm', 'md', 's'])
export function izUrla(search) {
  const p = new URLSearchParams(search), f = { ...POCETNI_FILTER }
  for (const [k, u] of Object.entries(URL_IME)) {
    const v = p.get(u)
    if (v === null || v === '') continue
    if (BROJ.has(k)) { const n = parseInt(v, 10); if (n > 0) f[k] = n } else f[k] = v
  }
  if (!['prodaja', 'najam'].includes(f.a)) f.a = 'prodaja'
  if (!['sve', 'stan', 'kuca', 'zemljiste', 'poslovni', 'garaza'].includes(f.v)) f.v = 'sve'
  if (!['novo', 'jeftino', 'skupo', 'veliko'].includes(f.r)) f.r = 'novo'
  return f
}
export function uUrl(f) {
  const p = new URLSearchParams()
  for (const [k, u] of Object.entries(URL_IME)) if (f[k] && f[k] !== POCETNI_FILTER[k]) p.set(u, f[k])
  const s = p.toString()
  return s ? `?${s}` : ''
}

// Brojčanik u ponudi: klizač ide sitno, a Jeftinije i Skuplje na okrugle iznose.
export const GRANICE = {
  prodaja: { max: 500000, korak: 5000, stope: [5000, 10000, 20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 100000, 120000, 140000, 160000, 180000, 200000, 250000, 300000, 350000, 400000, 450000, 500000] },
  najam: { max: 3000, korak: 50, stope: [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1500, 2000, 2500, 3000] },
}
// Sljedeći iznos u smjeru p. undefined: dalje se ne može. null: bez granice.
export function korak(a, c, p) {
  const l = GRANICE[a].stope
  if (p > 0) return c === null ? undefined : l.find((q) => q > c) ?? null
  return c === null ? l[l.length - 1] : l.findLast ? l.findLast((q) => q < c) : [...l].reverse().find((q) => q < c)
}
// Cijena iz prvog ekrana kao granica u ponudi: naviše na 5.000, a preko 500.000 bez granice.
export const zaokruzi = (c) => { const z = Math.ceil(c / 5000) * 5000; return z > GRANICE.prodaja.max ? null : z }

// "Šta mogu za taj novac?" Od svake vrste ona koja je najbliža iznosu, a ne prelazi ga.
// Ako takve nema, najjeftinija te vrste, označena sa od: 1.
export function zaTajNovac(k, rez, f) {
  if (f.v !== 'sve' || !f.c) return []
  const uze = f.m || f.s || f.q || f.g
  return (f.a === 'najam' ? ['stan', 'poslovni'] : ['kuca', 'stan', 'zemljiste']).map((v) => {
    const x = rez.filter((y) => y.v === v).reduce((n, y) => (!n || y.c > n.c ? y : n), null)
    if (x) return { x }
    const od = !uze && k.filter((y) => y.a === f.a && y.v === v && y.c).reduce((n, y) => (!n || y.c < n.c ? y : n), null)
    return od ? { x: od, od: 1 } : null
  }).filter(Boolean)
}
