// Karta regije: pojednostavljene koordinate (geografska širina, dužina).
// Ovo je crtež u stilu atlasa, ne navigacija; kilometri su okvirni.

const LON0 = 16.15
const LAT0 = 43.98
const KX = 729 // cos(43,2°) * 1000
const KY = 1000

export const P = ([lat, lon]) => [(lon - LON0) * KX, (LAT0 - lat) * KY]

// Glatka putanja kroz tačke (Catmull-Rom u kubne Bezier krive).
export function glatko(tacke, zatvoreno = false) {
  const p = tacke.map(P)
  if (p.length < 2) return ''
  const n = p.length
  const at = (i) => (zatvoreno ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))])
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  const kraj = zatvoreno ? n : n - 1
  for (let i = 0; i < kraj; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2)
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return zatvoreno ? d + 'Z' : d
}

export const MJESTA = {
  mostar: [43.343, 17.808],
  mostarAero: [43.283, 17.846],
  buna: [43.25, 17.835],
  blagaj: [43.257, 17.888],
  pocitelj: [43.135, 17.731],
  capljina: [43.121, 17.684],
  metkovic: [43.054, 17.648],
  opuzen: [43.015, 17.565],
  klek: [42.962, 17.582],
  neum: [42.923, 17.615],
  slano: [42.785, 17.89],
  trsteno: [42.712, 17.98],
  dubrovnik: [42.65, 18.094],
  cavtat: [42.585, 18.215],
  dubAero: [42.561, 18.268],
  citluk: [43.228, 17.7],
  medjugorje: [43.189, 17.678],
  ljubuski: [43.197, 17.545],
  kravice: [43.156, 17.608],
  siroki: [43.383, 17.594],
  posusje: [43.472, 17.33],
  imotski: [43.447, 17.216],
  zagvozd: [43.4, 17.06],
  sestanovac: [43.455, 16.925],
  dugopolje: [43.585, 16.58],
  split: [43.508, 16.44],
  kastela: [43.555, 16.37],
  splitAero: [43.539, 16.298],
  jablanica: [43.66, 17.76],
  konjic: [43.651, 17.961],
  tarcin: [43.79, 18.1],
  hadzici: [43.822, 18.2],
  sarAero: [43.825, 18.331],
  sarajevo: [43.856, 18.413],
  stolac: [43.083, 17.96],
  ljubinje: [42.95, 18.09],
  trebinje: [42.711, 18.343],
  hercegNovi: [42.453, 18.537],
  risan: [42.515, 18.695],
  kotor: [42.424, 18.771],
  zagrebSmjer: [43.78, 16.22],
}

// Međutačke da ceste prate doline.
const W = {
  drezn: [43.46, 17.82],
  grab: [43.56, 17.8],
  jezero: [43.665, 17.86],
  bradina: [43.73, 18.04],
}

// Ceste koje su uvijek nacrtane (žute, sa tamnim rubom).
export const CESTE = [
  ['sarAero', 'hadzici', 'tarcin', W.bradina, 'konjic', W.jezero, 'jablanica', W.grab, W.drezn, 'mostar', 'mostarAero', 'buna', 'pocitelj', 'capljina', 'metkovic', 'opuzen', 'klek', 'neum', 'slano', 'trsteno', 'dubrovnik', 'cavtat', 'dubAero'],
  ['sarajevo', 'sarAero'],
  ['mostar', 'siroki', 'posusje', 'imotski', 'zagvozd', 'sestanovac', 'dugopolje', 'kastela', 'splitAero'],
  ['dugopolje', 'split'],
  ['dugopolje', 'zagrebSmjer'],
  ['mostar', 'citluk', 'medjugorje', 'kravice', 'ljubuski'],
  ['mostar', 'blagaj', 'stolac', 'ljubinje', 'trebinje', 'hercegNovi', 'risan', 'kotor'],
  ['trebinje', 'dubrovnik'],
  ['blagaj', 'buna'],
  ['pocitelj', 'stolac'],
  ['capljina', 'ljubuski'],
]

const tacka = (t) => (typeof t === 'string' ? MJESTA[t] : t)
export const putanja = (niz) => glatko(niz.map(tacka))
export const tackeRute = (niz) => niz.map(tacka)

