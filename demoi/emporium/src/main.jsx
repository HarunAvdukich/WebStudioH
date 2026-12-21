import { createRoot, hydrateRoot } from 'react-dom/client'
import './stil.css'
import { App } from './App'

const e = document.getElementById('app')
if (e.childElementCount) hydrateRoot(e, <App />)
else createRoot(e).render(<App />)
