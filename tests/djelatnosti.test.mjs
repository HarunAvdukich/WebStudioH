import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const { djelatnosti, putDjelatnosti, opisDjelatnosti, naslovDjelatnosti } = await import('../src/stranice/djelatnosti.js')
const { skicaVrste } = await import('../src/skicaVrste.js')
const dist = existsSync('dist/index.html')

test('svaka djelatnost ima svoj tekst, pitanja i postojeću vrstu skice', () => {
  const tekstovi = new Set()
  for (const d of djelatnosti) {
    assert.ok(skicaVrste.some((v) => v.id === d.vrsta), `${d.slug}: vrsta`)
    assert.ok(d.ima.length >= 4 && d.pitanja.length >= 2, d.slug)
    assert.ok(naslovDjelatnosti(d).length <= 60 && opisDjelatnosti(d).length <= 160, `${d.slug}: meta`)
    assert.doesNotMatch(JSON.stringify(d), /[—–]/, `${d.slug}: duga crta`)
    tekstovi.add(d.kupci).add(d.uvod)
  }
  assert.equal(tekstovi.size, djelatnosti.length * 2)
})

test('stranice djelatnosti su izgrađene, u sitemapu, sa FAQPage i vezom na cijene', { skip: !dist }, () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
  const llms = readFileSync('public/llms.txt', 'utf8')
  for (const d of djelatnosti) {
    const put = putDjelatnosti(d)
    const f = `dist${put}.html`
    assert.ok(existsSync(f), `${put} nije izgrađena`)
    const html = readFileSync(f, 'utf8')
    assert.ok(sitemap.includes(`https://hunar.ba${put}`), `${put} nije u sitemapu`)
    assert.ok(llms.includes(`https://hunar.ba${put}`), `${put} nije u llms.txt`)
    assert.match(html, /"@type":"FAQPage"/, put)
    assert.match(html, /href="\/cijene"/, put)
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${put}: h1`)
  }
})

test('registar na početnoj vodi na postojeće stranice', { skip: !dist }, () => {
  const html = readFileSync('dist/index.html', 'utf8')
  for (const d of djelatnosti) assert.ok(html.includes(`href="${putDjelatnosti(d)}"`), `registar ne vodi na ${d.slug}`)
})
