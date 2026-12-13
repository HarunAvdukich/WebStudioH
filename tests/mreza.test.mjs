// Unutrašnje veze: svaka veza vodi na stranicu koja postoji, a svaka stranica ima put do skice.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const { povezano, TEME, UZ_CLANAK } = await import('../src/stranice/mreza.js')
const { gradovi } = await import('../src/stranice/gradovi.js')
const { djelatnosti } = await import('../src/stranice/djelatnosti.js')
const dist = existsSync('dist/index.html')

const clanci = readdirSync('src/content/posts').filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''))

test('svaki članak iz mreže veza postoji', () => {
  const slugovi = new Set([...Object.values(TEME).flat(), ...Object.keys(UZ_CLANAK), ...Object.values(UZ_CLANAK).flat()])
  for (const s of slugovi) assert.ok(clanci.includes(s), `članak ${s} ne postoji`)
})

test('svaki kontekst daje najmanje tri članka bez samog sebe i bez duplikata', () => {
  const konteksti = [
    ...gradovi.map((g) => ({ tip: 'grad', g })),
    ...djelatnosti.map((d) => ({ tip: 'djelatnost', d })),
    ...clanci.map((slug) => ({ tip: 'clanak', slug })),
    { tip: 'izrada' }, { tip: 'provjera' }, { tip: 'cijene' },
  ]
  for (const k of konteksti) {
    const v = povezano(k)
    const ime = k.tip + ':' + (k.g?.slug || k.d?.slug || k.slug || '')
    assert.ok(v.clanci.length >= 3, `${ime}: premalo članaka`)
    assert.equal(new Set(v.clanci).size, v.clanci.length, `${ime}: duplikat`)
    if (k.slug) assert.ok(!v.clanci.includes(k.slug), `${ime}: veza na samog sebe`)
    for (const s of v.clanci) assert.ok(clanci.includes(s), `${ime}: ${s}`)
    if (k.d) assert.ok(!v.djelatnosti.some((x) => x.slug === k.d.slug), `${ime}: ista djelatnost`)
  }
})

test('svaki članak je u llms.txt', () => {
  const llms = readFileSync('public/llms.txt', 'utf8')
  for (const s of clanci) assert.ok(llms.includes(`https://hunar.ba/savjeti/${s}`), `${s} nije u llms.txt`)
})

test('svaki članak je dovoljno dug, ima naslov i opis, a bez dugih crta', () => {
  for (const s of clanci) {
    const raw = readFileSync(`src/content/posts/${s}.md`, 'utf8')
    assert.match(raw, /^---\r?\ntitle: ".+"/, s)
    assert.match(raw, /\nexcerpt: ".{60,200}"/, `${s}: excerpt`)
    assert.doesNotMatch(raw, /[—–]/, `${s}: duga crta`)
  }
})

test('izgrađene stranice sadrže blok Povezano sa skicom i provjerom', { skip: !dist }, () => {
  const probe = ['dist/izrada-web-stranica/sarajevo.html', 'dist/web-stranice-za/autoservise.html', 'dist/savjeti/web-shop-ili-olx.html', 'dist/izrada-web-shopa.html', 'dist/cijene.html']
  for (const f of probe) {
    const html = readFileSync(f, 'utf8')
    assert.match(html, /href="\/skica"/, `${f}: skica`)
    assert.match(html, /href="\/provjera"/, `${f}: provjera`)
  }
})

test('svaki članak u dist-u dobije veze na skicu, a bar jedna vodi na grad ili djelatnost', { skip: !dist }, () => {
  for (const s of clanci) {
    const html = readFileSync(`dist/savjeti/${s}.html`, 'utf8')
    assert.match(html, /href="\/skica"/, s)
    assert.match(html, /href="\/(izrada-web-stranica|web-stranice-za)\//, `${s}: veza na grad ili djelatnost`)
  }
})
