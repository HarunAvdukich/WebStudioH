import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { Stanje } from './stanje.jsx'
import { ucitajKatalog } from './podaci.js'
import './stil.css'
import './shop.css'

ucitajKatalog().catch(() => {})
createRoot(document.getElementById('app')).render(
  <BrowserRouter basename="/demo-kugla001">
    <Stanje><App /></Stanje>
  </BrowserRouter>,
)
