import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ProvedorDeSessao } from './lib/auth.jsx'
import { ProvedorDeDados } from './lib/dados.jsx'
import { aplicarTema, temaSalvo } from './lib/tema.js'

import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/custos.css'
import './styles/print.css'

document.documentElement.setAttribute('data-app', 'custos')
// Antes do primeiro render, para a tela não piscar na cor errada.
aplicarTema(temaSalvo())

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ProvedorDeSessao>
        <ProvedorDeDados>
          <App />
        </ProvedorDeDados>
      </ProvedorDeSessao>
    </BrowserRouter>
  </React.StrictMode>
)
