/* ==========================================================================
   Custos & Preco — Exportacao CSV (compativel com Excel/Sheets em pt-BR)
   ========================================================================== */

import { baixarArquivo } from './imprimir.js'

function escapar(valor) {
  if (valor === null || valor === undefined) return ''
  const s = String(valor)
  if (/[";\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

/**
 * Gera CSV com ";" como separador — o Excel em pt-BR abre direto,
 * sem passar pelo assistente de importacao.
 */
export function paraCSV(colunas, linhas) {
  const cabecalho = colunas.map((c) => escapar(c.titulo ?? c.chave)).join(';')
  const corpo = linhas.map((linha) =>
    colunas
      .map((c) => {
        const bruto = typeof c.valor === 'function' ? c.valor(linha) : linha[c.chave]
        // Decimal com virgula, como o Excel pt-BR espera.
        if (typeof bruto === 'number' && Number.isFinite(bruto)) {
          return escapar(String(bruto).replace('.', ','))
        }
        return escapar(bruto)
      })
      .join(';')
  )
  // BOM para o Excel reconhecer UTF-8 e nao quebrar acentos.
  return '﻿' + [cabecalho, ...corpo].join('\r\n')
}

export function baixarCSV(nomeArquivo, colunas, linhas) {
  const csv = paraCSV(colunas, linhas)
  const nome = nomeArquivo.endsWith('.csv') ? nomeArquivo : `${nomeArquivo}.csv`
  baixarArquivo(csv, nome, 'text/csv')
}

/** CSV a partir de uma matriz simples (primeira linha = cabecalho). */
export function baixarCSVMatriz(nomeArquivo, matriz) {
  const csv =
    '﻿' +
    matriz
      .map((linha) =>
        linha
          .map((c) =>
            typeof c === 'number' && Number.isFinite(c)
              ? escapar(String(c).replace('.', ','))
              : escapar(c)
          )
          .join(';')
      )
      .join('\r\n')
  const nome = nomeArquivo.endsWith('.csv') ? nomeArquivo : `${nomeArquivo}.csv`
  baixarArquivo(csv, nome, 'text/csv')
}
