// Skica sajta za Veterinarsku ambulantu Vetanova (Lukavica). Gradi se u
// public/demo-vetanova, a sajt Hunara je objavi kao statične fajlove
// (Netlify rewrite u netlify.toml). npm run demo:vetanova ili demo:vetanova:dev
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-vetanova', import.meta.url))

export default defineConfig({
  root: ovdje,
  base: '/demo-vetanova/',
  plugins: [react()],
  build: { outDir: izlaz, emptyOutDir: true, assetsDir: 'app' },
  server: { port: 5181, strictPort: true },
})
