// Besplatna provjera sajta (/provjera): GET /api/provjera?url=firma.ba. Dohvati početnu stranicu,
// mapu sajta i vrati nalaze iz src/lib/provjera.js. Ništa se ne čuva. Zaštita: samo javne adrese
// (DNS se provjerava prije svakog skoka), najviše 3 preusmjeravanja, 6 s i 1,5 MB po dohvatu;
// odgovor za istu adresu čuva CDN deset minuta, pa jedna stranica ne može opteretiti tuđi sajt.
import { lookup } from 'node:dns/promises'
import { analiziraj, jeJavnaIp, normalizirajAdresu } from '../../src/lib/provjera.js'

const MAX_BAJTOVA = 1_500_000
const KORISNIK = 'HunarProvjera/1.0 (+https://hunar.ba/provjera)'

async function javan(host) {
  try {
    const adrese = await lookup(host, { all: true })
    return adrese.length > 0 && adrese.every((a) => jeJavnaIp(a.address))
  } catch {
    return false
  }
}

// Dohvat sa ručnim preusmjeravanjem, da se svaki skok provjeri.
async function dohvati(adresa, ogranicenje = MAX_BAJTOVA) {
  let url = adresa
  for (let skok = 0; skok < 4; skok++) {
    const u = new URL(url)
    if (!normalizirajAdresu(url) || !(await javan(u.hostname))) throw new Error('adresa nije dozvoljena')
    const r = await fetch(url, {
      redirect: 'manual',
      signal: AbortSignal.timeout(6000),
      headers: { 'User-Agent': KORISNIK, Accept: 'text/html,application/xhtml+xml', 'Accept-Encoding': 'gzip, br' },
    })
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
      url = new URL(r.headers.get('location'), url).toString()
      continue
    }
    const dijelovi = []
    let ukupno = 0
    for await (const dio of r.body ?? []) {
      ukupno += dio.length
      if (ukupno > ogranicenje) break
      dijelovi.push(dio)
    }
    return { r, url, tijelo: Buffer.concat(dijelovi).toString('utf8') }
  }
  throw new Error('previše preusmjeravanja')
}

const odgovor = (tijelo, status = 200, kes = false) =>
  Response.json(tijelo, {
    status,
    headers: {
      'Cache-Control': kes ? 'public, max-age=300' : 'no-store',
      ...(kes ? { 'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=600' } : {}),
      'X-Robots-Tag': 'noindex',
    },
  })

export default async (req) => {
  const adresa = normalizirajAdresu(new URL(req.url).searchParams.get('url'))
  if (!adresa) return odgovor({ greska: 'adresa' }, 400)
  const t0 = Date.now()
  let stranica
  try {
    stranica = await dohvati(adresa)
  } catch {
    return odgovor({ greska: 'nedostupno' }, 502)
  }
  const ms = Date.now() - t0
  const { r, url, tijelo } = stranica
  if (r.status >= 400) return odgovor({ greska: 'status', status: r.status }, 502)
  if (!/html/i.test(r.headers.get('content-type') || '')) return odgovor({ greska: 'nije-stranica' }, 422)

  let sitemap = null
  try {
    const m = await dohvati(new URL('/sitemap.xml', url).toString(), 20_000)
    sitemap = m.r.status === 200 && /<urlset|<sitemapindex/i.test(m.tijelo)
  } catch {
    sitemap = false
  }

  const rezultat = analiziraj(tijelo, {
    url,
    ms,
    bajtova: Buffer.byteLength(tijelo),
    kompresija: /gzip|br|deflate|zstd/i.test(r.headers.get('content-encoding') || ''),
    sitemap,
  })
  return odgovor({ adresa: url, provjereno: new Date().toISOString(), ...rezultat }, 200, true)
}

export const config = { path: '/api/provjera' }
