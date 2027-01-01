/** Vite setup: React, Tailwind, the same minimum browsers as Tailwind 4, and a proxy to the local API during development. The size limit leaves room for Three.js, which loads on its own. */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    target: ['chrome111', 'firefox128', 'safari16.4'],
    chunkSizeWarningLimit: 600,
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      }
    }
  }
})
