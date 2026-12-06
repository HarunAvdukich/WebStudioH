// Skica sajta za TAXI Crnalić (Mostar). Gradi se u public/demo-taxi-crnalic,
// a sajt Hunara je objavi kao statične fajlove (Netlify rewrite u netlify.toml).
// npm run demo:taxi-crnalic ili demo:taxi-crnalic:dev
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-taxi-crnalic', import.meta.url))

export default defineConfig({
  root: ovdje,
  base: '/demo-taxi-crnalic/',
  plugins: [react()],
  build: { outDir: izlaz, emptyOutDir: true, assetsDir: 'app' },
  server: { port: 5185, strictPort: true },
})
