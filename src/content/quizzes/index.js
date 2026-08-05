/* ==========================================================================
   Growth OS — Registro de testes
   Um arquivo por teste; o import.meta.glob recolhe todos automaticamente.
   ========================================================================== */

import { ETAPAS } from '../trilha.js'

const modulos = import.meta.glob('./[0-9]*.js', { eager: true })

const ordemEtapa = Object.fromEntries(ETAPAS.map((e, i) => [e.id, i]))

export const QUIZZES = Object.values(modulos)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => {
    // Etapas na ordem da trilha; o exame final (sem etapa) vai para o fim.
    const ia = a.etapa ? ordemEtapa[a.etapa] ?? 90 : 99
    const ib = b.etapa ? ordemEtapa[b.etapa] ?? 90 : 99
    return ia - ib
  })

export const QUIZZES_POR_ID = Object.fromEntries(QUIZZES.map((q) => [q.id, q]))

export function getQuiz(id) {
  return QUIZZES_POR_ID[id] || null
}

export function quizDaEtapa(etapaId) {
  return QUIZZES.find((q) => q.etapa === etapaId) || null
}
