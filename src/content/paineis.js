/* ==========================================================================
   Growth OS — Modelos prontos de painel de KPIs por modelo de negócio
   Cada painel indica KPIs primários, secundários e de diagnóstico, além da
   North Star sugerida e da faixa de referência de cada indicador.
   ========================================================================== */

const kpi = (id, rotulo, unidade, referencia = null, inverso = false) => ({
  id,
  rotulo,
  unidade, // 'moeda' | 'pct' | 'num' | 'razao' | 'meses' | 'dias'
  referencia, // { bom, atencao } — usado no semáforo
  inverso, // true quando menor é melhor (churn, CAC, payback)
})

export const PAINEIS = [
  {
    id: 'saas',
    nome: 'SaaS B2B',
    descricao:
      'Receita recorrente, decisão em grupo e valor do cliente revelado ao longo de meses.',
    northStar: 'Contas com uso semanal da função central',
    primarios: [
      kpi('mrr', 'MRR', 'moeda'),
      kpi('novos_clientes', 'Novos clientes no mês', 'num'),
      kpi('churn_mensal', 'Churn mensal de clientes', 'pct', { bom: 1.5, atencao: 3.5 }, true),
      kpi('nrr', 'Retenção líquida de receita (NRR)', 'pct', { bom: 110, atencao: 95 }),
      kpi('ativacao', 'Taxa de ativação', 'pct', { bom: 40, atencao: 25 }),
    ],
    secundarios: [
      kpi('cac', 'CAC', 'moeda'),
      kpi('ltv', 'LTV', 'moeda'),
      kpi('ltv_cac', 'LTV / CAC', 'razao', { bom: 3, atencao: 1.5 }),
      kpi('payback', 'Payback do CAC', 'meses', { bom: 12, atencao: 18 }, true),
      kpi('conv_trial', 'Conversão de teste em pagante', 'pct', { bom: 15, atencao: 7 }),
      kpi('grr', 'Retenção bruta de receita (GRR)', 'pct', { bom: 90, atencao: 80 }),
    ],
    diagnostico: [
      kpi('ttv', 'Tempo até o primeiro valor', 'dias', { bom: 3, atencao: 10 }, true),
      kpi('expansao', 'MRR de expansão no mês', 'moeda'),
      kpi('contracao', 'MRR de contração no mês', 'moeda'),
      kpi('quick_ratio', 'Quick Ratio', 'razao', { bom: 4, atencao: 1.5 }),
      kpi('experimentos', 'Experimentos concluídos no mês', 'num', { bom: 4, atencao: 2 }),
    ],
  },

  {
    id: 'ecommerce',
    nome: 'E-commerce',
    descricao:
      'Margem apertada, sensibilidade a preço e a frete, e recompra como diferencial.',
    northStar: 'Pedidos entregues no prazo por cliente ativo',
    primarios: [
      kpi('receita', 'Receita no mês', 'moeda'),
      kpi('pedidos', 'Pedidos no mês', 'num'),
      kpi('ticket', 'Ticket médio', 'moeda'),
      kpi('conversao', 'Taxa de conversão da loja', 'pct', { bom: 2.5, atencao: 1 }),
      kpi('recompra', 'Taxa de recompra em 90 dias', 'pct', { bom: 25, atencao: 12 }),
    ],
    secundarios: [
      kpi('cac', 'CAC', 'moeda'),
      kpi('margem_contrib', 'Margem de contribuição', 'pct', { bom: 35, atencao: 20 }),
      kpi('roas', 'ROAS', 'razao', { bom: 4, atencao: 2.5 }),
      kpi('carrinho_abandono', 'Abandono de carrinho', 'pct', { bom: 60, atencao: 78 }, true),
      kpi('frete_medio', 'Custo médio de frete por pedido', 'moeda'),
    ],
    diagnostico: [
      kpi('freq_compra', 'Compras por cliente ao ano', 'num', { bom: 3, atencao: 1.5 }),
      kpi('ltv', 'LTV', 'moeda'),
      kpi('devolucao', 'Taxa de devolução', 'pct', { bom: 3, atencao: 8 }, true),
      kpi('prazo_entrega', 'Prazo médio de entrega (dias)', 'dias', { bom: 3, atencao: 7 }, true),
      kpi('nps', 'NPS', 'num', { bom: 50, atencao: 20 }),
    ],
  },

  {
    id: 'marketplace',
    nome: 'Marketplace',
    descricao:
      'Duas pontas para equilibrar: sem oferta não há demanda, e sem demanda a oferta some.',
    northStar: 'Transações concluídas entre as duas pontas',
    primarios: [
      kpi('gmv', 'GMV', 'moeda'),
      kpi('transacoes', 'Transações no mês', 'num'),
      kpi('take_rate', 'Take rate', 'pct', { bom: 12, atencao: 6 }),
      kpi('compradores_ativos', 'Compradores ativos', 'num'),
      kpi('vendedores_ativos', 'Vendedores ativos', 'num'),
    ],
    secundarios: [
      kpi('liquidez', 'Taxa de liquidez (ofertas que transacionam)', 'pct', { bom: 40, atencao: 20 }),
      kpi('recompra_comprador', 'Recompra do comprador em 90 dias', 'pct', { bom: 35, atencao: 15 }),
      kpi('retencao_vendedor', 'Retenção de vendedores em 90 dias', 'pct', { bom: 70, atencao: 45 }),
      kpi('cac_comprador', 'CAC do comprador', 'moeda'),
      kpi('cac_vendedor', 'CAC do vendedor', 'moeda'),
    ],
    diagnostico: [
      kpi('tempo_transacao', 'Tempo até a primeira transação (dias)', 'dias', { bom: 7, atencao: 21 }, true),
      kpi('concentracao', 'Participação dos 10 maiores vendedores no GMV', 'pct', { bom: 25, atencao: 50 }, true),
      kpi('ticket', 'Ticket médio da transação', 'moeda'),
      kpi('cancelamento', 'Taxa de cancelamento de pedidos', 'pct', { bom: 3, atencao: 8 }, true),
    ],
  },

  {
    id: 'app',
    nome: 'App / produto de consumo',
    descricao:
      'Volume alto, receita por usuário baixa e retenção decidida nos primeiros dias.',
    northStar: 'Usuários realizando a ação central por semana',
    primarios: [
      kpi('mau', 'Usuários ativos mensais (MAU)', 'num'),
      kpi('dau', 'Usuários ativos diários (DAU)', 'num'),
      kpi('aderencia', 'Aderência (DAU/MAU)', 'pct', { bom: 20, atencao: 10 }),
      kpi('ret_d1', 'Retenção D1', 'pct', { bom: 40, atencao: 25 }),
      kpi('ret_d30', 'Retenção D30', 'pct', { bom: 10, atencao: 5 }),
    ],
    secundarios: [
      kpi('instalacoes', 'Instalações no mês', 'num'),
      kpi('cpi', 'Custo por instalação', 'moeda'),
      kpi('ativacao', 'Taxa de ativação', 'pct', { bom: 35, atencao: 20 }),
      kpi('arpu', 'ARPU', 'moeda'),
      kpi('conv_pagante', 'Conversão em pagante', 'pct', { bom: 5, atencao: 1.5 }),
    ],
    diagnostico: [
      kpi('ret_d7', 'Retenção D7', 'pct', { bom: 20, atencao: 10 }),
      kpi('sessoes_usuario', 'Sessões por usuário por semana', 'num', { bom: 5, atencao: 2 }),
      kpi('desinstalacao', 'Taxa de desinstalação em 30 dias', 'pct', { bom: 30, atencao: 55 }, true),
      kpi('fator_k', 'Fator K', 'razao', { bom: 0.4, atencao: 0.15 }),
    ],
  },

  {
    id: 'infoproduto',
    nome: 'Infoproduto / educação',
    descricao:
      'Venda concentrada em lançamentos, entrega digital e recompra dependente de resultado percebido.',
    northStar: 'Alunos que concluíram um módulo na semana',
    primarios: [
      kpi('receita', 'Receita no mês', 'moeda'),
      kpi('vendas', 'Vendas no mês', 'num'),
      kpi('ticket', 'Ticket médio', 'moeda'),
      kpi('conclusao', 'Taxa de conclusão do curso', 'pct', { bom: 30, atencao: 12 }),
      kpi('recompra', 'Compra de um segundo produto', 'pct', { bom: 20, atencao: 8 }),
    ],
    secundarios: [
      kpi('cpl', 'Custo por lead', 'moeda'),
      kpi('conv_lead_venda', 'Conversão de lead em venda', 'pct', { bom: 3, atencao: 1 }),
      kpi('roas', 'ROAS', 'razao', { bom: 3, atencao: 1.8 }),
      kpi('reembolso', 'Taxa de reembolso', 'pct', { bom: 5, atencao: 12 }, true),
      kpi('lista', 'Tamanho da lista de e-mails', 'num'),
    ],
    diagnostico: [
      kpi('engajamento_lives', 'Presença nas aulas ao vivo', 'pct', { bom: 30, atencao: 12 }),
      kpi('primeiro_modulo', 'Alunos que assistiram ao primeiro módulo', 'pct', { bom: 70, atencao: 40 }),
      kpi('nps', 'NPS', 'num', { bom: 60, atencao: 30 }),
      kpi('indicacao', 'Vendas por indicação de alunos', 'pct', { bom: 15, atencao: 5 }),
    ],
  },

  {
    id: 'servico',
    nome: 'Serviço B2B / agência',
    descricao:
      'Receita por contrato, capacidade limitada por pessoas e crescimento dentro da carteira.',
    northStar: 'Clientes atingindo a meta contratada no trimestre',
    primarios: [
      kpi('receita_recorrente', 'Receita recorrente mensal', 'moeda'),
      kpi('clientes_ativos', 'Clientes ativos', 'num'),
      kpi('churn_mensal', 'Churn mensal de clientes', 'pct', { bom: 2, atencao: 5 }, true),
      kpi('ticket', 'Ticket médio por contrato', 'moeda'),
      kpi('nrr', 'Retenção líquida de receita', 'pct', { bom: 110, atencao: 95 }),
    ],
    secundarios: [
      kpi('cac', 'CAC', 'moeda'),
      kpi('ciclo_venda', 'Ciclo de venda (dias)', 'dias', { bom: 30, atencao: 75 }, true),
      kpi('conv_proposta', 'Conversão de proposta em contrato', 'pct', { bom: 30, atencao: 15 }),
      kpi('margem_projeto', 'Margem por projeto', 'pct', { bom: 40, atencao: 22 }),
      kpi('ocupacao', 'Taxa de ocupação do time', 'pct', { bom: 75, atencao: 55 }),
    ],
    diagnostico: [
      kpi('tempo_vida', 'Tempo médio de vida do cliente (meses)', 'num', { bom: 24, atencao: 10 }),
      kpi('indicacao', 'Clientes vindos de indicação', 'pct', { bom: 40, atencao: 15 }),
      kpi('concentracao', 'Participação do maior cliente na receita', 'pct', { bom: 15, atencao: 30 }, true),
      kpi('nps', 'NPS', 'num', { bom: 50, atencao: 25 }),
    ],
  },

  {
    id: 'local',
    nome: 'Negócio local / serviço presencial',
    descricao:
      'Alcance geográfico limitado, reputação local decisiva e retorno como principal alavanca.',
    northStar: 'Clientes atendidos que retornam em 6 meses',
    primarios: [
      kpi('receita', 'Receita no mês', 'moeda'),
      kpi('atendimentos', 'Atendimentos no mês', 'num'),
      kpi('ticket', 'Ticket médio', 'moeda'),
      kpi('retorno', 'Clientes que retornaram em 6 meses', 'pct', { bom: 45, atencao: 20 }),
      kpi('ocupacao', 'Taxa de ocupação da agenda', 'pct', { bom: 80, atencao: 55 }),
    ],
    secundarios: [
      kpi('cac', 'Custo de aquisição por cliente', 'moeda'),
      kpi('novos_clientes', 'Clientes novos no mês', 'num'),
      kpi('avaliacoes', 'Novas avaliações públicas no mês', 'num', { bom: 10, atencao: 3 }),
      kpi('nota_media', 'Nota média nas avaliações', 'num', { bom: 4.6, atencao: 4.0 }),
      kpi('no_show', 'Taxa de falta em agendamentos', 'pct', { bom: 5, atencao: 15 }, true),
    ],
    diagnostico: [
      kpi('indicacao', 'Clientes vindos de indicação', 'pct', { bom: 40, atencao: 15 }),
      kpi('frequencia', 'Visitas por cliente ao ano', 'num', { bom: 3, atencao: 1.5 }),
      kpi('margem_contrib', 'Margem de contribuição', 'pct', { bom: 50, atencao: 30 }),
      kpi('custo_fixo', 'Custo fixo mensal', 'moeda'),
    ],
  },
]

export const PAINEIS_POR_ID = Object.fromEntries(PAINEIS.map((p) => [p.id, p]))

export function getPainel(id) {
  return PAINEIS_POR_ID[id] || null
}
