/* ==========================================================================
   Growth OS — Registro de temas específicos
   Aprofundamentos transversais, navegáveis fora da trilha.
   ========================================================================== */

const modulos = import.meta.glob('./*-*.js', { eager: true })

export const TEMAS = Object.values(modulos)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => (a.ordem ?? 99) - (b.ordem ?? 99))

export const TEMAS_POR_ID = Object.fromEntries(TEMAS.map((t) => [t.id, t]))

export function getTema(id) {
  return TEMAS_POR_ID[id] || null
}

export const CATEGORIAS_TEMA = [
  'Por modelo de negócio',
  'Canais e aquisição',
  'Conversão e produto',
  'Estratégia',
]

export function temasDaCategoria(categoria) {
  return TEMAS.filter((t) => t.categoria === categoria)
}
