import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const aqui = fileURLToPath(new URL('.', import.meta.url))

// base './' garante que o build funcione no GitHub Pages, em subpasta
// ou aberto de qualquer diretorio, sem configuracao extra.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1500,
    // Dois sites no mesmo repositorio e no mesmo build: o Growth OS na raiz e
    // o Custos & Preco em /custos/. Cada um tem sua propria entrada de HTML e
    // seu proprio app; o que eles compartilham (tokens de CSS, formatacao,
    // exportacao de CSV) o Rollup coloca em um chunk comum.
    rollupOptions: {
      input: {
        principal: resolve(aqui, 'index.html'),
        custos: resolve(aqui, 'custos/index.html'),
      },
    },
  },
})