const JUG = ['mostar', 'mostarAero', 'buna', 'pocitelj', 'capljina', 'metkovic', 'opuzen', 'klek', 'neum', 'slano', 'trsteno', 'dubrovnik']
const ZAPAD = ['mostar', 'siroki', 'posusje', 'imotski', 'zagvozd', 'sestanovac', 'dugopolje']
const SJEVER = ['mostar', W.drezn, W.grab, 'jablanica', W.jezero, 'konjic', W.bradina, 'tarcin', 'hadzici', 'sarAero']

// Relacije iz Mostara. km i vrijeme su okvirni (provjeriti sa vlasnikom).
export const RELACIJE = [
  { id: 'dubAero', grupa: 'aero', cilj: 'dubAero', ruta: [...JUG, 'cavtat', 'dubAero'], km: 160, min: 150, granica: true, aerodrom: true },
  { id: 'splitAero', grupa: 'aero', cilj: 'splitAero', ruta: [...ZAPAD, 'kastela', 'splitAero'], km: 170, min: 150, granica: true, aerodrom: true },
  { id: 'sarAero', grupa: 'aero', cilj: 'sarAero', ruta: SJEVER, km: 125, min: 110, granica: false, aerodrom: true },
  { id: 'mostarAero', grupa: 'aero', cilj: 'mostarAero', ruta: ['mostar', 'mostarAero'], km: 8, min: 15, granica: false, aerodrom: true },
  { id: 'zagreb', grupa: 'aero', cilj: 'zagrebSmjer', ruta: [...ZAPAD, 'zagrebSmjer'], km: 420, min: 285, granica: true, aerodrom: true, vanKarte: true },
  { id: 'dubrovnik', grupa: 'grad', cilj: 'dubrovnik', ruta: JUG, km: 140, min: 135, granica: true },
  { id: 'split', grupa: 'grad', cilj: 'split', ruta: [...ZAPAD, 'split'], km: 165, min: 150, granica: true },
  { id: 'sarajevo', grupa: 'grad', cilj: 'sarajevo', ruta: [...SJEVER, 'sarajevo'], km: 130, min: 120, granica: false },
  { id: 'kotor', grupa: 'grad', cilj: 'kotor', ruta: ['mostar', 'blagaj', 'stolac', 'ljubinje', 'trebinje', 'hercegNovi', 'risan', 'kotor'], km: 210, min: 210, granica: true },
  { id: 'medjugorje', grupa: 'izlet', cilj: 'medjugorje', ruta: ['mostar', 'citluk', 'medjugorje'], km: 25, min: 30, granica: false },
  { id: 'kravice', grupa: 'izlet', cilj: 'kravice', ruta: ['mostar', 'citluk', 'medjugorje', 'kravice'], km: 40, min: 45, granica: false },
  { id: 'blagaj', grupa: 'izlet', cilj: 'blagaj', ruta: ['mostar', 'blagaj'], km: 12, min: 20, granica: false },
  { id: 'pocitelj', grupa: 'izlet', cilj: 'pocitelj', ruta: ['mostar', 'mostarAero', 'buna', 'pocitelj'], km: 30, min: 30, granica: false },
  { id: 'tura', grupa: 'izlet', cilj: 'kravice', ruta: ['mostar', 'blagaj', 'buna', 'pocitelj', 'capljina', 'kravice', 'medjugorje', 'citluk', 'mostar'], km: 150, min: 420, granica: false, tura: true },
]

