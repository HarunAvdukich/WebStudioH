import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { KorpaProvider } from './korpa.jsx'
import { MjeraProvider } from './mjera.jsx'
import { ucitajKatalog } from './podaci.js'
import './stil.css'

ucitajKatalog()

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <BrowserRouter basename="/demo-nino1805">
      <MjeraProvider><KorpaProvider>
        <App />
      </KorpaProvider></MjeraProvider>
    </BrowserRouter>
  </StrictMode>,
)
