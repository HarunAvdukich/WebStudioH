// Filteri po odjelu. Vrijednosti dolaze iz adrese (?sir=215&vis=65&pr=17&sez=zimske),
// a broj uz svaku opciju se računa sa svim ostalim izabranim filterima (fasete).
import { SEZONE } from './podaci.js'

const AH = [['do-60', 'do 60 Ah', 0, 60], ['61-75', '61 do 75 Ah', 61, 75], ['76-90', '76 do 90 Ah', 76, 90], ['91', '91 Ah i više', 91, 999]]
export const ahGrupa = (ah) => AH.find(([, , od, do_]) => ah >= od && ah <= do_)?.[0]

export const FILTERI = {
  gume: [
    { k: 'sez', n: 'Sezona', v: (a) => a.g.sez, lab: (v) => SEZONE[v]?.n, tip: 'dugmad', red: ['zimske', 'ljetne', 'cjelogodisnje'] },
    { k: 'sir', n: 'Širina', v: (a) => a.g.sir, tip: 'izbor', jed: 'mm' },
    { k: 'vis', n: 'Visina', v: (a) => a.g.vis, tip: 'izbor', jed: '%' },
    { k: 'pr', n: 'Promjer', v: (a) => a.g.pr, lab: (v) => 'R' + v, tip: 'izbor' },
    { k: 'br', n: 'Brend', v: (a) => a.g.br, tip: 'lista' },
    { k: 'vr', n: 'Izvedba', v: (a) => [a.g.xl && 'xl', a.g.suv && 'suv', a.g.c && 'kombi', a.g.rf && 'runflat'].filter(Boolean), lab: (v) => ({ xl: 'Ojačane (XL)', suv: 'SUV', kombi: 'Za kombi (C)', runflat: 'Run flat' })[v], tip: 'lista' },
  ],
  felge: [
    { k: 'inc', n: 'Veličina', v: (a) => a.f.inc, lab: (v) => v + '"', tip: 'dugmad' },
    { k: 'ras', n: 'Raspon šarafa', v: (a) => a.f.ras, tip: 'dugmad' },
    { k: 'm', n: 'Marka vozila', v: (a) => a.f.v || [], lab: (v, k) => k.marke[v], tip: 'lista' },
    { k: 'boja', n: 'Boja', v: (a) => a.f.boja, tip: 'lista' },
  ],
  akumulatori: [
    { k: 'ah', n: 'Kapacitet', v: (a) => ahGrupa(a.a.ah), lab: (v) => AH.find((x) => x[0] === v)?.[1], tip: 'dugmad', red: AH.map((x) => x[0]) },
    { k: 'tip', n: 'Tehnologija', v: (a) => a.a.tip, lab: (v) => ({ AGM: 'AGM (start-stop)', EFB: 'EFB (start-stop)', Standard: 'Standardni' })[v], tip: 'dugmad' },
    { k: 'br', n: 'Brend', v: (a) => a.a.br, tip: 'lista' },
  ],
  servis: [],
}

const kao = (x) => (Array.isArray(x) ? x.map(String) : x == null || x === '' ? [] : [String(x)])

export function izabrano(odjel, sp) {
  const out = {}
  for (const f of FILTERI[odjel] || []) { const v = sp.getAll(f.k).filter(Boolean); if (v.length) out[f.k] = v }
  return out
}

function prolazi(a, filteri, izb, osim) {
  for (const f of filteri) {
    if (f.k === osim || !izb[f.k]) continue
    const v = kao(f.v(a))
    if (!izb[f.k].some((x) => v.includes(x))) return false
  }
  return true
}

export function filtriraj(lista, odjel, izb) {
  const fl = FILTERI[odjel] || []
  return lista.filter((a) => prolazi(a, fl, izb))
}

// Opcije sa brojem artikala: [{ v, n, b, da }]
export function opcije(lista, odjel, izb, f, k) {
  const fl = FILTERI[odjel]
  const sve = new Map()
  for (const a of lista) for (const v of kao(f.v(a))) if (!sve.has(v)) sve.set(v, 0)
  for (const a of lista) {
    if (!prolazi(a, fl, izb, f.k)) continue
    for (const v of kao(f.v(a))) sve.set(v, sve.get(v) + 1)
  }
  let l = [...sve].map(([v, b]) => ({ v, n: f.lab ? f.lab(v, k) || v : v, b, da: (izb[f.k] || []).includes(v) }))
  if (f.red) l.sort((x, y) => f.red.indexOf(x.v) - f.red.indexOf(y.v))
  else if (f.tip === 'lista') l.sort((x, y) => y.b - x.b || String(x.n).localeCompare(String(y.n), 'bs'))
  else l.sort((x, y) => parseFloat(x.v.replace(/^\d×/, '')) - parseFloat(y.v.replace(/^\d×/, '')) || x.v.localeCompare(y.v))
  return l
}
