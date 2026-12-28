// Pretraga ponude za AI asistenta. Bez modela: ista pitanja uvijek daju iste oglase, a radi i kad modela nema
// (potrošen dnevni broj pitanja, posjetilac iz EU). Koristi je netlify/functions/emporium-pitanje.mjs i tests/emporium-asistent.test.mjs.
import { filtriraj, cistId, uUrl, POCETNI_FILTER } from '../src/filter.js'
import { broj, km, mn, rijec } from '../src/rijeci.js'

export const bez = (t) => String(t || '').toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Struktura kako je ljudi zovu: dvosoban stan je najčešće dnevna i jedna spavaća, pa se ne miješa sa brojem spavaćih soba.
export const STRUKTURE = { garsonjera: 0, jednosoban: 1, jednoiposoban: 1.5, dvosoban: 2, dvoiposoban: 2.5, trosoban: 3, troiposoban: 3.5, cetverosoban: 4, petosoban: 5 }
const STR_RE = [[/garsonjer/, 0], [/jednoipo\s?sob|jedno i po sob/, 1.5], [/dvoipo\s?sob|dvo i po sob/, 2.5], [/troipo\s?sob|tro i po sob/, 3.5], [/jednosob/, 1], [/dvosob/, 2], [/trosob/, 3], [/cetv[eo]rosob/, 4], [/petosob/, 5]]
const strukturaIz = (t) => { const m = STR_RE.find(([r]) => r.test(t)); return m ? m[1] : null }
const imeStrukture = (s) => Object.keys(STRUKTURE).find((q) => STRUKTURE[q] === s)

// Mjesta van Brčkog koja se javljaju u ponudi, da "u Brčkom" ne vrati kuću u Modriči.
const DRUGDJE = /\b(modric|orasj|prijedor|bijeljin|crnoj gori|celic|gradac|kora[jr]|srebrenik|tuzl|lopar|pelagicev|obudov|samac|samcu|brod\b|ugljevik|zvornik|vukosavlj)/

export function pripremi(katalog, detalji) {
  return katalog.map((x) => {
    const d = detalji(x.id), opis = (d?.opis || []).join(' '), kar = (d?.grupe || []).flatMap(([, l]) => l), n = bez(x.n), o = bez(opis)
    return { x, n, o, opis, kar, karB: kar.map(bez), det: Object.fromEntries(d?.detalji || []), st: strukturaIz(n) ?? (x.v === 'stan' ? strukturaIz(o.slice(0, 220)) : null) }
  })
}

// "u Kolobari", "Kolobara", "Sandićima": poredi se korijen. Gradačac i Gradačcu isto.
const korijen = (r) => { const b = bez(r); return b.length < 4 ? b : /ac$/.test(b) ? `${b.slice(0, -2)}a?c` : b.replace(/(ima|im|om|oj|[aeiou])$/, '') }
const esc = (t) => t.replace(/[.*+^${}()|[\]\\/-]/g, '\\$&')
export const jeCentar = (m) => /^(u |sam\w* |strog\w* |uz\w* |sir\w* )*cent(ar|r[auo]m?)( grada| brckog)?$/.test(bez(m).trim())
const jeBrcko = (m) => /^brck\w*( distrikt\w*)?$/.test(bez(m).trim())
const U_CENTRU = /\bu (samom |strogom |uzem |sirem )?(centru|centar)\b|strogi centar|, centar\b/
// 2: piše u naslovu, 1: piše u opisu da je tu (ne "blizu" ni "10 km od"), 0: ne piše.
export function uMjestu(z, mjesto) {
  if (!mjesto) return 2
  if (jeCentar(mjesto)) return U_CENTRU.test(z.n) ? 2 : U_CENTRU.test(z.o) ? 1 : 0
  if (jeBrcko(mjesto)) return DRUGDJE.test(z.n) || /nalazi se u (modric|orasj|prijedor|bijeljin|gradac|crnoj)/.test(z.o) ? 0 : 2
  const r = bez(mjesto).replace(/^(naselj\w*|selo|mjesto|grad)\s+/, '').split(/\s+/).filter(Boolean).map((q) => { const k = korijen(q); return /[?]/.test(k) ? k : esc(k) }).join('\\w*\\s+')
  if (!r) return 2
  if (new RegExp(`\\b${r}`).test(z.n)) return 2
  return new RegExp(`\\b(u|na|kod|naselj\\w*|mjest\\w*|selu|selo|ulic\\w*)\\s+(naselj\\w* |mjest\\w* |ulic\\w* )?${r}`).test(z.o) ? 1 : 0
}

