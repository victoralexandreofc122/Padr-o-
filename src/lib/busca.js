/* ==========================================================================
   Growth OS — Busca global (client-side, sem dependencias)
   ========================================================================== */

import { INDICE } from '../content/indice.js'
import { normalizar } from './format.js'

// Pre-normaliza uma vez; a busca roda a cada tecla digitada.
const INDICE_NORM = INDICE.map((item) => ({
  ...item,
  _titulo: normalizar(item.titulo),
  _texto: normalizar(item.texto),
}))

const PESO_TIPO = {
  Aula: 3,
  Tema: 3,
  Caso: 2,
  KPI: 2,
  Material: 2,
  Exercício: 1,
  Teste: 1,
  Glossário: 1,
}

/**
 * Busca por todos os termos (AND). Pontua titulo acima de corpo e
 * casamento de palavra inteira acima de casamento parcial.
 */
export function buscar(consulta, { limite = 20 } = {}) {
  const q = normalizar(consulta).trim()
  if (q.length < 2) return []

  const termos = q.split(/\s+/).filter(Boolean)

  const resultados = []
  for (const item of INDICE_NORM) {
    let pontos = 0
    let casouTudo = true

    for (const termo of termos) {
      const noTitulo = item._titulo.includes(termo)
      const noTexto = item._texto.includes(termo)

      if (!noTitulo && !noTexto) {
        casouTudo = false
        break
      }
      if (noTitulo) {
        pontos += item._titulo.startsWith(termo) ? 60 : 35
        if (new RegExp(`\\b${escapar(termo)}\\b`).test(item._titulo)) pontos += 15
      }
      if (noTexto) {
        pontos += 4
        if (new RegExp(`\\b${escapar(termo)}\\b`).test(item._texto)) pontos += 3
      }
    }

    if (!casouTudo) continue
    pontos += PESO_TIPO[item.tipo] || 0
    resultados.push({ ...item, pontos })
  }

  return resultados.sort((a, b) => b.pontos - a.pontos).slice(0, limite)
}

function escapar(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Trecho do texto ao redor do primeiro termo encontrado. */
export function trecho(item, consulta, tamanho = 120) {
  const q = normalizar(consulta).split(/\s+/)[0]
  const idx = normalizar(item.texto).indexOf(q)
  if (idx === -1) return item.texto.slice(0, tamanho) + '…'
  const inicio = Math.max(0, idx - 40)
  return (
    (inicio > 0 ? '…' : '') +
    item.texto.slice(inicio, inicio + tamanho).trim() +
    '…'
  )
}

export const TOTAL_INDEXADO = INDICE.length
