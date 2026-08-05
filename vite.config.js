import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' garante que o build funcione no GitHub Pages, em subpasta
// ou aberto de qualquer diretorio, sem configuracao extra.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1500,
  },
})