// Šta kupac kaže i kako to piše u oglasu. Prvo karakteristike, pa opis; "nema lifta" u opisu se ne računa.
const OSOBINE = { lift: 'lift', parking: 'parking', garaza: 'garaz', balkon: 'balkon|lodj', terasa: 'teras', dvoriste: 'dvorist', podrum: 'podrum', namjesten: 'namjesten', klima: 'klim', uknjizeno: 'uknjizen', novogradnja: 'novogradnj|novoj gradnj|nova gradnj|novoizgradjen', renoviran: 'renovir|adaptir', bazen: 'bazen', internet: 'internet', podno: 'podn\\w* grijanj', etazno: 'etazn\\w* grijanj', centralno: 'centraln\\w* grijanj', kamin: 'kamin', gradjevinsko: 'gradjevinsk|za gradnju', prizemlje: 'u prizemlju|prizemlje' }
export const OSOBINE_IMENA = Object.keys(OSOBINE)
export const OSOBINE_RE = OSOBINE
export const ima = (z, o) => { const r = OSOBINE[o]; if (!r) return true; const q = new RegExp(`(?<!polu)(${r})`); return z.karB.some((k) => q.test(k)) || q.test(z.n) || (q.test(z.o) && !new RegExp(`(bez|nema) \\w*\\s?(${r})`).test(z.o)) }

// ispod: "jeftinije od toga", pa cijena mora biti strogo manja.
const PRAZNO = { a: '', v: 'sve', do: null, ispod: null, od: null, m: null, mdo: null, struktura: '', spavace: null, mjesto: '', pri: '', osobine: [], id: '', red: '', dan: false }
const cio = (n) => (Number.isFinite(+n) && +n > 0 ? Math.round(+n) : null)
// Uslovi iz modela ili iz pravila uvijek prolaze ovuda: nepoznato se odbaci, a ne pogađa.
export function sredi(u = {}) {
  const v = ['stan', 'kuca', 'zemljiste', 'poslovni', 'garaza'].includes(u.v) ? u.v : 'sve', st = bez(u.struktura)
  const s = { ...PRAZNO, a: ['prodaja', 'najam'].includes(u.a) ? u.a : '', v, do: cio(u.do), ispod: cio(u.ispod), od: cio(u.od), m: cio(u.m), mdo: cio(u.mdo), spavace: cio(u.spavace), struktura: st in STRUKTURE ? st : '', mjesto: String(u.mjesto || '').slice(0, 40).trim(), osobine: (Array.isArray(u.osobine) ? u.osobine : []).map(bez).filter((o) => o in OSOBINE).slice(0, 5), id: cistId(String(u.id || '')).slice(0, 12), pri: ['u', 'na'].includes(u.pri) ? u.pri : '', red: ['jeftino', 'skupo', 'novo', 'veliko'].includes(u.red) ? u.red : '', dan: u.dan === true }
  if (s.ispod) s.do = s.ispod - 1
  if (s.struktura && s.v === 'sve') s.v = 'stan'
  if (s.dan) s.a = 'najam'
  if (!s.a) s.a = 'prodaja'
  if (s.od && s.do && s.od > s.do) [s.od, s.do] = [s.do, s.od]
  return s
}

const RED = { jeftino: (p, q) => (p.x.c || 1e9) - (q.x.c || 1e9), skupo: (p, q) => (q.x.c || 0) - (p.x.c || 0), veliko: (p, q) => (q.x.m || 0) - (p.x.m || 0), novo: (p, q) => q.x.d.localeCompare(p.x.d) }
const prolazi = (z, u) => { const { x } = z
  return x.a === u.a && !!x.dan === u.dan && (u.v === 'sve' || x.v === u.v) && (!u.do || (x.c && x.c <= u.do)) && (!u.od || (x.c && x.c >= u.od)) &&
    (!u.m || x.m >= u.m) && (!u.mdo || (x.m && x.m <= u.mdo)) && (!u.struktura || z.st === STRUKTURE[u.struktura]) && (!u.spavace || x.s >= u.spavace) &&
    u.osobine.every((o) => ima(z, o)) && uMjestu(z, u.mjesto) > 0
}
const nadji = (l, u) => { const r = l.filter((z) => prolazi(z, u)), po = RED[u.red || (u.do ? 'skupo' : 'novo')]
  return r.sort((p, q) => uMjestu(q, u.mjesto) - uMjestu(p, u.mjesto) || po(p, q)) }

