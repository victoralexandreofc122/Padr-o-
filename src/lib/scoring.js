/* ==========================================================================
   Growth OS — Priorizacao de experimentos (ICE / RICE / PXL) e maturidade
   ========================================================================== */

/**
 * ICE = media de Impacto, Confianca e Facilidade (1 a 10).
 * Rapido e subjetivo — bom para times pequenos e backlogs curtos.
 */
export function calcularICE({ impacto, confianca, facilidade }) {
  const v = [impacto, confianca, facilidade].map((x) => Number(x) || 0)
  if (v.some((x) => x <= 0)) return null
  return Math.round((v.reduce((a, b) => a + b, 0) / 3) * 10) / 10
}

/**
 * RICE = (Alcance x Impacto x Confianca) / Esforco.
 * Alcance = pessoas afetadas por periodo. Impacto usa a escala do Intercom.
 * Confianca em % (0-100). Esforco em pessoa-semanas.
 */
export const IMPACTO_RICE = [
  { valor: 3, rotulo: 'Massivo (3x)' },
  { valor: 2, rotulo: 'Alto (2x)' },
  { valor: 1, rotulo: 'Medio (1x)' },
  { valor: 0.5, rotulo: 'Baixo (0,5x)' },
  { valor: 0.25, rotulo: 'Minimo (0,25x)' },
]

export function calcularRICE({ alcance, impacto, confianca, esforco }) {
  const a = Number(alcance) || 0
  const i = Number(impacto) || 0
  const c = Number(confianca) || 0
  const e = Number(esforco) || 0
  if (a <= 0 || i <= 0 || c <= 0 || e <= 0) return null
  return Math.round(((a * i * (c / 100)) / e) * 10) / 10
}

/**
 * PXL (ConversionXL) — troca o "achismo" do ICE por perguntas binarias
 * verificaveis. Cada Sim vale 1 (ou 2 nos criterios de peso duplo).
 */
export const CRITERIOS_PXL = [
  {
    id: 'acima_dobra',
    pergunta: 'A mudanca esta acima da dobra (visivel sem rolar a pagina)?',
    peso: 1,
  },
  {
    id: 'notavel',
    pergunta: 'A mudanca e notavel em menos de 5 segundos?',
    peso: 1,
  },
  {
    id: 'adiciona_remove',
    pergunta: 'O teste adiciona ou remove algum elemento (nao so muda estilo)?',
    peso: 1,
  },
  {
    id: 'pagina_alto_trafego',
    pergunta: 'Roda em uma pagina de alto trafego (resultado chega rapido)?',
    peso: 1,
  },
  {
    id: 'dados_quantitativos',
    pergunta: 'Foi motivado por dados quantitativos (analytics, funil, heatmap)?',
    peso: 2,
  },
  {
    id: 'dados_qualitativos',
    pergunta: 'Foi motivado por dados qualitativos (entrevista, survey, suporte)?',
    peso: 2,
  },
  {
    id: 'teste_usuario',
    pergunta: 'Foi motivado por teste de usabilidade ou gravacao de sessao?',
    peso: 2,
  },
  {
    id: 'aborda_atrito',
    pergunta: 'Ataca um atrito ou objecao conhecida do cliente?',
    peso: 1,
  },
  {
    id: 'facil_implementar',
    pergunta: 'Da para implementar em ate 1 semana?',
    peso: 1,
  },
]

export const PXL_MAX = CRITERIOS_PXL.reduce((s, c) => s + c.peso, 0) // 12

export function calcularPXL(respostas = {}) {
  const total = CRITERIOS_PXL.reduce(
    (soma, c) => soma + (respostas[c.id] ? c.peso : 0),
    0
  )
  return { total, maximo: PXL_MAX, pct: Math.round((total / PXL_MAX) * 100) }
}

/** Faixa de prioridade a partir de qualquer score normalizado em 0-100. */
export function faixaPrioridade(pct) {
  if (pct === null || pct === undefined) return { rotulo: 'Sem score', cor: 'none' }
  if (pct >= 75) return { rotulo: 'Prioridade alta', cor: 'ok' }
  if (pct >= 50) return { rotulo: 'Prioridade media', cor: 'warn' }
  if (pct >= 25) return { rotulo: 'Prioridade baixa', cor: 'danger' }
  return { rotulo: 'Descartar ou repensar', cor: 'danger' }
}

/**
 * Normaliza os tres metodos em 0-100 para poder ordenar o backlog
 * independentemente do metodo escolhido em cada hipotese.
 */
export function scoreNormalizado(hipotese) {
  const metodo = hipotese?.metodo || 'ice'
  if (metodo === 'ice') {
    const ice = calcularICE(hipotese.ice || {})
    return ice === null ? null : Math.round(ice * 10)
  }
  if (metodo === 'rice') {
    const rice = calcularRICE(hipotese.rice || {})
    if (rice === null) return null
    // RICE nao tem teto: escala logaritmica ancora 1000 em ~100 pontos.
    return Math.min(100, Math.round((Math.log10(rice + 1) / 3) * 100))
  }
  if (metodo === 'pxl') {
    return calcularPXL(hipotese.pxl || {}).pct
  }
  return null
}

/* --------------------------------------------------------------------------
   Maturidade de growth (usada no diagnostico)
   -------------------------------------------------------------------------- */

export const NIVEIS_MATURIDADE = [
  {
    min: 0,
    max: 20,
    nome: 'Inicial',
    cor: 'danger',
    resumo:
      'Growth acontece por tentativa e erro. Nao ha metricas confiaveis nem processo. O primeiro passo e instrumentar e escolher uma metrica-guia.',
  },
  {
    min: 20,
    max: 40,
    nome: 'Em construcao',
    cor: 'danger',
    resumo:
      'Existem acoes de marketing, mas isoladas. Os dados existem e nao sao usados para decidir. Foco: fechar o basico de medicao e retencao.',
  },
  {
    min: 40,
    max: 60,
    nome: 'Estruturado',
    cor: 'warn',
    resumo:
      'O funil e conhecido e ha canais funcionando. Falta ritmo de experimentacao e disciplina para matar o que nao funciona.',
  },
  {
    min: 60,
    max: 80,
    nome: 'Avancado',
    cor: 'ok',
    resumo:
      'Existe maquina de growth: hipoteses, testes e aprendizado documentado. O ganho agora vem de loops e de aprofundar o que ja da resultado.',
  },
  {
    min: 80,
    max: 100.01,
    nome: 'Referencia',
    cor: 'ok',
    resumo:
      'Growth e sistema, nao esforco. O desafio deixa de ser achar o que fazer e passa a ser manter a velocidade de aprendizado enquanto a empresa cresce.',
  },
]

export function nivelMaturidade(scorePct) {
  if (scorePct === null || scorePct === undefined) return null
  return (
    NIVEIS_MATURIDADE.find((n) => scorePct >= n.min && scorePct < n.max) ||
    NIVEIS_MATURIDADE[NIVEIS_MATURIDADE.length - 1]
  )
}

/** Cor de semaforo comparando um valor com uma faixa de referencia. */
export function semaforo(valor, { bom, atencao, inverso = false }) {
  if (valor === null || valor === undefined || !Number.isFinite(valor)) return 'none'
  if (inverso) {
    // Menor e melhor (ex.: churn, CAC, payback)
    if (valor <= bom) return 'ok'
    if (valor <= atencao) return 'warn'
    return 'danger'
  }
  if (valor >= bom) return 'ok'
  if (valor >= atencao) return 'warn'
  return 'danger'
}
