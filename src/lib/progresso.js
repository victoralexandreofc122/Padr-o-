/* ==========================================================================
   Growth OS — Progresso na trilha
   ========================================================================== */

import { KEYS, readKey, useStored, writeKey } from './storage.js'
import { ETAPAS, ORDEM_AULAS, TOTAL_AULAS } from '../content/trilha.js'

const VAZIO = { aulas: {}, atualizadoEm: null }

export function useProgresso() {
  const [progresso, setProgresso] = useStored(KEYS.progresso, VAZIO)
  const dados = progresso || VAZIO

  const concluida = (aulaId) => !!dados.aulas?.[aulaId]

  const marcar = (aulaId, valor = true) => {
    setProgresso((prev) => {
      const base = prev || VAZIO
      const aulas = { ...(base.aulas || {}) }
      if (valor) aulas[aulaId] = new Date().toISOString()
      else delete aulas[aulaId]
      return { ...base, aulas, atualizadoEm: new Date().toISOString() }
    })
  }

  const alternar = (aulaId) => marcar(aulaId, !concluida(aulaId))

  const concluidas = Object.keys(dados.aulas || {})
  const totalConcluidas = concluidas.length
  const pct = TOTAL_AULAS ? Math.round((totalConcluidas / TOTAL_AULAS) * 100) : 0

  const progressoEtapa = (etapaId) => {
    const etapa = ETAPAS.find((e) => e.id === etapaId)
    if (!etapa) return { feitas: 0, total: 0, pct: 0 }
    const feitas = etapa.aulas.filter((a) => concluida(a)).length
    return {
      feitas,
      total: etapa.aulas.length,
      pct: Math.round((feitas / etapa.aulas.length) * 100),
    }
  }

  // Próxima aula = primeira não concluída na ordem da trilha.
  const proximaAula = ORDEM_AULAS.find((a) => !concluida(a)) || null

  return {
    dados,
    concluida,
    marcar,
    alternar,
    totalConcluidas,
    total: TOTAL_AULAS,
    pct,
    progressoEtapa,
    proximaAula,
    reiniciar: () => setProgresso(VAZIO),
  }
}

/** Leitura sem hook — para telas que só precisam do número. */
export function lerProgresso() {
  const dados = readKey(KEYS.progresso, VAZIO) || VAZIO
  const feitas = Object.keys(dados.aulas || {}).length
  return {
    feitas,
    total: TOTAL_AULAS,
    pct: TOTAL_AULAS ? Math.round((feitas / TOTAL_AULAS) * 100) : 0,
  }
}

export function limparProgresso() {
  writeKey(KEYS.progresso, VAZIO)
}
