import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Build de arquivo único.
 *
 * Gera o site inteiro em um só index.html, com JS e CSS embutidos. Serve para
 * dois casos: distribuir o Growth OS como um arquivo que abre com duplo clique
 * (sem servidor, sem internet) e publicá-lo em hospedagens que aceitam apenas
 * uma página.
 *
 * O custo é perder a divisão por rota: o arquivo único carrega o acervo inteiro
 * de uma vez. Para uso na web, prefira `npm run build`.
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist-single',
    cssCodeSplit: false,
    // Inline de qualquer asset, para não sobrar arquivo solto ao lado do HTML.
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})
