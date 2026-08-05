/* ==========================================================================
   Growth OS — Persistencia
   Unico ponto de contato com o localStorage. Nenhum componente le/escreve
   direto: todos passam por useStored() ou pelas funcoes daqui.
   ========================================================================== */

import { useCallback, useEffect, useState } from 'react'

const PREFIX = 'growthos:'
export const SCHEMA_VERSION = 1

/** Chaves usadas pelo app. Centralizadas para o export/import nao esquecer nada. */
export const KEYS = {
  progresso: 'progresso', // aulas concluidas
  quizzes: 'quizzes', // resultados dos testes
  exercicios: 'exercicios', // respostas dos exercicios
  hipoteses: 'hipoteses', // backlog de experimentos
  diagnostico: 'diagnostico', // respostas + perfil da empresa
  kpis: 'kpis', // paineis de KPI montados
  favoritos: 'favoritos', // conteudos salvos
  notas: 'notas', // anotacoes por aula
  tema: 'tema', // claro/escuro
  empresa: 'empresa', // perfil do negocio (compartilhado entre modulos)
}

const isBrowser = typeof window !== 'undefined' && !!window.localStorage

function fullKey(key) {
  return PREFIX + key
}

export function readKey(key, fallback = null) {
  if (!isBrowser) return fallback
  try {
    const raw = window.localStorage.getItem(fullKey(key))
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeKey(key, value) {
  if (!isBrowser) return false
  try {
    window.localStorage.setItem(fullKey(key), JSON.stringify(value))
    window.dispatchEvent(
      new CustomEvent('growthos:change', { detail: { key, value } })
    )
    return true
  } catch (err) {
    console.warn('Nao foi possivel salvar no navegador:', err)
    return false
  }
}

export function removeKey(key) {
  if (!isBrowser) return
  window.localStorage.removeItem(fullKey(key))
  window.dispatchEvent(
    new CustomEvent('growthos:change', { detail: { key, value: null } })
  )
}

/**
 * Estado persistido no localStorage, sincronizado entre componentes
 * (via evento growthos:change) e entre abas do navegador (via storage event).
 */
export function useStored(key, initial) {
  const [value, setValue] = useState(() => readKey(key, initial))

  useEffect(() => {
    function onChange(e) {
      if (e.detail?.key === key) {
        setValue(e.detail.value === null ? initial : e.detail.value)
      }
    }
    function onStorage(e) {
      if (e.key === fullKey(key)) setValue(readKey(key, initial))
    }
    window.addEventListener('growthos:change', onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('growthos:change', onChange)
      window.removeEventListener('storage', onStorage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        writeKey(key, resolved)
        return resolved
      })
    },
    [key]
  )

  return [value, update]
}

/* --------------------------------------------------------------------------
   Backup: exportar / importar / apagar
   -------------------------------------------------------------------------- */

export function exportAll() {
  const dados = {}
  Object.values(KEYS).forEach((key) => {
    const valor = readKey(key, undefined)
    if (valor !== undefined && valor !== null) dados[key] = valor
  })
  return {
    app: 'growth-os',
    versaoSchema: SCHEMA_VERSION,
    exportadoEm: new Date().toISOString(),
    dados,
  }
}

export function downloadBackup() {
  const backup = exportAll()
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const data = new Date().toISOString().slice(0, 10)
  a.href = url
  a.download = `growth-os-backup-${data}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/**
 * Importa um backup. Retorna { ok, mensagem, chaves } — nunca lanca,
 * para a UI conseguir mostrar o erro sem quebrar.
 */
export function importBackup(texto, { modo = 'substituir' } = {}) {
  let parsed
  try {
    parsed = JSON.parse(texto)
  } catch {
    return { ok: false, mensagem: 'Arquivo invalido: nao e um JSON valido.' }
  }

  if (!parsed || parsed.app !== 'growth-os' || typeof parsed.dados !== 'object') {
    return {
      ok: false,
      mensagem:
        'Este arquivo nao parece ser um backup do Growth OS. Use o arquivo gerado em "Meus Dados > Exportar".',
    }
  }

  const validas = new Set(Object.values(KEYS))
  const importadas = []

  Object.entries(parsed.dados).forEach(([key, valor]) => {
    if (!validas.has(key)) return
    if (modo === 'mesclar') {
      const atual = readKey(key, null)
      if (Array.isArray(atual) && Array.isArray(valor)) {
        const vistos = new Set(atual.map((i) => i?.id).filter(Boolean))
        const novos = valor.filter((i) => !i?.id || !vistos.has(i.id))
        writeKey(key, [...atual, ...novos])
      } else if (
        atual &&
        typeof atual === 'object' &&
        valor &&
        typeof valor === 'object'
      ) {
        writeKey(key, { ...atual, ...valor })
      } else {
        writeKey(key, valor)
      }
    } else {
      writeKey(key, valor)
    }
    importadas.push(key)
  })

  if (!importadas.length) {
    return { ok: false, mensagem: 'O backup nao continha nenhum dado conhecido.' }
  }

  return {
    ok: true,
    mensagem: `Backup importado: ${importadas.length} secao(oes) restaurada(s).`,
    chaves: importadas,
  }
}

export function clearKey(key) {
  removeKey(key)
}

export function clearAll() {
  Object.values(KEYS).forEach(removeKey)
}

/** Tamanho aproximado ocupado no navegador, em KB. */
export function storageSize() {
  if (!isBrowser) return 0
  let bytes = 0
  Object.values(KEYS).forEach((key) => {
    const raw = window.localStorage.getItem(fullKey(key))
    if (raw) bytes += raw.length * 2
  })
  return Math.round((bytes / 1024) * 10) / 10
}
