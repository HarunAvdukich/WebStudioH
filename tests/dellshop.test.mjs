// Demo web shopa za DeLLshop (demoi/dellshop, gradi se u public/demo-dellshop).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const D = 'public/demo-dellshop'

test('dellshop: izgrađen, noindex i bez kanonskog linka', () => {
  const html = readFileSync(`${D}/index.html`, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(html, /rel="canonical"/)
  assert.match(html, /\/demo-dellshop\/app\/index-[\w-]+\.js/)
})

test('dellshop: netlify sve adrese aplikacije vodi na index.html', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /from = "\/demo-dellshop\/\*"\s+to = "\/demo-dellshop\/index\.html"\s+status = 200/)
})

const k = JSON.parse(readFileSync(`${D}/podaci/katalog.json`, 'utf8'))

test('dellshop: katalog ima cijelu ponudu i ispravne kategorije', () => {
  assert.ok(k.artikli.length > 2000, `samo ${k.artikli.length} artikala`)
  const grupe = new Set(k.kategorije.map((g) => g.s))
  for (const a of k.artikli) {
    assert.ok(a.id && a.n && a.s && a.c > 0, `nepotpun artikal ${a.id}`)
    assert.ok(grupe.has(a.g) || a.g === 'ostalo', `${a.id} nema grupu`)
  }
  assert.equal(new Set(k.artikli.map((a) => a.s)).size, k.artikli.length, 'slugovi se ponavljaju')
})

test('dellshop: lokalne slike postoje', () => {
  const slike = new Set(readdirSync(`${D}/slike`))
  for (const f of readdirSync(`${D}/podaci`).filter((f) => f.startsWith('opis-'))) {
    for (const o of Object.values(JSON.parse(readFileSync(`${D}/podaci/${f}`, 'utf8'))))
      for (const s of o.sl) if (s.startsWith('slike/')) assert.ok(slike.has(s.slice(6)), `nema ${s}`)
  }
})

test('dellshop: u opisima nema brojeva telefona', () => {
  for (const f of readdirSync(`${D}/podaci`)) {
    const t = readFileSync(`${D}/podaci/${f}`, 'utf8')
    assert.doesNotMatch(t, /\b06\d[\s/-]?\d{3}[\s/-]?\d{3,4}\b/, `${f} ima broj telefona`)
  }
})

test('dellshop: izvor aplikacije je u repou', () => {
  assert.ok(existsSync('demoi/dellshop/src/App.jsx'))
  assert.ok(existsSync('demoi/dellshop/pripremi.mjs'))
})
