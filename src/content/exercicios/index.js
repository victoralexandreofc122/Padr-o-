/* ==========================================================================
   Growth OS — Registro de exercícios
   Um arquivo por exercício; o import.meta.glob recolhe todos automaticamente.
   ========================================================================== */

import { ETAPAS } from '../trilha.js'

const modulos = import.meta.glob('./[0-9]*.js', { eager: true })

const ordemEtapa = Object.fromEntries(ETAPAS.map((e, i) => [e.id, i]))

export const EXERCICIOS = Object.values(modulos)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => {
    const ia = ordemEtapa[a.etapa] ?? 99
    const ib = ordemEtapa[b.etapa] ?? 99
    if (ia !== ib) return ia - ib
    return (a.ordem ?? 0) - (b.ordem ?? 0)
  })

export const EXERCICIOS_POR_ID = Object.fromEntries(
  EXERCICIOS.map((e) => [e.id, e])
)

export function exerciciosDaEtapa(etapaId) {
  return EXERCICIOS.filter((e) => e.etapa === etapaId)
}
