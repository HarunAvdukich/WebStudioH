// Filter ponude, bez uvoza, da ga provjeri i tests/emporium.test.mjs.
export const POCETNI_FILTER = { v: 'sve', a: 'prodaja', c: null, m: 0, s: 0, q: '', g: '', r: 'novo' }
const bez = (t) => t.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export function filtriraj(k, f) {
  const rijeci = bez(f.q).split(/\s+/).filter(Boolean)
  const l = k.filter((x) => x.a === f.a && (f.v === 'sve' || x.v === f.v) && (!f.c || (x.c && x.c <= f.c)) &&
    (!f.m || x.m >= f.m) && (!f.s || x.s >= f.s) && (!f.g || x.g === f.g) &&
    (!rijeci.length || rijeci.every((r) => bez(`${x.n} ${x.e}`).includes(r))))
  const po = { jeftino: (a, b) => (a.c || 1e9) - (b.c || 1e9), skupo: (a, b) => (b.c || 0) - (a.c || 0), veliko: (a, b) => (b.m || 0) - (a.m || 0) }[f.r]
  return po ? l.sort(po) : l
}
