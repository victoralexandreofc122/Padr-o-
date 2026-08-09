/* Custos & Preco — tema claro/escuro (namespace proprio, ver storage.js) */

import { useEffect, useState } from 'react'
import { KEYS, readKey, writeKey } from './storage.js'

function temaInicial() {
  const salvo = readKey(KEYS.tema, null)
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: light)').matches
  ) {
    return 'claro'
  }
  return 'escuro'
}

export function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema === 'claro' ? 'light' : 'dark')
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', tema === 'claro' ? '#f6f8fc' : '#0a0f1c')
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    aplicarTema(tema)
    writeKey(KEYS.tema, tema)
  }, [tema])

  return { tema, alternar: () => setTema((t) => (t === 'claro' ? 'escuro' : 'claro')) }
}
