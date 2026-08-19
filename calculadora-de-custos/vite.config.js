import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site proprio, servido na raiz do dominio, com rotas limpas (/produtos).
// O vercel.json reescreve tudo para index.html, que e o que um app de pagina
// unica precisa para o usuario poder recarregar em qualquer rota.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200,
  },
})
