// Demo sajta za Emporium Nekretnine (Brčko), samo početna. Gradi se u public/demo-emporium,
// a sajt Hunara ga objavi kao statične fajlove (Netlify rewrite u netlify.toml).
// npm run demo:emporium (build) ili npm run demo:emporium:dev
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-emporium', import.meta.url))
const TIP = { '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' }

// U razvoju služi podatke i slike iz public/demo-emporium.
const podaci = {
  name: 'emporium-podaci',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const m = req.url.match(/^\/demo-emporium\/((podaci|slike|velike|tim|soba|ekskluzivno|logo-|ikona|karta|plocice)[^?]+)/)
      if (!m) return next()
      const f = join(izlaz, decodeURIComponent(m[1]))
      if (!existsSync(f) || !statSync(f).isFile()) return next()
      res.setHeader('Content-Type', TIP[extname(f)] || 'application/octet-stream')
      createReadStream(f).pipe(res)
    })
  },
}

export default defineConfig({
  root: ovdje,
  base: '/demo-emporium/',
  plugins: [react(), podaci],
  publicDir: false,
  build: { outDir: izlaz, emptyOutDir: false, assetsDir: 'app' },
  server: { port: 5192, strictPort: true },
})