// Uslov za koji nema polja ("primaju psa", "blizu škole"): traže se te riječi u oglasima. Što se ne nađe, to asistent ne zna.
const SITNE = /^(ima|imati|biti|bude|moze|mogu|sa|bez|uz|na|za|do|od|kod|pri|iz|blizu|blizini|dobar|dobra|dobro|lijep\w*|mora|treba|dozvoljen\w*|kuce|stan|stana|kuca)$/
export function pominju(l, uslov) {
  const r = (bez(uslov).match(/[a-z0-9]+/g) || []).filter((q) => q.length > 2 && !SITNE.test(q)).map((q) => q.replace(/(ovima|ama|ima|om|em|oj|og|im|ih|[aeiou])$/, '')).filter((q) => q.length > 2)
  return r.length ? l.filter((z) => { const t = `${z.n} ${z.o} ${z.karB.join(' ')}`; return r.every((q) => new RegExp(`\\b${q}`).test(t)) }) : []
}

// Bez modela: vrste za koje ponuda nema svoju kategoriju, a oglasi ih pominju.
const POSEBNE = { vikendic: 'vikendica', 'pent(ha|hou)': 'penthaus', magacin: 'magacin', skladist: 'skladište', njiv: 'njiva', vocnjak: 'voćnjak', dupleks: 'dupleks' }
export const posebne = (pitanje) => Object.entries(POSEBNE).filter(([r]) => new RegExp(`\\b${r}`).test(bez(pitanje))).map(([, t]) => t)
export function suzi(r, rijeci) {
  const uze = r.tacno.filter((z) => rijeci.every((t) => pominju([z], t).length))
  return rijeci.length && uze.length ? { ...r, tacno: uze, slicno: [], razlika: '', u: { ...r.u, rijeci } } : null
}

// Tačni rezultati i, kad ih nema ili ih je malo, najbliže što postoji, uz to po čemu se razlikuje.
export function trazi(l, ulaz) {
  const u = sredi(ulaz)
  if (u.id) {
    const e = u.id.toLowerCase(), t = l.filter(({ x }) => { const c = cistId(x.e); return String(x.id) === e || c === e || c.split('/')[0] === e.split('/')[0] })
    return { u, tacno: t, slicno: [], razlika: '' }
  }
  const tacno = nadji(l, u)
  if (tacno.length > 2) return { u, tacno, slicno: [], razlika: '' }
  const s = u.struktura ? STRUKTURE[u.struktura] : null, vec = new Set(tacno.map((z) => z.x.id))
  const pokusaji = [
    s !== null && ['struktura', (z) => prolazi(z, { ...u, struktura: '' }) && z.st !== null && Math.abs(z.st - s) <= 0.5],
    u.osobine.length && ['osobine', (z) => prolazi(z, { ...u, osobine: [] })],
    u.do && ['cijena', (z) => prolazi(z, { ...u, do: Math.round(u.do * 1.15) })],
    u.mjesto && ['mjesto', (z) => prolazi(z, { ...u, mjesto: '' })],
  ].filter(Boolean)
  for (const [razlika, f] of pokusaji) {
    const r = l.filter((z) => !vec.has(z.x.id) && f(z)).sort(razlika === 'cijena' ? RED.jeftino : (p, q) => uMjestu(q, u.mjesto) - uMjestu(p, u.mjesto) || RED[u.do ? 'skupo' : 'novo'](p, q))
    if (r.length) return { u, tacno, slicno: r.slice(0, 4), razlika }
  }
  return { u, tacno, slicno: [], razlika: '' }
}

