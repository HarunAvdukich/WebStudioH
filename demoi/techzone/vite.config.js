// Demo web shopa za TechZone (Sarajevo, računarska oprema). Gradi se u public/demo-techzone,
// a sajt Hunara ga objavi kao statične fajlove (Netlify rewrite u netlify.toml).
// npm run demo:techzone (build) ili npm run demo:techzone:dev
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-techzone', import.meta.url))
const TIP = { '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' }

// U razvoju služi podatke i slike iz public/demo-techzone.
const podaci = {
  name: 'techzone-podaci',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const m = req.url.match(/^\/demo-techzone\/((podaci|slike)\/[^?]+)/)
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
  base: '/demo-techzone/',
  plugins: [react(), podaci],
  publicDir: false,
  build: { outDir: izlaz, emptyOutDir: false, assetsDir: 'app' },
  server: { port: 5189, strictPort: true },
})
