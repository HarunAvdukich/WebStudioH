import App from './App.jsx'
import Home from './pages/Home.jsx'
import { izrada } from './stranice/izrada.js'
import { gradovi, putGrada } from './stranice/gradovi.js'
import { djelatnosti, putDjelatnosti } from './stranice/djelatnosti.js'
import * as radovi from './stranice/radovi.js'
import * as usluge from './stranice/usluge.js'
import * as cijene from './stranice/cijene.js'

const komponenta = ({ default: Component }) => ({ Component })
const saPodacima = (props) => ({ default: Stranica }) => ({ Component: () => <Stranica {...props} /> })

// Tekst i komponenta tražene podstranice stižu zajedno, tek kad se otvori.
const saTekstom = async (stranica, tekst) => {
  const [modul, t] = await Promise.all([stranica, tekst])
  return saPodacima({ t })(modul)
}

export const routes = [
  {
    path: '/',
    element: <App />,
    entry: 'src/App.jsx',
    children: [
      { index: true, element: <Home /> },
      { path: 'en', lazy: () => import('./pages/HomeEn.jsx').then(komponenta) },
      { path: 'o-nama', lazy: () => saTekstom(import('./pages/ONama.jsx'), import('./stranice/o-hunaru.js')) },
      { path: 'en/about', lazy: () => saTekstom(import('./pages/ONama.jsx'), import('./stranice/o-hunaru.en.js')) },
      { path: 'usluge', lazy: () => import('./pages/Usluge.jsx').then(saPodacima({ t: usluge })) },
      ...izrada.map(t => ({ path: t.put.slice(1), lazy: () => import('./pages/Izrada.jsx').then(saPodacima({ t })) })),
      ...gradovi.map(g => ({ path: putGrada(g).slice(1), lazy: () => import('./pages/Grad.jsx').then(saPodacima({ g })) })),
      ...djelatnosti.map(d => ({ path: putDjelatnosti(d).slice(1), lazy: () => import('./pages/Djelatnost.jsx').then(saPodacima({ d })) })),
      { path: 'en/services', lazy: () => saTekstom(import('./pages/Usluge.jsx'), import('./stranice/usluge.en.js')) },
      { path: 'radovi', lazy: () => import('./pages/Radovi.jsx').then(saPodacima({ t: radovi })) },
      { path: 'en/work', lazy: () => saTekstom(import('./pages/Radovi.jsx'), import('./stranice/radovi.en.js')) },
      {
        path: 'radovi/:slug',
        lazy: () => import('./pages/Studija.jsx').then(saPodacima({ t: radovi })),
        getStaticPaths: () => radovi.radovi.map((r) => `radovi/${r.slug}`),
      },
      {
        path: 'en/work/:slug',
        lazy: () => saTekstom(import('./pages/Studija.jsx'), import('./stranice/radovi.en.js')),
        getStaticPaths: async () => (await import('./stranice/radovi.en.js')).radovi.map((r) => `en/work/${r.slug}`),
      },
      { path: 'cijene', lazy: () => import('./pages/Cijene.jsx').then(saPodacima({ t: cijene })) },
      { path: 'en/pricing', lazy: () => saTekstom(import('./pages/Cijene.jsx'), import('./stranice/cijene.en.js')) },
      { path: 'savjeti', lazy: () => import('./pages/Savjeti.jsx').then(komponenta) },
      { path: 'olx', lazy: () => import('./pages/Olx.jsx').then(komponenta) },
      { path: 'zakazivanje', lazy: () => import('./pages/Zakazivanje.jsx').then(komponenta) },
      { path: 'ai-asistent', lazy: () => import('./pages/Ai.jsx').then(komponenta) },
      { path: 'skica', lazy: () => import('./pages/Skica.jsx').then(komponenta) },
      { path: 'provjera', lazy: () => import('./pages/Provjera.jsx').then(komponenta) },
      // Skrivena evidencija rada za klijenta: van menija, sitemapa i indeksa (vidi src/pages/Sati.jsx).
      { path: 'sati', lazy: () => import('./pages/Sati.jsx').then(komponenta) },
      {
        path: 'savjeti/:slug',
        lazy: () => import('./pages/Clanak.jsx').then(komponenta),
        getStaticPaths: async () => {
          const { posts } = await import('./posts.js')
          return posts.map((p) => `savjeti/${p.slug}`)
        },
      },
      { path: 'kontakt', lazy: () => saTekstom(import('./pages/Kontakt.jsx'), import('./stranice/kontakt.js')) },
      { path: 'en/contact', lazy: () => saTekstom(import('./pages/Kontakt.jsx'), import('./stranice/kontakt.en.js')) },
      { path: 'politika-privatnosti', lazy: () => saTekstom(import('./pages/Privatnost.jsx'), import('./stranice/privatnost.js')) },
      { path: 'en/privacy', lazy: () => saTekstom(import('./pages/Privatnost.jsx'), import('./stranice/privatnost.en.js')) },
      { path: '*', lazy: () => import('./pages/NotFound.jsx').then(komponenta) },
    ],
  },
]
