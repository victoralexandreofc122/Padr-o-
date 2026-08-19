/* ==========================================================================
   Custos & Preco — Formatacao (pt-BR)
   ========================================================================== */

const nf = (opts) => new Intl.NumberFormat('pt-BR', opts)

export function num(valor, casas = 0) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '—'
  if (!Number.isFinite(valor)) return '∞'
  return nf({ minimumFractionDigits: casas, maximumFractionDigits: casas }).format(
    valor
  )
}

export function moeda(valor, casas = 2) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '—'
  if (!Number.isFinite(valor)) return '∞'
  return nf({
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  }).format(valor)
}

export function pct(valor, casas = 1) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '—'
  if (!Number.isFinite(valor)) return '∞'
  return `${nf({
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  }).format(valor)}%`
}

/** Numero compacto: 12.500 -> 12,5 mil */
export function compacto(valor) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '—'
  const abs = Math.abs(valor)
  if (abs >= 1e9) return `${num(valor / 1e9, 1)} bi`
  if (abs >= 1e6) return `${num(valor / 1e6, 1)} mi`
  if (abs >= 1e3) return `${num(valor / 1e3, 1)} mil`
  return num(valor, 0)
}

export function data(iso, { comHora = false } = {}) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  const opts = { day: '2-digit', month: '2-digit', year: 'numeric' }
  if (comHora) {
    opts.hour = '2-digit'
    opts.minute = '2-digit'
  }
  return new Intl.DateTimeFormat('pt-BR', opts).format(d)
}

/** "ha 3 dias" */
export function tempoRelativo(iso) {
  if (!iso) return '—'
  const d = new Date(iso).getTime()
  if (Number.isNaN(d)) return '—'
  const diffSeg = Math.round((d - Date.now()) / 1000)
  const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })
  const faixas = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  for (const [unidade, seg] of faixas) {
    if (Math.abs(diffSeg) >= seg) return rtf.format(Math.round(diffSeg / seg), unidade)
  }
  return 'agora'
}

export function plural(n, singular, pluralForma) {
  return n === 1 ? singular : pluralForma
}

/** Texto -> slug seguro para URL/id */
export function slug(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** Remove acentos para busca */
export function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

/** Le um numero de input, tolerando vazio, virgula decimal e separador de milhar. */
export function parseNum(valor) {
  if (valor === '' || valor === null || valor === undefined) return null
  if (typeof valor === 'number') return Number.isFinite(valor) ? valor : null
  const limpo = String(valor).trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.')
  const n = Number(limpo)
  return Number.isFinite(n) ? n : null
}

export function id(prefixo = 'it') {
  return `${prefixo}_${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 7)}`
}