// Kopno, more i reljef (crtež, ne premjer).
export const MORE = [
  [43.7, 15.6], [43.6, 16.05], [43.535, 16.25], [43.52, 16.4], [43.5, 16.5], [43.44, 16.69], [43.38, 16.83], [43.3, 17.02],
  [43.2, 17.18], [43.1, 17.33], [43.05, 17.43], [43.02, 17.5], [42.96, 17.565], [42.915, 17.6], [42.88, 17.66], [42.84, 17.73],
  [42.8, 17.83], [42.75, 17.93], [42.69, 18.03], [42.645, 18.1], [42.59, 18.205], [42.5, 18.38], [42.45, 18.5], [42.43, 18.58],
  [42.47, 18.66], [42.44, 18.74], [42.39, 18.7], [42.36, 18.62], [42.25, 18.8], [42.05, 19.05], [41.6, 19.3], [41.6, 15.4],
]
export const OTOCI = [
  [[42.84, 17.7], [42.875, 17.56], [42.925, 17.42], [42.975, 17.27], [43.03, 17.07], [43.015, 17.0], [42.96, 17.16], [42.905, 17.33], [42.86, 17.48], [42.82, 17.64]],
  [[42.93, 16.65], [42.955, 16.85], [42.965, 17.08], [42.945, 17.16], [42.915, 16.97], [42.9, 16.72]],
  [[43.175, 16.42], [43.165, 16.7], [43.135, 17.05], [43.11, 17.2], [43.115, 16.98], [43.14, 16.68], [43.15, 16.45]],
  [[43.39, 16.42], [43.37, 16.72], [43.3, 16.9], [43.265, 16.72], [43.3, 16.44]],
  [[42.785, 17.32], [42.75, 17.55], [42.7, 17.67], [42.725, 17.47], [42.76, 17.34]],
  [[43.075, 16.05], [43.06, 16.25], [43.035, 16.2], [43.045, 16.05]],
]
export const BRDA = [
  [[43.98, 16.6], [43.8, 16.75], [43.62, 16.95], [43.5, 17.1], [43.36, 17.3], [43.25, 17.45], [43.15, 17.58], [43.05, 17.75], [42.9, 17.9], [42.78, 18.05], [42.66, 18.25], [42.55, 18.45], [42.6, 18.8], [42.9, 19.2], [43.98, 19.2]],
]
export const PLANINE = [
  [[43.62, 17.5], [43.66, 17.62], [43.6, 17.7], [43.53, 17.66], [43.52, 17.55]],
  [[43.62, 17.88], [43.6, 18.02], [43.52, 18.06], [43.47, 17.95], [43.52, 17.86]],
  [[43.38, 17.9], [43.34, 18.05], [43.27, 18.07], [43.26, 17.95], [43.31, 17.88]],
  [[43.75, 18.15], [43.72, 18.32], [43.64, 18.36], [43.62, 18.2], [43.68, 18.12]],
  [[43.36, 16.98], [43.33, 17.12], [43.27, 17.15], [43.29, 17.02]],
  [[42.62, 18.5], [42.6, 18.65], [42.53, 18.67], [42.53, 18.52]],
  [[43.05, 18.3], [43.02, 18.5], [42.92, 18.5], [42.95, 18.32]],
  [[43.82, 17.2], [43.78, 17.45], [43.68, 17.4], [43.7, 17.2]],
]
// Nizije koje se usijecaju u brda: dolina Neretve i Mostarsko polje.
export const NIZIJE = [
  [[43.67, 17.74], [43.6, 17.82], [43.45, 17.86], [43.36, 17.87], [43.25, 17.9], [43.15, 17.8], [43.06, 17.72], [42.98, 17.6], [43.05, 17.5], [43.13, 17.6], [43.24, 17.72], [43.33, 17.74], [43.45, 17.76], [43.6, 17.74]],
]

export const NERETVA = [[43.6, 18.12], [43.651, 17.97], [43.665, 17.86], [43.66, 17.77], [43.6, 17.785], [43.52, 17.81], [43.45, 17.825], [43.343, 17.812], [43.28, 17.84], [43.22, 17.81], [43.15, 17.75], [43.12, 17.695], [43.06, 17.655], [43.03, 17.59], [43.02, 17.5], [43.035, 17.44]]
export const JEZERO = [[43.672, 17.77], [43.676, 17.86], [43.668, 17.94], [43.656, 17.93], [43.66, 17.85], [43.662, 17.78]]
export const PRITOKE = [
  [[43.257, 17.888], [43.252, 17.86], [43.25, 17.835]],
  [[43.26, 17.42], [43.2, 17.53], [43.156, 17.608], [43.12, 17.66]],
]

// Granice (crtkano): BiH prema Hrvatskoj i Crnoj Gori, uprošćeno.
export const GRANICE = [
  [[43.98, 16.62], [43.8, 16.82], [43.62, 17.0], [43.5, 17.18], [43.42, 17.28], [43.3, 17.38], [43.2, 17.47], [43.1, 17.56], [43.04, 17.63], [42.99, 17.6], [42.955, 17.56], [42.925, 17.57], [42.9, 17.63], [42.93, 17.7], [42.9, 17.82], [42.82, 17.97], [42.72, 18.14], [42.6, 18.36], [42.56, 18.44]],
  [[42.56, 18.44], [42.68, 18.55], [42.88, 18.6], [43.1, 18.76], [43.3, 18.98], [43.5, 19.3]],
  [[42.56, 18.44], [42.52, 18.5], [42.47, 18.52]],
]
