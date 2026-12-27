// Emporium Nekretnine (Brčko), raniji izgled "Izlog" sa izmjenama od 24. 12. 2026. Drugi link za poređenje, vidi demoi/emporium. Gradi se u public/demo-emporium-2,
// a sajt Hunara ga objavi kao statične fajlove (Netlify rewrite u netlify.toml).
// npm run demo:emporium-2 (build) ili npm run demo:emporium-2:dev
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-emporium-2', import.meta.url))
const javno = fileURLToPath(new URL('../../public', import.meta.url))
const TIP = { '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' }

// Oglasi, podaci i slike su zajednički sa prvom skicom (public/demo-emporium); ovdje su samo slike prvog ekrana.
const podaci = {
  name: 'emporium-podaci',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const m = req.url.match(/^\/(demo-emporium(?:-2)?\/(?:podaci|slike|velike|ekskluzivno|tim|plocice|karta|logo-|ikona)[^?]+)/)
      if (!m) return next()
      const f = join(javno, decodeURIComponent(m[1]))
      if (!existsSync(f) || !statSync(f).isFile()) return next()
      res.setHeader('Content-Type', TIP[extname(f)] || 'application/octet-stream')
      createReadStream(f).pipe(res)
    })
  },
}

export default defineConfig({
  root: ovdje,
  base: '/demo-emporium-2/',
  plugins: [react(), podaci],
  publicDir: false,
  build: { outDir: izlaz, emptyOutDir: false, assetsDir: 'app' },
  server: { port: 5196, strictPort: true },
})
