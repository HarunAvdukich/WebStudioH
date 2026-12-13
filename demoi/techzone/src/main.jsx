import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { Stanje } from './stanje.jsx'
import { ucitajKatalog } from './podaci.js'
import './stil.css'

ucitajKatalog()

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <BrowserRouter basename="/demo-techzone">
      <Stanje>
        <App />
      </Stanje>
    </BrowserRouter>
  </StrictMode>,
)
