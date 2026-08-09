import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { aplicarTema } from './lib/tema.js'
import { KEYS, readKey } from './lib/storage.js'

// Os tokens e os componentes base vêm do Growth OS: mesma linguagem visual,
// paleta própria (custos.css redefine a marca sobre data-app="custos").
import '../src/styles/tokens.css'
import '../src/styles/base.css'
import '../src/styles/layout.css'
import '../src/styles/print.css'
import './styles/custos.css'

document.documentElement.setAttribute('data-app', 'custos')
aplicarTema(readKey(KEYS.tema, null) === 'claro' ? 'claro' : 'escuro')

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
