/* ==========================================================================
   Custos & Preco — Persistencia

   Tudo do app cabe em uma chave so (`custos:dados`): a lista de negocios com
   seus insumos, pessoas, maquinas, custos fixos, produtos e historico. Uma
   chave unica mantem o backup em um arquivo unico e evita estado meio salvo
   quando o navegador fecha no meio de uma edicao.

   Mesmo contrato do storage do Growth OS (useStored/readKey/writeKey), com
   prefixo proprio: os dois sites convivem no mesmo dominio sem se misturar.
   ========================================================================== */

import { useCallback, useEffect, useState } from 'react'

const PREFIX = 'custos:'
export const SCHEMA_VERSION = 1

export const KEYS = {
  dados: 'dados', // negocios, cadastros, produtos e historico
  tema: 'tema', // claro/escuro
  ui: 'ui', // preferencias de tela (ordenacao, filtros)
}

const isBrowser = typeof window !== 'undefined' && !!window.localStorage
const EVENTO = 'custos:change'

const fullKey = (key) => PREFIX + key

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
    window.dispatchEvent(new CustomEvent(EVENTO, { detail: { key, value } }))
    return true
  } catch (err) {
    console.warn('Não foi possível salvar no navegador:', err)
    return false
  }
}

export function removeKey(key) {
  if (!isBrowser) return
  window.localStorage.removeItem(fullKey(key))
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: { key, value: null } }))
}

/**
 * Estado persistido, sincronizado entre componentes (evento custos:change)
 * e entre abas do navegador (evento storage).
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
    window.addEventListener(EVENTO, onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENTO, onChange)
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
   Backup
   -------------------------------------------------------------------------- */

export function exportAll() {
  const dados = {}
  Object.values(KEYS).forEach((key) => {
    const valor = readKey(key, undefined)
    if (valor !== undefined && valor !== null) dados[key] = valor
  })
  return {
    app: 'custos-preco',
    versaoSchema: SCHEMA_VERSION,
    exportadoEm: new Date().toISOString(),
    dados,
  }
}

export function baixarArquivo(conteudo, nome, tipo = 'application/json') {
  const blob = new Blob([conteudo], { type: `${tipo};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadBackup() {
  const data = new Date().toISOString().slice(0, 10)
  baixarArquivo(
    JSON.stringify(exportAll(), null, 2),
    `custos-preco-backup-${data}.json`
  )
}

/**
 * Importa um backup. Nunca lanca: devolve { ok, mensagem } para a tela
 * conseguir mostrar o erro sem quebrar.
 *
 * No modo "mesclar", negocios com id novo sao adicionados e os existentes
 * ficam como estao — importar duas vezes nao duplica nem sobrescreve trabalho.
 */
export function importBackup(texto, { modo = 'substituir' } = {}) {
  let parsed
  try {
    parsed = JSON.parse(texto)
  } catch {
    return { ok: false, mensagem: 'Arquivo inválido: não é um JSON válido.' }
  }

  if (!parsed || parsed.app !== 'custos-preco' || typeof parsed.dados !== 'object') {
    return {
      ok: false,
      mensagem:
        'Este arquivo não parece ser um backup do Custos & Preço. Use o arquivo gerado em "Meus dados › Exportar".',
    }
  }

  const validas = new Set(Object.values(KEYS))
  const importadas = []

  Object.entries(parsed.dados).forEach(([key, valor]) => {
    if (!validas.has(key)) return

    if (key === KEYS.dados && modo === 'mesclar') {
      const atual = readKey(key, null)
      const negociosAtuais = atual?.negocios || []
      const vistos = new Set(negociosAtuais.map((ng) => ng.id))
      const novos = (valor?.negocios || []).filter((ng) => !vistos.has(ng.id))
      writeKey(key, {
        ...(atual || valor),
        negocios: [...negociosAtuais, ...novos],
        atualizadoEm: new Date().toISOString(),
      })
    } else {
      writeKey(key, valor)
    }
    importadas.push(key)
  })

  if (!importadas.length) {
    return { ok: false, mensagem: 'O backup não continha nenhum dado conhecido.' }
  }
  return { ok: true, mensagem: 'Backup importado com sucesso.' }
}

export function clearAll() {
  Object.values(KEYS).forEach(removeKey)
}

/** Espaco ocupado no navegador, em KB. */
export function storageSize() {
  if (!isBrowser) return 0
  let bytes = 0
  Object.values(KEYS).forEach((key) => {
    const raw = window.localStorage.getItem(fullKey(key))
    if (raw) bytes += raw.length * 2
  })
  return Math.round((bytes / 1024) * 10) / 10
}
