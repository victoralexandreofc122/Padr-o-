/* ==========================================================================
   Custos & Preco — Leitura de numero digitado

   O app inteiro e formulario, e formulario em portugues recebe "4,20",
   "1.250,00" e tambem "4.2" de quem esta acostumado com teclado numerico.
   ========================================================================== */

/**
 * Le um numero digitado, tolerando virgula decimal, ponto de milhar,
 * espacos e o "R$".
 *
 * A regra que desfaz a ambiguidade do ponto: se o texto tem virgula, o ponto e
 * separador de milhar ("1.250,90"); se nao tem, o ponto e decimal ("4.2").
 * Sobra um unico caso ambiguo — "1.250" sem virgula vira 1,25 — e por isso os
 * campos de valor mostram o numero ja formatado quando perdem o foco.
 */
export function lerNumero(texto) {
  if (texto === null || texto === undefined || texto === '') return null
  if (typeof texto === 'number') return Number.isFinite(texto) ? texto : null

  let s = String(texto).trim().replace(/\s/g, '').replace(/r\$/i, '')
  if (s === '' || s === '-' || s === ',' || s === '.') return null

  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.')

  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

/** Numero -> texto do campo, com virgula decimal. Vazio vira string vazia. */
export function paraCampo(valor) {
  if (valor === null || valor === undefined || !Number.isFinite(valor)) return ''
  return String(valor).replace('.', ',')
}

/** Formata um valor de dinheiro pequeno sem perder centavo de centavo. */
export function moedaFina(valor, casasMin = 2, casasMax = 4) {
  if (valor === null || valor === undefined || !Number.isFinite(valor)) return '—'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: casasMin,
    maximumFractionDigits: casasMax,
  }).format(valor)
}

/** "1 h 30 min" a partir de minutos. */
export function duracao(minutos) {
  if (minutos === null || minutos === undefined || !Number.isFinite(minutos)) return '—'
  if (minutos === 0) return '0 min'
  const h = Math.floor(minutos / 60)
  const m = Math.round(minutos % 60)
  if (!h) return `${m} min`
  if (!m) return `${h} h`
  return `${h} h ${m} min`
}
