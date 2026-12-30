// Sajt je isti od stranice do stranice: jedno zaglavlje, jedan meni na telefonu i jedno podnožje,
// i na početnoj. Do 28. 12. 2026 je početna imala svoje, pa su se razilazili.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { okvir as bs, meni as meniBs } from '../src/okvir.js'
import { okvir as en, meni as meniEn } from '../src/okvir.en.js'

const citaj = (put) => readFileSync(`dist/${put}`, 'utf8')
const BS = ['index.html', 'usluge.html', 'cijene.html', 'radovi.html', 'radovi/mrt.html', 'o-nama.html', 'savjeti.html', 'skica.html', 'kontakt.html', 'olx.html', 'zakazivanje.html', 'ai-asistent.html', 'provjera.html', 'izrada-web-stranica.html', 'politika-privatnosti.html', '404.html']
const EN = ['en.html', 'en/services.html', 'en/work.html', 'en/pricing.html', 'en/about.html', 'en/contact.html', 'en/privacy.html']

const dio = (html, oznaka, put) => {
  const m = html.match(new RegExp(`<${oznaka} class="ok-[\\s\\S]*?</${oznaka}>`))
  assert.ok(m, `${put}: nema <${oznaka}>`)
  return m[0]
}
// Razlika smije biti samo u oznaci stranice na kojoj smo i u linku na istu stranicu na drugom jeziku.
const bezMjesta = (html) => html
  .replace(/<div class="ok-jezik"[\s\S]*?<\/div>/g, '<jezik>')
  .replace(/ aria-current="page"/g, '')
  .replace(/ class="je-aktivno"/g, '')
  .replace(/ class=""/g, '')
  .replace(/:R[^:"]*:|(?<=id="|#)R[0-9a-zA-Z]*(?=u")/g, 'ID')

for (const [jezik, stranice, okvir, meni] of [['bs', BS, bs, meniBs], ['en', EN, en, meniEn]]) {
  test(`${jezik}: isto zaglavlje i podnožje na početnoj i na ostalim stranicama`, () => {
    const uzor = citaj(stranice[0])
    for (const put of stranice) {
      const html = citaj(put)
      assert.doesNotMatch(html, /\uFFFD/, put)
      for (const oznaka of ['header', 'footer']) {
        assert.equal(bezMjesta(dio(html, oznaka, put)), bezMjesta(dio(uzor, oznaka, stranice[0])), `${put}: <${oznaka}>`)
        assert.equal(html.match(new RegExp(`<${oznaka} class="ok-`, 'g')).length, 1, `${put}: <${oznaka}> više puta`)
      }
    }
  })

  test(`${jezik}: zaglavlje ima meni, BS/EN, broj telefona i dugme za meni, a podnožje sve stupce`, () => {
    const html = citaj(stranice[0])
    const zaglavlje = dio(html, 'header', stranice[0])
    for (const m of meni) assert.ok(zaglavlje.includes(`href="${m.put}"`), m.put)
    for (const r of [/hrefLang="bs"/i, /hrefLang="en"/i, /href="tel:\+387603000751"/, /aria-controls="ok-meni"/, /aria-expanded="false"/]) assert.match(zaglavlje, r)
    const podnozje = dio(html, 'footer', stranice[0])
    for (const s of okvir.podnozje.stupci) for (const l of s.linkovi) assert.ok(podnozje.includes(`href="${l.put}"`), l.put)
    for (const r of [/wa\.me\/387603000751/, /href="tel:\+387603000751"/, /mailto:info@hunar\.ba/, new RegExp(`href="${okvir.privatnost.put}"`)]) assert.match(podnozje, r)
  })
}

test('dugmad imaju isti oblik: jedno zaobljenje u okviru i na početnoj', () => {
  const oblik = (put, dio) => readFileSync(put, 'utf8').split(dio)[1].split('}')[0].match(/border-radius: ?(\d+)px/)[1]
  const uzor = oblik('src/components/naslovna/naslovna.css', '.h .dugme{')
  assert.equal(oblik('src/components/okvir/okvir.css', '.ok-dugme {'), uzor)
  for (const [put, klasa] of [['radovi/radovi.css', '.vg__kako {'], ['olx/olx.css', '.ox-snimak__dugme {'], ['naslovna/skica-uzivo.css', '.skz-poziv {']]) {
    assert.equal(oblik(`src/components/${put}`, klasa), uzor, klasa)
  }
})

test('Pizzeria Toto je među radovima na obje početne, bez recenzije koju klijent nije odobrio', () => {
  for (const [put, studija] of [['index.html', '/radovi/pizzeria-toto'], ['en.html', '/en/work/pizzeria-toto']]) {
    const html = citaj(put)
    const kartica = html.split('<article class="rad">').find((x) => x.includes(`href="${studija}"`))?.split('</article>')[0]
    assert.ok(kartica, put)
    for (const r of [/Pizzeria Toto/, /https:\/\/pizzeria-toto-wien\.com/, /<b>90<\/b>/, /pizzeria-toto-jelovnik\.webp/]) assert.match(kartica, r, put)
    assert.doesNotMatch(kartica, /<blockquote/, put)
    assert.match(html, /pizzeria-toto-mini\.webp/, `${put}: sličica na prvom ekranu telefona`)
  }
})

test('O Hunaru počinje od toga ko vodi Hunar, a mjesto za fotografiju se crta samo kad slika postoji', async () => {
  const { vlasnik, vlasnikSlika } = await import('../src/data.js')
  for (const put of ['o-nama.html', 'en/about.html']) {
    const html = citaj(put)
    assert.ok(html.match(/<h1[^>]*>(.*?)<\/h1>/s)[1].includes(vlasnik), put)
    assert.equal(html.includes('on-lice'), Boolean(vlasnikSlika), put)
    for (const slug of ['mrt', 'smarttime', 'caneras', 'pizzeria-toto']) assert.match(html, new RegExp(`/${slug}-mini\\.webp`), put)
  }
})

test('Cjenik vodi na prikazane pakete na oba jezika', () => {
  for (const put of ['cijene.html', 'en/pricing.html']) {
    const html = citaj(put)
    for (let i = 1; i <= 3; i++) {
      assert.ok(html.includes(`href="#paket-${i}"`), put)
      assert.equal(html.split(`id="paket-${i}"`).length, 2, put)
    }
  }
})

test('Radovi na oba jezika počinju konkretnim rješenjem za sva četiri klijenta', async () => {
  for (const [put, podaci] of [['radovi.html', await import('../src/stranice/radovi.js')], ['en/work.html', await import('../src/stranice/radovi.en.js')]]) {
    const html = citaj(put)
    const gotovi = podaci.radovi.filter((r) => !r.uIzradi)
    assert.equal(gotovi.length, 4)
    for (const r of gotovi) assert.ok(html.includes(`class="vg__opis">${r.rijeseno}</p>`), r.slug)
  }
})
