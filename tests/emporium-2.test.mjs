// Raniji izgled skice za Emporium Nekretnine (demoi/emporium-2), drugi link za poređenje.
// Podatke, pravila i brojeve provjerava tests/emporium.test.mjs, jer su zajednički; ovdje je samo ono što je ovdje drugačije.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { putanja, linkNekretnine } from '../demoi/emporium-2/src/put.js'

const html = readFileSync('public/demo-emporium-2/index.html', 'utf8')
const izvor = (f) => readFileSync(`demoi/emporium-2/src/${f}`, 'utf8')
const poc = JSON.parse(izvor('pocetni.json')), prva = JSON.parse(readFileSync('demoi/emporium/src/pocetni.json', 'utf8'))
const tekst = html.replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ')

test('emporium-2: noindex, unaprijed iscrtan i svaki fajl postoji', () => {
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.match(tekst, /Šta tražite u Brčkom\?/)
  assert.ok(gzipSync(html).length < 24 * 1024, `${gzipSync(html).length}`)
  const fajlovi = [...html.matchAll(/(?:src|href)="(\/demo-emporium(?:-2)?\/[^"#?]+\.\w+)"/g)].map((m) => m[1])
  assert.ok(fajlovi.length > 20)
  for (const f of new Set(fajlovi)) assert.ok(existsSync('public' + f), `nema ${f}`)
})

test('emporium-2: linkovi ostaju u ovoj verziji, a adrese rade', () => {
  for (const [, h] of html.matchAll(/<a [^>]*href="(\/demo-emporium[^"]*)"/g)) assert.ok(h.startsWith('/demo-emporium-2'), h)
  assert.deepEqual(putanja('/demo-emporium-2/'), { s: 'pocetna' })
  assert.deepEqual(putanja('/demo-emporium-2/nekretnine'), { s: 'ponuda' })
  assert.deepEqual(putanja('/demo-emporium-2/sacuvane'), { s: 'sacuvane' })
  assert.deepEqual(putanja('/demo-emporium-2/o-nama'), { s: 'o-nama' })
  assert.deepEqual(putanja('/demo-emporium-2/nekretnina/48202'), { s: 'nekretnina', id: 48202 })
  assert.equal(linkNekretnine({ id: 48202 }), '/demo-emporium-2/nekretnina/48202')
  assert.match(readFileSync('netlify.toml', 'utf8'), /from = "\/demo-emporium-2\/\*"\s+to = "\/demo-emporium-2\/index\.html"\s+status = 200/)
  assert.match(readFileSync('scripts/zaglavlja.mjs', 'utf8'), /'\/demo-emporium-2\/\*', emporium/)
})

test('emporium-2: nema računanja provizije i zarade', () => {
  const sve = readdirSync('demoi/emporium-2/src').filter((f) => /\.(jsx?|css)$/.test(f)).map(izvor).join('\n')
  assert.doesNotMatch(sve + tekst, /proviz|ostaje vama|vama ostaje|avans/i)
  assert.match(tekst, /Vodimo Vas do isplate/)
})

test('emporium-2: iste ekskluzivne kao u prvoj, a dugmad na telefonu u istom redu', () => {
  assert.deepEqual(poc.ekskluzivno, prva.ekskluzivno)
  assert.deepEqual(poc.broj, prva.broj)
  const s = html.slice(html.indexOf('id="ekskluzivno"'), html.indexOf('id="ponuda"'))
  for (const x of poc.ekskluzivno) assert.ok(s.includes(`href="/demo-emporium-2/nekretnina/${x.id}"`), `${x.id}`)
  for (const v of ['emporium', 'emporium-2']) {
    const css = readFileSync(`demoi/${v}/src/stil.css`, 'utf8')
    assert.match(css, /\.eks-tel article\{[^}]*flex-direction:column/)
    // Meni zauzme ekran i stranica iza njega stoji.
    assert.match(css, /html:has\(\.meni\[open\]\)\{overflow:hidden\}/)
  }
})
