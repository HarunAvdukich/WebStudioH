import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { StanjeProvider } from './stanje.jsx'
import './stil.css'

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <BrowserRouter basename="/demo-vetanova">
      <StanjeProvider>
        <App />
      </StanjeProvider>
    </BrowserRouter>
  </StrictMode>,
)