// Link na ponudu sa istim uslovima, samo ako filter na sajtu nađe tačno isti broj i ako ih ima više nego što je pokazano.
// Osobine i riječi iz oglasa ponuda nema kao filter, pa link vodi na širi spisak i to mu piše (t).
const SVE = { sve: 'Sve nekretnine', stan: 'Svi stanovi', kuca: 'Sve kuće', zemljiste: 'Sva zemljišta', poslovni: 'Svi poslovni prostori', garaza: 'Sve garaže' }
export function uPonudu(katalog, u, ukupno, prikazano = 4, uze = false) {
  if (u.id || u.dan || u.struktura === 'cetverosoban') return null
  const sire = uze || u.osobine.length > 0
  const f = { ...POCETNI_FILTER, a: u.a, v: u.v, c: u.do, od: u.od || 0, m: u.m || 0, md: u.mdo || 0, s: u.spavace || 0, q: [u.struktura, jeBrcko(u.mjesto) ? '' : jeCentar(u.mjesto) ? 'centru' : u.mjesto].filter(Boolean).join(' '), r: u.red && u.red !== 'novo' ? u.red : 'novo' }
  const n = filtriraj(katalog, f).length
  if (sire) return ukupno > prikazano && n > ukupno ? { n, u: uUrl(f) || '?', t: `${SVE[u.v]}${uslovi({ ...u, osobine: [], rijeci: [] })} (${n})` } : null
  return n === ukupno && n > prikazano ? { n, u: uUrl(f) || '?' } : null
}

