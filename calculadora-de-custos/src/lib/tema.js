/* Tema claro/escuro. Preferencia de aparencia fica no proprio aparelho — nao
   faz sentido levar para o banco e impor o tema de um aparelho ao outro. */

import { useEffect, useState } from 'react'

const CHAVE = 'custos:tema'

function temaInicial() {
  const salvo = window.localStorage.getItem(CHAVE)
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'claro'
  return 'escuro'
}

export function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema === 'claro' ? 'light' : 'dark')
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', tema === 'claro' ? '#f6f8fc' : '#0a0f1c')
}

export function temaSalvo() {
  try {
    return temaInicial()
  } catch {
    return 'escuro'
  }
}

export function useTema() {
  const [tema, setTema] = useState(temaSalvo)

  useEffect(() => {
    aplicarTema(tema)
    window.localStorage.setItem(CHAVE, tema)
  }, [tema])

  return { tema, alternar: () => setTema((t) => (t === 'claro' ? 'escuro' : 'claro')) }
}
