# Snimci puta kupca za /web-stranice-za/<djelatnost> i gradove: tri telefona iz našeg šablona
# demoskica.html (prvi ekran, ponuda sa cijenama, potvrda). Firme su izmišljene.
# Pokretanje: npm run build, zatim poslužiti dist na portu i
#   py scripts/snimci-djelatnosti.py http://localhost:4783
# Poslije izmjene src/skicaVrste.js snimiti ponovo. Uz to snima i tri probna sistema za Radove
# (public/radovi/proba-*.webp); samo jedno: dodati ime djelatnosti ili 'probe' na kraj.
import asyncio, io, json, re, subprocess, sys
from datetime import datetime
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

BAZA = sys.argv[1].rstrip('/')
SAMO = set(sys.argv[2:])
IZLAZ = Path('public/djelatnosti')
IZLAZ.mkdir(exist_ok=True)
SAT = datetime(2027, 1, 12, 9, 10)  # utorak, radno vrijeme svih primjera
SIRINA, VISINA = 390, 780
CSS = '.hunar,.poziv-dno,dialog{display:none!important}body{padding:0!important}#app>header{position:static!important}html{scroll-behavior:auto!important}'

skripta = "import('./src/stranice/djelatnosti.js').then(m=>console.log(JSON.stringify(m.djelatnosti.map(d=>({slug:d.slug,vrsta:d.vrsta,ime:d.primjer})))))"
LISTA = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', skripta], text=True, encoding='utf8'))


PROBE = [
    ('proba-raspored', '/demo-termini.html#raspored', ''),
    ('proba-karte', '/demo-prevoz.html', ''),
    ('proba-kalkulator', '/kalkulator-registracije.html', '.hunar,.demo-traka{display:none!important}'),
]


async def slika(p, ime, izlaz=IZLAZ):
    b = await p.screenshot()
    im = Image.open(io.BytesIO(b)).convert('RGB').resize((480, 960), Image.LANCZOS)
    im.save(izlaz / f'{ime}.webp', quality=74, method=6)


async def do_vrha(p, sel, odmak=18):
    await p.evaluate('([s,o])=>{const e=document.querySelector(s);scrollTo(0,e.getBoundingClientRect().top+scrollY-o)}', [sel, odmak])
    await p.wait_for_timeout(120)


async def jedna(b, brana, d):
    async with brana:
        p = await b.new_page(viewport={'width': SIRINA, 'height': VISINA}, device_scale_factor=2, reduced_motion='reduce')
        await p.route('**/*', lambda r: r.continue_() if r.request.url.startswith((BAZA, 'data:')) else r.abort())
        await p.clock.set_fixed_time(SAT)
        await p.goto(f"{BAZA}/demoskica.html?vrsta={d['vrsta']}&ime={d['ime']}")
        await p.add_style_tag(content=CSS)
        await p.wait_for_timeout(250)
        await slika(p, d['slug'] + '-1')
        akcija = await p.evaluate("document.querySelector('.hero .dugme').getAttribute('href')")
        usluge = await p.query_selector('#usluge')
        await do_vrha(p, '#usluge h2' if usluge else akcija + ' h2')
        if not usluge:
            plus = await p.query_selector_all(akcija + ' .kolicina button:last-child')
            for x in plus[:2]:
                await x.click()
        await slika(p, d['slug'] + '-2')
        dijelovi = p.locator(akcija)
        grupe = await dijelovi.locator('.izbori').count()
        for i in range(grupe):
            g = dijelovi.locator('.izbori').nth(i).locator('button:not([disabled])')
            if await g.count():
                await g.nth(min(1, await g.count() - 1)).click()
        for i in range(await dijelovi.locator('.izbori').count()):
            g = dijelovi.locator('.izbori').nth(i)
            if not await g.locator('[aria-pressed="true"]').count():
                await g.locator('button:not([disabled])').first.click()
        for x in await dijelovi.locator('input, textarea').all():
            tip = await x.get_attribute('type')
            await x.fill('061\u00a0000\u00a0000' if tip == 'tel' else 'Amra' if (await x.get_attribute('autocomplete')) == 'name' else 'Primjer')
        if await dijelovi.locator('option', has_text='19:00').count():
            await dijelovi.locator('select').first.select_option('19:00')
        await dijelovi.locator('button.dugme').last.click()
        await p.wait_for_selector(akcija + ' .potvrda', timeout=4000)
        await do_vrha(p, akcija + ' h2')
        await slika(p, d['slug'] + '-3')
        await p.close()
        print(d['slug'], 'u redu')


async def proba(b, ime, put, css):
    p = await b.new_page(viewport={'width': SIRINA, 'height': VISINA}, device_scale_factor=2, reduced_motion='reduce')
    await p.route('**/*', lambda r: r.continue_() if r.request.url.startswith((BAZA, 'data:')) else r.abort())
    await p.clock.set_fixed_time(SAT)
    await p.goto(BAZA + put)
    if css:
        await p.add_style_tag(content=css)
    await p.wait_for_timeout(600)
    await slika(p, ime, Path('public/radovi'))
    await p.close()
    print(ime, 'u redu')


async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        brana = asyncio.Semaphore(5)
        r = await asyncio.gather(*[jedna(b, brana, d) for d in LISTA if not SAMO or d['slug'] in SAMO], return_exceptions=True)
        for x in r:
            if x:
                print('GREŠKA', str(x)[:300])
        if not SAMO or 'probe' in SAMO:
            await asyncio.gather(*[proba(b, *x) for x in PROBE])
        await b.close()


asyncio.run(main())
