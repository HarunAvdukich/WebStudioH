import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import { Stanje } from './stanje.jsx'
import Pocetna from './stranice/Pocetna.jsx'
import Katalog from './stranice/Katalog.jsx'
import Proizvod from './stranice/Proizvod.jsx'
import Slozi from './stranice/Slozi.jsx'
import Narudzba from './stranice/Narudzba.jsx'
import Potvrda from './stranice/Potvrda.jsx'
import ZaVortex from './stranice/ZaVortex.jsx'
import Nema from './stranice/Nema.jsx'
import './stil.css'

const ruter = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Pocetna /> },
      { path: '/ponuda/:kat', element: <Katalog /> },
      { path: '/proizvod/:slug', element: <Proizvod /> },
      { path: '/slozi', element: <Slozi /> },
      { path: '/narudzba', element: <Narudzba /> },
      { path: '/potvrda/:broj', element: <Potvrda /> },
      { path: '/za-vortex', element: <ZaVortex /> },
      { path: '/upit', element: <Navigate to="/narudzba" replace /> },
      { path: '*', element: <Nema /> },
    ],
  },
], { basename: '/demo-vortex' })

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <Stanje>
      <RouterProvider router={ruter} />
    </Stanje>
  </StrictMode>,
)
