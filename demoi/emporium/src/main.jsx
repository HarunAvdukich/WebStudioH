import { createRoot, hydrateRoot } from 'react-dom/client'
import './stil.css'
import { App } from './App'
import { putanja } from './put'
import { ozivljavanje } from './ulaz'

// Početna je unaprijed iscrtana i samo se oživi. Ostale stranice dobiju isti index.html, pa se crtaju iznova.
const e = document.getElementById('app')
if (e.childElementCount && putanja(location.pathname).s === 'pocetna') { ozivljavanje(true); hydrateRoot(e, <App />) }
else { e.textContent = ''; createRoot(e).render(<App />) }
