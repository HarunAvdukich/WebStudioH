// Demo web shopa autodijelova AUTODOM (demoi/autodom, gradi se u public/demo-autodom).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const D = 'public/demo-autodom'

test('autodom: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-autodom\/app\/index-[\w-]+\.js/)
})

test('autodom: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-autodom\/\*"\s+to = "\/demo-autodom\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))
const po = (t) => k.artikli.find((a) => a.ot === t)

test('autodom: uzorak od oko 1000 artikala, svaki sa vrstom', () => {
  assert.ok(k.artikli.length >= 950, `samo ${k.artikli.length} artikala`)
  assert.ok(k.naPiku > k.artikli.length)
  for (const a of k.artikli) assert.ok(a.id && a.n && a.s && k.vrste[a.vr], `nepotpun artikal ${a.id}`)
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('autodom: vozilo, godište i strana se čitaju iz naslova', () => {
  const a = po('Far desni VW Golf 7 VII halogeni DEPO 2012-2016')
  assert.deepEqual([a.vr, a.m, a.mo, a.g, a.st, a.br], ['far', ['vw'], ['vw:Golf 7'], [2012, 2016], 'D', 'Depo'])
  const bezMarke = k.artikli.filter((x) => !x.m && !x.sv && !['gume', 'ratkape', 'ostalo'].includes(x.vr))
  assert.ok(bezMarke.length < 15, `previše artikala bez marke vozila: ${bezMarke.map((x) => x.ot).join('; ')}`)
  for (const x of k.artikli) if (x.g) assert.ok(x.g[0] >= 1975 && x.g[0] <= 2026 && (x.g[1] ?? x.g[0]) >= x.g[0], `loše godište: ${x.ot}`)
})

test('autodom: lokalne slike postoje i u podacima nema brojeva telefona', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  for (const f of ['logo.webp', 'logo-zuti.webp', 'og.jpg']) assert.ok(slike.has(f), `nema ${f}`)
  for (const a of k.artikli) if (a.img.startsWith('slike/')) assert.ok(slike.has(a.img.slice(6)), `nema ${a.img}`)
  for (const f of readdirSync(`${D}/podaci`)) assert.doesNotMatch(readFileSync(`${D}/podaci/${f}`, 'utf8'), /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, f)
})
