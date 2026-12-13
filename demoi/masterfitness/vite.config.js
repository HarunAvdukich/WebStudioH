// Skica sajta za Master Fitness (Mostar). Gradi se u public/demo-masterfitness,
// a sajt Hunara je objavi kao statične fajlove (Netlify rewrite u netlify.toml).
// npm run demo:masterfitness ili demo:masterfitness:dev
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const ovdje = fileURLToPath(new URL('.', import.meta.url))
const izlaz = fileURLToPath(new URL('../../public/demo-masterfitness', import.meta.url))

export default defineConfig({
  root: ovdje,
  base: '/demo-masterfitness/',
  plugins: [react()],
  build: { outDir: izlaz, emptyOutDir: true, assetsDir: 'app' },
  server: { port: 5187, strictPort: true },
})
