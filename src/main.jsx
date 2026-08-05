import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { aplicarTema } from './lib/tema.js'
import { KEYS, readKey } from './lib/storage.js'

import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/charts.css'
import './styles/componentes.css'
import './styles/print.css'

// Aplica o tema antes do primeiro render para evitar o "flash" de cor errada.
aplicarTema(readKey(KEYS.tema, null) === 'claro' ? 'claro' : 'escuro')

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
