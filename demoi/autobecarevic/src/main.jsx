import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { KorpaProvider } from './korpa.jsx'
import { ucitajKatalog } from './podaci.js'
import './stil.css'

ucitajKatalog()

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <BrowserRouter basename="/demo-autobecarevic">
      <KorpaProvider>
        <App />
      </KorpaProvider>
    </BrowserRouter>
  </StrictMode>,
)
