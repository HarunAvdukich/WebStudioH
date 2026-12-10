import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))

export default defineConfig({
  root: path('.'),
  base: '/demo-bravarija-maric/',
  publicDir: path('../../public/demo-bravarija-maric'),
  plugins: [react()],
  build: {
    outDir: path('../../dist/demo-bravarija-maric'),
    emptyOutDir: false,
    copyPublicDir: false,
    assetsDir: 'app',
  },
  server: { port: 5190, strictPort: true },
})