// Pitanje u uslove pravilima, kad nema modela. Hvata ono što ljudi stvarno pitaju: vrstu, cijenu, sobe, kvadrate i mjesto.
const iznos = (b, h) => { let n = parseFloat(b.replace(/[.\s](?=\d{3}\b)/g, '').replace(',', '.')); if (h || n < 1000) n *= h ? 1000 : 1; return n }
export function procitaj(pitanje) {
  const t = bez(pitanje).replace(/\s+/g, ' '), u = {}
  u.dan = /\b(na dan|po danu|na noc|nocenj)/.test(t)
  if (/\b(najam|najmu|najma|izda[jv]\w*|iznajm\w*|kirij\w*|renta\w*|mjesecno)\b/.test(t) || u.dan) u.a = 'najam'
  const vrste = [[/\b(garaz\w* za prodaj\w*|garaz(a|u|e)\b(?! i))/, 'garaza'], [/\b(poslovn\w*|lokal\w*|kancelarij\w*|ured\w*|magacin\w*|hal(a|u|e)\b)/, 'poslovni'], [/\b(zemljist\w*|plac(a|u|ev\w*)?\b|parcel\w*|njiv\w*|oranic\w*)/, 'zemljiste'], [/\b(kuc[auei]\w*|vikendic\w*)/, 'kuca'], [/\b(stan(a|u|ovi|ova|ove)?\b|garsonjer\w*|apartman\w*)|sob(an|na|ni)\b/, 'stan']]
  const tv = t.replace(/gradnj\w* (kuc|stan|zgrad|objekt)\w*/g, '')   // "plac za gradnju kuće" je zemljište
  for (const [r, v] of vrste) if (r.test(tv)) u.v = v
  const st = strukturaIz(t); if (st !== null) u.struktura = imeStrukture(st)
  const sp = t.match(/(\d|jedn\w*|dvij\w*|dv\w*|tri|cetiri) (?:odvojen\w* )?spavac/); if (sp) u.spavace = +sp[1] || { j: 1, d: 2, t: 3, c: 4 }[sp[1][0]]
  const br = '(\\d{1,3}(?:[. ]\\d{3})+|\\d+(?:,\\d+)?)\\s*(hiljad\\w*|hilj|k\\b)?', val = '(?:\\s*(?:km|maraka|eur\\w*|€))?'
  const kv = t.match(/(do|od|preko|oko|najmanje|vis\w* od)?\s*(\d+)\s*(?:m2|m²|kvadrat\w*|kvm)/)
  const c = t.replace(/(\d+)\s*(?:m2|m²|kvadrat\w*|kvm)/g, ' ')
  if (kv) { const n = +kv[2]; if (kv[1] === 'do') u.mdo = n; else if (kv[1] === 'oko') { u.m = Math.round(n * 0.85); u.mdo = Math.round(n * 1.15) } else u.m = n }
  const izm = c.match(new RegExp(`(?:od|izmedju)\\s+${br}${val}\\s+(?:do|i)\\s+${br}`))
  if (izm) { const h = izm[2] || izm[4]; u.od = iznos(izm[1], h); u.do = iznos(izm[3], h) } else {
    const d = c.match(new RegExp(`(?:do|ispod|maksimalno|max|najvise|jeftinij\\w* od|imam\\w*|budzet\\w*(?: \\w+)?)\\s+(?:oko\\s+)?${br}`)), o = c.match(new RegExp(`(?:preko|iznad|skuplj\\w* od|od)\\s+${br}${val}`)), g = !d && !o && c.match(new RegExp(`${br}\\s*(?:km|maraka|eur\\w*|€)`))
    if (d) u.do = iznos(d[1], d[2]); if (o) u.od = iznos(o[1], o[2]); if (g) u.do = iznos(g[1], g[2])
  }
  if (/\beur|€/.test(c)) { if (u.do) u.do = Math.round(u.do * 1.95583); if (u.od) u.od = Math.round(u.od * 1.95583) }
  if (u.do && u.do < 1000 && u.a !== 'najam') { if (/hilj|\bk\b/.test(c)) u.do *= 1000; else if (u.do <= 999 && !/\bkm\b/.test(c)) u.do *= 1000 }
  u.osobine = Object.keys(OSOBINE).filter((o) => o !== 'prizemlje' && !(o === 'garaza' && u.v === 'garaza') && new RegExp(`(${OSOBINE[o]})`).test(t) && !new RegExp(`bez (${OSOBINE[o]})`).test(t))
  if (/najjeftin/.test(t)) u.red = 'jeftino'; else if (/najskuplj/.test(t)) u.red = 'skupo'; else if (/najvec/.test(t)) u.red = 'veliko'; else if (/najnovij|nova ponuda|novo u ponudi/.test(t)) u.red = 'novo'
  const id = t.match(/\b(?:id|oglas|broj)\s*[:#]?\s*(\d{2,5}(?:\/\w{2})?)\b/) || t.match(/\b(\d{3,4}\/\w{2})\b/); if (id) u.id = id[1]
  if (/\bcent(ar|ru|ra)\b/.test(t) && !/od centra/.test(t)) u.mjesto = 'centar'
  else { const m = String(pitanje).match(/(?:^|\s)(?:u|na|kod|naselj\S+|mjest\S+)\s+(?:naselj\S+\s+|mjest\S+\s+)?([A-ZČĆŽŠĐ][\p{L}]+(?:\s+[A-ZČĆŽŠĐ][\p{L}]+)?)/u); if (m && !jeBrcko(m[1])) { u.mjesto = m[1]; const pr = m[0].trim().match(/^(u|na)\s+(?!naselj|mjest)/); if (pr) u.pri = pr[1] } }
  const imaUslov = !!(u.v || u.do || u.od || u.m || u.mdo || u.struktura || u.spavace || u.id || u.mjesto || u.red || u.dan)
  return { u, imaUslov }
}

// Podaci jednog oglasa za model: samo ono što piše u oglasu, bez praznih polja.
const cijenaT = (x) => (x.c ? `${broj(x.c)} KM${x.a === 'najam' ? (x.dan ? ' po danu' : ' mjesečno') : ''}` : x.p || 'na upit')
export const sazmi = (z, { cijeli = false } = {}) => ({
  id: z.x.id, naslov: z.x.n, cijena: cijenaT(z.x), ...(z.x.c && z.x.a === 'prodaja' ? { u_eurima: `oko ${broj(z.x.c / 1.95583)} €` } : {}), ...(z.x.m ? { povrsina: `${broj(z.x.m)} m²` } : {}), ...(z.x.s ? { spavacih_soba: z.x.s } : {}), ...(z.x.k ? { kupatila: z.x.k } : {}),
  za: z.x.a === 'najam' ? 'najam' : 'prodaja', emporium_id: z.x.e, vodi: z.x.g, karakteristike: z.kar.join(', '), ...(z.det.Sprat ? { sprat: z.det.Sprat } : {}), ...(z.det.Parcela ? { parcela: z.det.Parcela } : {}), ...(z.det.Sobe ? { sobe_ukupno: z.det.Sobe } : {}),
  opis: cijeli ? z.opis.slice(0, 2500) : z.opis.slice(0, 260),
})

// Rečenica bez modela: broj, vrsta i uslovi, tačno kako su pretraženi.
const PRIDJEV = { jednosoban: ['jednosoban', 'jednosobna', 'jednosobnih'], jednoiposoban: ['jednoiposoban', 'jednoiposobna', 'jednoiposobnih'], dvosoban: ['dvosoban', 'dvosobna', 'dvosobnih'], dvoiposoban: ['dvoiposoban', 'dvoiposobna', 'dvoiposobnih'], trosoban: ['trosoban', 'trosobna', 'trosobnih'], troiposoban: ['troiposoban', 'troiposobna', 'troiposobnih'], cetverosoban: ['četverosoban', 'četverosobna', 'četverosobnih'], petosoban: ['petosoban', 'petosobna', 'petosobnih'] }
const sta = (n, u) => (u.struktura === 'garsonjera' ? mn(n, 'garsonjera', 'garsonjere', 'garsonjera') : `${u.struktura ? `${mn(n, ...PRIDJEV[u.struktura])} ` : ''}${rijec(n, u.v)}`)
const gdje = (m, pri) => (!m ? '' : jeCentar(m) ? ' u centru' : jeBrcko(m) ? ' u Brčkom' : pri ? ` ${pri} ${m}` : `, lokacija ${m}`)
const uslovi = (u, n) => `${u.dan ? ' na dan' : u.a === 'najam' ? ' u najmu' : ' u prodaji'}${gdje(u.mjesto, u.pri)}${u.ispod ? ` jeftinije od ${km(u.ispod)}` : u.od && u.do ? ` od ${km(u.od)} do ${km(u.do)}` : u.do ? ` do ${km(u.do)}` : u.od ? ` preko ${km(u.od)}` : ''}${u.m && u.mdo ? `, od ${broj(u.m)} do ${broj(u.mdo)} m²` : u.m ? `, od ${broj(u.m)} m² naviše` : u.mdo ? `, do ${broj(u.mdo)} m²` : ''}${u.spavace ? `, spavaćih soba ${u.spavace} ili više` : ''}${saOsobinama(u.osobine)}${u.rijeci?.length ? `, a u ${n === 1 ? 'oglasu' : 'oglasima'} se pominje „${u.rijeci.join('” i „')}”` : ''}`
// "sa bazenom i dvorištem, namješteno"
const SA = { lift: 'liftom', parking: 'parkingom', garaza: 'garažom', balkon: 'balkonom', terasa: 'terasom', dvoriste: 'dvorištem', podrum: 'podrumom', klima: 'klimom', bazen: 'bazenom', internet: 'internetom', podno: 'podnim grijanjem', etazno: 'etažnim grijanjem', centralno: 'centralnim grijanjem', kamin: 'kaminom' }
const saOsobinama = (l) => { const sa = l.filter((o) => SA[o]).map((o) => SA[o]), ost = l.filter((o) => !SA[o]).map((o) => OSOBINE_NATPIS[o] || o)
  return `${sa.length ? ` sa ${sa.length > 1 ? `${sa.slice(0, -1).join(', ')} i ${sa.at(-1)}` : sa[0]}` : ''}${ost.length ? `, ${ost.join(', ')}` : ''}` }
const OSOBINE_NATPIS = { novogradnja: 'novogradnja', prizemlje: 'u prizemlju', gradjevinsko: 'građevinsko', garaza: 'garaža', dvoriste: 'dvorište', namjesten: 'namješteno', uknjizeno: 'uknjiženo', renoviran: 'renovirano', podno: 'podno grijanje', etazno: 'etažno grijanje', centralno: 'centralno grijanje' }
export const RAZLIKA = { struktura: 'Tu su i slični, malo veći ili manji.', osobine: 'Tu su i oglasi u kojima to ne piše.', cijena: 'Tu su i oglasi malo iznad te cijene.', mjesto: 'Tu su i oglasi na drugim lokacijama.' }
export function sastavi({ u, tacno, slicno, razlika }) {
  const n = tacno.length
  if (u.id) return n ? `To je ${tacno[0].x.n}. Cijena: ${cijenaT(tacno[0].x)}.` : 'Taj broj oglasa ne nalazim u ponudi. Provjerite broj ili nazovite agenciju.'
  if (n > 1 && ['jeftino', 'skupo'].includes(u.red) && tacno[0].x.c) return `${u.red === 'jeftino' ? 'Najniža' : 'Najviša'} cijena je ${cijenaT(tacno[0].x)}. Ukupno ${mn(n, 'je', 'su', 'je')} ${n} ${sta(n, u)}${uslovi(u, n)}.`
  const jos = slicno.length ? ` ${RAZLIKA[razlika]}` : ''
  if (n) return `U ponudi ${mn(n, 'je', 'su', 'je')} ${n} ${sta(n, u)}${uslovi(u, n)}.${jos}`
  return `Trenutno nema tačno toga: ${sta(1, u)}${uslovi(u)}.${jos || ' Ostavite upit agenciji, javiće Vam se kad se pojavi.'}`
}

// "Ima li nešto slično, a jeftinije?" na stranici oglasa: ista vrsta i struktura, oko te cijene ili ispod nje. Uslove bira kod,
// jer model prepiše cijeli oglas u uslove i nađe samo njega. null: ne pita to.
export function slicnoKao(z, pitanje) {
  const t = bez(pitanje), jeftinije = /jeftinij|povoljnij/.test(t), { x } = z
  if (!/\bslic(an|n)/.test(t) && !(jeftinije && /\b(nesto|nek[aio]|drug[aio])\b/.test(t))) return null
  const { u } = procitaj(pitanje), st = Object.entries(STRUKTURE).find(([, n]) => n === z.st)?.[0] || '', vrsta = u.v && u.v !== 'sve' ? u.v : x.v
  const cijena = u.do || u.od || !x.c ? {} : jeftinije ? { ispod: x.c } : { od: Math.round(x.c * 0.8), do: Math.round(x.c * 1.2) }
  return { ...PRAZNO, ...u, id: '', a: x.a, v: vrsta, struktura: u.struktura || (vrsta === x.v && !u.spavace ? st : ''), dan: !!x.dan, ...cijena }
}

// Pitanje o oglasu na čijoj je stranici posjetilac, bez modela. null: ne pita o njemu, nego traži po ponudi.
export function oOglasu(z, pitanje, u) {
  const t = bez(pitanje), { x } = z, ime = `U oglasu „${x.n}”`
  if (/^(sta je vazno u ovom oglasu|sazmi (mi )?(ovaj )?oglas)[?.!]*$/.test(t)) {
    const r = sazmi(z)
    return [
      r.naslov, 'Cijena: ' + r.cijena,
      r.povrsina && 'Površina: ' + r.povrsina,
      r.sprat && 'Sprat: ' + r.sprat,
      r.spavacih_soba && 'Spavaće sobe: ' + r.spavacih_soba,
      r.kupatila && 'Kupatila: ' + r.kupatila,
      z.kar.length && 'Izdvojeno: ' + z.kar.slice(0, 4).join(', '),
    ].filter(Boolean).join('\n')
  }
  if (/\beur|€/.test(t) && x.c) return `Cijena je ${cijenaT(x)}, to je oko ${broj(x.c / 1.95583)} €.`
  if (/\b(kolik\w* (kosta|je cijena|je\b.*cijen)|koja je cijena|cijena\?*$)/.test(t)) return `Cijena je ${cijenaT(x)}.`
  if (/\b(kolik\w* (ima )?(kvadrat|je velik)|kvadratur|povrsin)/.test(t) && x.m) return `Površina je ${broj(x.m)} m².`
  if (/\b(koj\w* (je )?sprat|na kojem|spratu)/.test(t)) return z.det.Sprat ? `${ime} piše sprat: ${z.det.Sprat}.` : `${ime} ne piše sprat.`
  if (/\b(gdje|lokacij|naselj)/.test(t)) return `${ime} piše ono što je agencija objavila o lokaciji. Tačnu adresu daje agentica koja ga vodi.`
  if (!u.osobine.length || /\b(neki|neka|imate|imaju|druge?i?|jos)\b/.test(t)) return null
  const da = u.osobine.filter((o) => ima(z, o)), ne = u.osobine.filter((o) => !da.includes(o)), im = (l) => l.map((o) => OSOBINE_NATPIS[o] || o).join(', ')
  return `${da.length ? `Da, u oglasu piše: ${im(da)}.` : ''}${ne.length ? `${da.length ? ' ' : ''}U oglasu ne piše: ${im(ne)}. To najbolje zna agentica koja ga vodi.` : ''}`
}
