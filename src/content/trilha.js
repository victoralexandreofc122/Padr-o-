/* ==========================================================================
   Growth OS — Estrutura da trilha guiada
   6 etapas x 5 aulas. A ordem aqui define o caminho de aprendizado e o
   desbloqueio progressivo.
   ========================================================================== */

export const ETAPAS = [
  {
    id: 'fundamentos',
    numero: 1,
    titulo: 'Fundamentos de Growth',
    resumo:
      'O que growth realmente é, como pensar em experimentos e qual métrica guia tudo.',
    objetivo:
      'Ao final você sabe explicar growth para qualquer pessoa, desenhar o funil do seu negócio e escolher uma métrica-guia defensável.',
    cor: 'brand',
    aulas: [
      'o-que-e-growth',
      'mentalidade-experimentacao',
      'funil-aarrr-e-flywheel',
      'product-market-fit',
      'north-star-metric',
    ],
  },
  {
    id: 'pesquisa',
    numero: 2,
    titulo: 'Pesquisa e Diagnóstico',
    resumo:
      'Antes de crescer, entender: quem é o cliente, o que os dados dizem e onde o funil vaza.',
    objetivo:
      'Ao final você tem ICP definido, um roteiro de entrevista rodando, um plano de rastreamento e o gargalo do seu funil identificado com número.',
    cor: 'accent',
    aulas: [
      'icp-persona-jtbd',
      'pesquisa-qualitativa',
      'analytics-e-tracking-plan',
      'analise-de-funil',
      'analise-competitiva',
    ],
  },
  {
    id: 'aquisicao',
    numero: 3,
    titulo: 'Aquisição',
    resumo:
      'Como escolher canais em vez de tentar todos, e como saber se cada um se paga.',
    objetivo:
      'Ao final você escolheu 2 canais para testar a fundo, sabe calcular o CAC de cada um e tem clareza sobre payback.',
    cor: 'purple',
    aulas: [
      'canais-e-bullseye',
      'seo-e-conteudo',
      'midia-paga-cac-payback',
      'outbound-e-vendas',
      'parcerias-comunidade-marketplaces',
    ],
  },
  {
    id: 'retencao',
    numero: 4,
    titulo: 'Ativação, Retenção e Receita',
    resumo:
      'A parte do funil que a maioria ignora — e que decide se o crescimento se sustenta.',
    objetivo:
      'Ao final você identificou o aha moment do seu produto, sabe ler uma curva de retenção e tem hipóteses de preço e de indicação.',
    cor: 'warn',
    aulas: [
      'ativacao-e-aha-moment',
      'retencao-e-coortes',
      'engajamento-e-loops-de-habito',
      'monetizacao-e-pricing',
      'referral-e-loops-virais',
    ],
  },
  {
    id: 'experimentacao',
    numero: 5,
    titulo: 'Experimentação',
    resumo:
      'O motor: hipótese, priorização, teste bem desenhado e leitura honesta do resultado.',
    objetivo:
      'Ao final você escreve hipóteses testáveis, prioriza um backlog com método e sabe quando um resultado é confiável.',
    cor: 'accent',
    aulas: [
      'escrever-hipoteses',
      'priorizacao-ice-rice-pxl',
      'desenho-de-experimentos',
      'estatistica-pratica',
      'analise-de-resultados',
    ],
  },
  {
    id: 'maquina',
    numero: 6,
    titulo: 'Máquina de Growth',
    resumo:
      'Transformar esforço em sistema: time, ritmo, documentação e modelo de crescimento.',
    objetivo:
      'Ao final você tem o desenho do time, a pauta da reunião semanal, o backlog documentado e um modelo de growth em planilha.',
    cor: 'brand',
    aulas: [
      'time-de-growth',
      'ritmo-semanal',
      'backlog-e-documentacao',
      'growth-model',
      'escalar-e-matar',
    ],
  },
]

export const ETAPAS_POR_ID = Object.fromEntries(ETAPAS.map((e) => [e.id, e]))

export const TOTAL_AULAS = ETAPAS.reduce((s, e) => s + e.aulas.length, 0)

/** Lista plana de ids na ordem da trilha — usada para anterior/próxima. */
export const ORDEM_AULAS = ETAPAS.flatMap((e) => e.aulas)

export function etapaDaAula(aulaId) {
  return ETAPAS.find((e) => e.aulas.includes(aulaId)) || null
}

export function vizinhasDaAula(aulaId) {
  const i = ORDEM_AULAS.indexOf(aulaId)
  return {
    anterior: i > 0 ? ORDEM_AULAS[i - 1] : null,
    proxima: i >= 0 && i < ORDEM_AULAS.length - 1 ? ORDEM_AULAS[i + 1] : null,
    posicao: i + 1,
    total: ORDEM_AULAS.length,
  }
}
