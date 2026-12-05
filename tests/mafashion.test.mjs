// Demo web shopa patika M&A Fashion (demoi/mafashion, gradi se u public/demo-mafashion).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const D = 'public/demo-mafashion'

test('mafashion: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-mafashion\/app\/index-[\w-]+\.js/)
})

test('mafashion: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-mafashion\/\*"\s+to = "\/demo-mafashion\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('mafashion: katalog ima cijelu PIK ponudu', () => {
  assert.ok(k.artikli.length >= 185, `samo ${k.artikli.length} modela`)
  for (const a of k.artikli) assert.ok(a.id && a.n && a.s && a.c > 0 && (a.p === 'muske' || a.p === 'zenske'), `nepotpun artikal ${a.id}`)
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('mafashion: lokalne slike postoje', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  assert.ok(slike.has('og.jpg'))
  const sve = readdirSync(`${D}/podaci`).map((f) => readFileSync(`${D}/podaci/${f}`, 'utf8')).join('')
  for (const [, s] of sve.matchAll(/"slike\/([^"]+)"/g)) assert.ok(slike.has(s), `nema ${s}`)
})

test('mafashion: u podacima nema brojeva telefona', () => {
  for (const f of readdirSync(`${D}/podaci`)) {
    const t = readFileSync(`${D}/podaci/${f}`, 'utf8')
    assert.doesNotMatch(t, /(\b0|\+38[17][\s/-]?)6\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, `${f} ima broj telefona`)
  }
})
