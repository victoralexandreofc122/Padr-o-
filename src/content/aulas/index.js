/* ==========================================================================
   Growth OS — Registro de aulas
   Cada arquivo desta pasta exporta uma aula como default. O import.meta.glob
   do Vite recolhe todos automaticamente: criar um arquivo novo basta.
   ========================================================================== */

import { ORDEM_AULAS } from '../trilha.js'

const modulos = import.meta.glob('./[0-9]*.js', { eager: true })

const brutas = Object.values(modulos)
  .map((m) => m.default)
  .filter(Boolean)

/** Aulas na ordem definida pela trilha (as fora da trilha vão para o fim). */
export const AULAS = brutas.slice().sort((a, b) => {
  const ia = ORDEM_AULAS.indexOf(a.id)
  const ib = ORDEM_AULAS.indexOf(b.id)
  return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib)
})

export const AULAS_POR_ID = Object.fromEntries(AULAS.map((a) => [a.id, a]))

export function getAula(id) {
  return AULAS_POR_ID[id] || null
}

export function aulasDaEtapa(etapaId) {
  return AULAS.filter((a) => a.etapa === etapaId)
}
